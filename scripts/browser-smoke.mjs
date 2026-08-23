import { existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { arch, platform } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDirectory, '..');
const binaryNames = {
  'darwin-arm64': 'agent-browser-darwin-arm64',
  'darwin-x64': 'agent-browser-darwin-x64',
  'linux-arm64': 'agent-browser-linux-arm64',
  'linux-x64': 'agent-browser-linux-x64',
  'win32-x64': 'agent-browser-win32-x64.exe',
};
const platformKey = `${platform()}-${arch()}`;
const bundledBinaryName = binaryNames[platformKey];
const agentBrowserBinary = process.env.AGENT_BROWSER_BINARY || (
  bundledBinaryName ? path.join(projectRoot, 'node_modules', 'agent-browser', 'bin', bundledBinaryName) : ''
);
const baseUrl = (process.env.PREVIEW_URL || 'http://127.0.0.1:4173').replace(/\/+$/, '');
const browserExecutable = process.env.AGENT_BROWSER_EXECUTABLE_PATH || process.env.BROWSER_EXECUTABLE_PATH;
const session = process.env.AGENT_BROWSER_SMOKE_SESSION || `ayms-smoke-${process.pid}`;
const commandTimeout = Number(process.env.AGENT_BROWSER_COMMAND_TIMEOUT || '90000');

if (process.argv.includes('--help')) {
  console.log(`Run deterministic browser interactions against a built AYMS preview.

Usage:
  1. npm run preview
  2. npm run smoke:browser

Environment:
  PREVIEW_URL                    Preview origin (default: http://127.0.0.1:4173)
  AGENT_BROWSER_EXECUTABLE_PATH  Optional Chrome/Chromium executable
  BROWSER_EXECUTABLE_PATH        Alias for the executable path above
  AGENT_BROWSER_BINARY           Optional agent-browser native binary override
  AGENT_BROWSER_SMOKE_SESSION    Optional isolated session name
  AGENT_BROWSER_COMMAND_TIMEOUT  Per-command timeout in milliseconds (default: 90000)`);
  process.exit(0);
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function parseCliJson(stdout, stderr) {
  const candidates = `${stdout}\n${stderr}`.trim().split(/\r?\n/).reverse();
  for (const candidate of candidates) {
    try {
      return JSON.parse(candidate);
    } catch {
      // Ignore non-JSON diagnostics and keep looking for the structured result.
    }
  }
  throw new Error(`agent-browser did not return JSON. Output: ${`${stdout}\n${stderr}`.trim() || '(empty)'}`);
}

function runBrowser(args, { allowFailure = false } = {}) {
  const browserArgs = browserExecutable ? ['--executable-path', browserExecutable] : [];
  return new Promise((resolve, reject) => {
    const child = spawn(
      agentBrowserBinary,
      ['--session', session, ...browserArgs, '--json', ...args],
      { cwd: projectRoot, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] },
    );
    let stdout = '';
    let stderr = '';
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      child.kill();
      reject(new Error(`Could not run "agent-browser ${args.join(' ')}": timed out after ${commandTimeout}ms.`));
    }, commandTimeout);

    child.stdout.on('data', (chunk) => { stdout += chunk; });
    child.stderr.on('data', (chunk) => { stderr += chunk; });
    child.once('error', (error) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(new Error(`Could not run "agent-browser ${args.join(' ')}": ${error.message}`));
    });
    child.once('exit', (status) => {
      setTimeout(() => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try {
          const payload = parseCliJson(stdout, stderr);
          if (!allowFailure && (status !== 0 || payload.success !== true)) {
            reject(new Error(payload.error || `agent-browser ${args[0]} failed with exit code ${status}.`));
            return;
          }
          resolve(payload.data);
        } catch (error) {
          reject(error);
        }
      }, 25);
    });
  });
}

function pageUrl(routePath = '/') {
  return new URL(routePath.replace(/^\//, ''), `${baseUrl}/`).toString();
}

function open(routePath) {
  return runBrowser(['open', pageUrl(routePath)]);
}

async function evaluate(expression) {
  const result = (await runBrowser(['eval', expression])).result;
  if (typeof result !== 'string') return result;
  try {
    return JSON.parse(result);
  } catch {
    return result;
  }
}

function pass(message) {
  console.log(`\u2713 ${message}`);
}

async function assertA11y(label) {
  const audit = await runBrowser(['a11y', '--tags', 'wcag2a,wcag2aa']);
  assert(Array.isArray(audit.violations), `${label}: accessibility output did not include violations.`);
  assert(audit.violations.length === 0, `${label}: found ${audit.violations.length} accessibility violation(s).`);
  assert((audit.counts?.incomplete ?? audit.incomplete?.length ?? 0) === 0, `${label}: accessibility audit had incomplete checks.`);
  pass(`${label}: axe reported zero violations and zero incomplete checks`);
}

async function assertCurrentPage(label, expectedPath) {
  const state = await evaluate(`JSON.stringify({
    path: location.pathname,
    h1s: document.querySelectorAll('h1').length,
    textLength: document.body.innerText.trim().length,
    overlay: Boolean(document.querySelector('[data-nextjs-dialog], .vite-error-overlay, #webpack-dev-server-client-overlay')),
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
  })`);
  assert(state.path === expectedPath, `${label}: expected ${expectedPath}, received ${state.path}.`);
  assert(state.h1s === 1, `${label}: expected one H1, received ${state.h1s}.`);
  assert(state.textLength > 500, `${label}: page content was unexpectedly sparse.`);
  assert(!state.overlay, `${label}: a framework error overlay is visible.`);
  assert(!state.overflow, `${label}: page has horizontal overflow.`);
  pass(`${label}: route, content, H1, overlay, and overflow checks passed`);
}

async function preflight() {
  assert(agentBrowserBinary, `No bundled agent-browser binary is known for ${platformKey}. Set AGENT_BROWSER_BINARY explicitly.`);
  assert(existsSync(agentBrowserBinary), 'Pinned agent-browser native binary is missing. Run npm install first.');
  assert(Number.isFinite(commandTimeout) && commandTimeout > 0, 'AGENT_BROWSER_COMMAND_TIMEOUT must be a positive number.');
  if (browserExecutable) {
    assert(existsSync(browserExecutable), `Browser executable does not exist: ${browserExecutable}`);
  }
  let response;
  try {
    response = await fetch(pageUrl('/'), { signal: AbortSignal.timeout(5_000) });
  } catch (error) {
    throw new Error(`Preview is unavailable at ${baseUrl}. Start it with "npm run preview". ${error.message}`);
  }
  assert(response.status === 200, `Preview root returned HTTP ${response.status} at ${baseUrl}.`);
}

let failure;
try {
  await preflight();

  await open('/');
  await runBrowser(['set', 'viewport', '1440', '1000']);
  await assertCurrentPage('Desktop home', '/');
  await assertA11y('Desktop home');

  await runBrowser(['click', '.desktop-nav button[aria-controls="desktop-services-panel"]']);
  await runBrowser(['click', '#desktop-services-panel a[href="/services/fence-repair/"]']);
  await runBrowser(['wait', '250']);
  await assertCurrentPage('Desktop fence-repair variant', '/services/fence-repair/');

  await open('/service-areas/the-woodlands-tx/');
  await assertCurrentPage('Desktop Woodlands variant', '/service-areas/the-woodlands-tx/');

  await open('/service-areas/');
  await runBrowser(['fill', '#service-area-zip', '12']);
  await runBrowser(['click', '.area-checker button[type="submit"]']);
  let zipState = await evaluate(`JSON.stringify({
    error: document.querySelector('.field-error')?.textContent?.trim(),
    focus: document.activeElement?.id
  })`);
  assert(zipState.error === 'Enter a five-digit ZIP code.', `ZIP validation returned: ${zipState.error || '(no error)'}.`);
  assert(zipState.focus === 'service-area-zip', `Invalid ZIP did not return focus to the ZIP field.`);

  await runBrowser(['fill', '#service-area-zip', '77036']);
  await runBrowser(['click', '.area-checker button[type="submit"]']);
  zipState = await evaluate(`JSON.stringify({
    result: document.querySelector('.area-checker__result')?.textContent?.replace(/\\s+/g, ' ').trim(),
    href: document.querySelector('.area-checker__result a')?.getAttribute('href')
  })`);
  assert(zipState.result?.includes('77036 maps to the Houston area.'), 'Valid ZIP did not produce the Houston match.');
  assert(zipState.href === '/service-areas/houston-tx/', `Valid ZIP linked to ${zipState.href || 'nothing'}.`);
  pass('ZIP checker rejected invalid input and matched a published Houston ZIP');

  await open('/request-estimate/');
  await runBrowser(['click', '.estimate-form button[type="submit"]']);
  const formState = await evaluate(`JSON.stringify({
    focus: document.activeElement?.id,
    valid: document.querySelector('.estimate-form')?.checkValidity()
  })`);
  assert(formState.focus === 'estimate-name', `Empty estimate form focused ${formState.focus || 'nothing'} instead of estimate-name.`);
  assert(formState.valid === false, 'Empty estimate form unexpectedly passed native validity checks.');
  pass('Estimate form required-field handling focused the first invalid field');

  await open('/');
  await runBrowser(['click', '.assistant-trigger']);
  await runBrowser(['wait', '.assistant-dialog']);
  await runBrowser(['click', '.assistant-prompts button:nth-child(3)']);
  const assistantState = await evaluate(`JSON.stringify({
    open: Boolean(document.querySelector('.assistant-dialog')),
    text: document.querySelector('.assistant-log')?.textContent?.replace(/\\s+/g, ' ').trim(),
    href: document.querySelector('.assistant-log a[href="/fence-cost/"]')?.getAttribute('href')
  })`);
  assert(assistantState.open, 'Assistant closed while answering a suggested question.');
  assert(assistantState.text?.includes('Fence cost depends on the material'), 'Assistant did not render its cost guidance.');
  assert(assistantState.href === '/fence-cost/', 'Assistant cost guidance did not link to the cost page.');
  await runBrowser(['press', 'Escape']);
  const assistantFocus = await evaluate(`JSON.stringify({
    open: Boolean(document.querySelector('.assistant-dialog')),
    triggerFocused: document.activeElement?.classList.contains('assistant-trigger')
  })`);
  assert(!assistantFocus.open, 'Escape did not close the assistant dialog.');
  assert(assistantFocus.triggerFocused, 'Assistant did not restore focus to its trigger after Escape.');
  pass('Assistant opened, answered, linked correctly, and restored focus on Escape');

  await runBrowser(['set', 'viewport', '390', '844']);
  await open('/');
  await runBrowser(['click', '.mobile-menu-trigger']);
  await runBrowser(['wait', '#mobile-navigation']);
  await runBrowser(['click', '#mobile-navigation button[aria-controls="mobile-services"]']);
  await runBrowser(['wait', '#mobile-services']);
  await runBrowser(['click', '#mobile-services a[href="/services/fence-repair/"]']);
  await runBrowser(['wait', '250']);
  await assertCurrentPage('Mobile menu fence-repair navigation', '/services/fence-repair/');
  const mobileState = await evaluate(`JSON.stringify({
    menuOpen: Boolean(document.querySelector('#mobile-navigation')),
    focus: document.activeElement?.id
  })`);
  assert(!mobileState.menuOpen, 'Mobile menu remained open after route navigation.');
  assert(mobileState.focus === 'main-content', `Mobile navigation focused ${mobileState.focus || 'nothing'} instead of main-content.`);
  await assertA11y('Mobile fence repair');

  const browserErrors = await runBrowser(['errors']);
  assert(Array.isArray(browserErrors.errors) && browserErrors.errors.length === 0, `Browser reported ${browserErrors.errors?.length ?? 'unknown'} page error(s).`);
  const consoleMessages = await runBrowser(['console']);
  assert(Array.isArray(consoleMessages.messages) && consoleMessages.messages.length === 0, `Browser console reported ${consoleMessages.messages?.length ?? 'unknown'} message(s).`);
  pass('Browser page-error and console logs are empty');

  console.log(`Browser smoke passed at ${baseUrl}.`);
} catch (error) {
  failure = error;
} finally {
  try {
    await runBrowser(['close'], { allowFailure: true });
  } catch {
    // The session may not exist when browser startup itself failed.
  }
}

if (failure) {
  console.error(`Browser smoke failed: ${failure.message}`);
  if (!browserExecutable) {
    console.error('If Chrome is not auto-detected, set AGENT_BROWSER_EXECUTABLE_PATH to a Chrome/Chromium executable.');
  }
  process.exit(1);
}

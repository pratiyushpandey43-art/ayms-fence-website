import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDirectory, '..');
const manifest = JSON.parse(await readFile(path.join(projectRoot, 'dist', 'route-manifest.json'), 'utf8'));
const baseUrl = (process.env.PREVIEW_URL || 'http://127.0.0.1:4173').replace(/\/+$/, '');
const failures = [];
const assetPaths = new Set(['/robots.txt', '/sitemap.xml', '/images/ayms/ayms-logo.png']);

function localUrl(routePath) {
  return new URL(routePath.replace(/^\//, ''), `${baseUrl}/`).toString();
}

function stripMarkup(value) {
  return value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

async function inBatches(items, size, callback) {
  for (let index = 0; index < items.length; index += size) {
    await Promise.all(items.slice(index, index + size).map(callback));
  }
}

await inBatches(manifest.canonicalRoutes, 10, async (route) => {
  try {
    const response = await fetch(localUrl(route.path), { redirect: 'manual' });
    const html = await response.text();
    if (response.status !== 200) failures.push(`${route.path} returned HTTP ${response.status}.`);
    if (!response.headers.get('content-type')?.includes('text/html')) failures.push(`${route.path} did not return HTML.`);
    const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((match) => stripMarkup(match[1]));
    if (h1s.length !== 1) failures.push(`${route.path} returned ${h1s.length} H1 elements.`);
    if (!html.includes(`rel="canonical" href="https://aymsfence.com${route.path}"`)) {
      failures.push(`${route.path} returned the wrong production canonical.`);
    }
    for (const match of html.matchAll(/\b(?:src|href)=["'](\/[^"'#?]+)["']/gi)) {
      const pathname = match[1];
      if (path.extname(pathname)) assetPaths.add(pathname);
    }
  } catch (error) {
    failures.push(`${route.path} request failed: ${error.message}`);
  }
});

await inBatches([...assetPaths], 12, async (assetPath) => {
  try {
    const response = await fetch(localUrl(assetPath), { redirect: 'manual' });
    if (response.status !== 200) failures.push(`${assetPath} returned HTTP ${response.status}.`);
  } catch (error) {
    failures.push(`${assetPath} request failed: ${error.message}`);
  }
});

await inBatches(manifest.legacyRedirects, 8, async (redirect) => {
  try {
    const response = await fetch(localUrl(redirect.source), { redirect: 'manual' });
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get('location') || '';
      if (!location.endsWith(redirect.destination)) failures.push(`${redirect.source} redirects to ${location || 'nowhere'}.`);
      return;
    }
    const html = await response.text();
    if (response.status !== 200 || !html.includes('noindex,follow') || !html.includes(redirect.destination)) {
      failures.push(`${redirect.source} is neither an HTTP redirect nor a valid static redirect document.`);
    }
  } catch (error) {
    failures.push(`${redirect.source} request failed: ${error.message}`);
  }
});

const missingPath = '/__ayms-preview-validation-missing-9f4c2d1e/';
try {
  const response = await fetch(localUrl(missingPath), { redirect: 'manual' });
  const html = await response.text();
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((match) => stripMarkup(match[1]));
  if (response.status !== 404) failures.push(`${missingPath} returned HTTP ${response.status} instead of 404.`);
  if (!response.headers.get('content-type')?.includes('text/html')) failures.push(`${missingPath} did not return HTML.`);
  if (h1s.length !== 1 || h1s[0] !== 'That fence line ends here.') {
    failures.push(`${missingPath} did not return the expected 404 H1.`);
  }
  if (!/<meta\b[^>]*\bname=["']robots["'][^>]*\bcontent=["'][^"']*\bnoindex\b[^"']*["'][^>]*>/i.test(html)) {
    failures.push(`${missingPath} is missing its noindex robots directive.`);
  }
  if (/<link\b[^>]*\brel=["'][^"']*\bcanonical\b[^"']*["'][^>]*>/i.test(html)) {
    failures.push(`${missingPath} incorrectly includes a canonical link.`);
  }
  if (/\bid=["']ayms-route-schema["']/i.test(html)) {
    failures.push(`${missingPath} incorrectly includes ayms-route-schema.`);
  }
} catch (error) {
  failures.push(`${missingPath} request failed: ${error.message}`);
}

if (failures.length) {
  console.error(`Preview crawl failed with ${failures.length} issue${failures.length === 1 ? '' : 's'}:`);
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log(`HTTP 200 verified for ${manifest.canonicalRoutes.length} canonical routes and ${assetPaths.size} referenced assets.`);
console.log(`Verified ${manifest.legacyRedirects.length} legacy redirect responses/documents at ${baseUrl}.`);
console.log(`Verified a real HTTP 404 with safe metadata at ${missingPath}.`);

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDirectory, '..');
const legacySource = await readFile(path.join(projectRoot, 'src', 'data', 'legacyBlog.ts'), 'utf8');
const configPath = path.join(projectRoot, 'vercel.json');
const config = JSON.parse(await readFile(configPath, 'utf8'));

const legacyRedirects = [...legacySource.matchAll(/source: "([^"]+)", destination: "([^"]+)"/g)]
  .map((match) => ({ source: match[1], destination: match[2], permanent: true }));

if (legacyRedirects.length !== 87) {
  throw new Error(`Expected 87 checked-in legacy blog redirects; found ${legacyRedirects.length}.`);
}

const legacySources = new Set(legacyRedirects.map((redirect) => redirect.source));
const baseRedirects = config.redirects.filter((redirect) => !legacySources.has(redirect.source));
const redirects = [...baseRedirects, ...legacyRedirects];
const sources = new Set(redirects.map((redirect) => redirect.source));

if (sources.size !== redirects.length) throw new Error('Duplicate Vercel redirect source.');

await writeFile(configPath, `${JSON.stringify({ ...config, redirects }, null, 2)}\n`, 'utf8');
console.log(`Synchronized ${redirects.length} permanent redirects in vercel.json.`);

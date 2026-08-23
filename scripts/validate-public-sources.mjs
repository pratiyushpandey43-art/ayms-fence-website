import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDirectory, '..');
const inventory = await readFile(path.join(projectRoot, 'src', 'data', 'legacyBlog.ts'), 'utf8');
const checkedInSlugs = new Set([...inventory.matchAll(/slug: "([^"]+)"/g)].map((match) => match[1]));
const endpoint = 'https://aymsfence.com/wp-json/wp/v2/posts?per_page=100&_fields=slug';
const response = await fetch(endpoint, { headers: { accept: 'application/json' } });

if (!response.ok) throw new Error(`AYMS public WordPress API returned HTTP ${response.status}.`);

const publicPosts = await response.json();
const publicSlugs = new Set(publicPosts.map((post) => post.slug));
const missing = [...publicSlugs].filter((slug) => !checkedInSlugs.has(slug));
const stale = [...checkedInSlugs].filter((slug) => !publicSlugs.has(slug));

if (missing.length || stale.length) {
  if (missing.length) console.error(`Missing public posts: ${missing.join(', ')}`);
  if (stale.length) console.error(`No-longer-public inventory posts: ${stale.join(', ')}`);
  process.exit(1);
}

console.log(`Public source parity verified for ${publicSlugs.size} AYMS WordPress posts.`);

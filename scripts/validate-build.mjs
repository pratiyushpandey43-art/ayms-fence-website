import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDirectory, '..');
const distDirectory = path.join(projectRoot, 'dist');
const manifestPath = path.join(distDirectory, 'route-manifest.json');
const legacyBlogPath = path.join(projectRoot, 'src', 'data', 'legacyBlog.ts');
const siteOrigin = 'https://aymsfence.com';
const errors = [];
const notes = [];

const decodeEntities = (value) => value
  .replaceAll('&amp;', '&')
  .replaceAll('&quot;', '"')
  .replaceAll('&#39;', "'")
  .replaceAll('&lt;', '<')
  .replaceAll('&gt;', '>');

const stripMarkup = (value) => decodeEntities(
  value
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim(),
);

function normalizeRoute(value) {
  const pathname = (value.split(/[?#]/, 1)[0] || '/').trim();
  const leading = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return leading === '/' ? '/' : `${leading.replace(/\/+$/, '')}/`;
}

function routeFile(routePath) {
  const normalized = normalizeRoute(routePath);
  return normalized === '/'
    ? path.join(distDirectory, 'index.html')
    : path.join(distDirectory, ...normalized.split('/').filter(Boolean), 'index.html');
}

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

function attribute(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}=["']([^"']*)["']`, 'i'));
  return match ? decodeEntities(match[1]) : null;
}

function metaContent(html, key, attributeName = 'name') {
  for (const match of html.matchAll(/<meta\b[^>]*>/gi)) {
    if (attribute(match[0], attributeName) === key) return attribute(match[0], 'content');
  }
  return null;
}

function canonicalHref(html) {
  for (const match of html.matchAll(/<link\b[^>]*>/gi)) {
    if (attribute(match[0], 'rel') === 'canonical') return attribute(match[0], 'href');
  }
  return null;
}

function scriptJson(html, id) {
  const pattern = new RegExp(`<script\\b[^>]*id=["']${id}["'][^>]*>([\\s\\S]*?)<\\/script>`, 'i');
  const match = html.match(pattern);
  if (!match) return null;
  try {
    return JSON.parse(match[1]);
  } catch (error) {
    errors.push(`${id} contains invalid JSON: ${error.message}`);
    return null;
  }
}

function collectKeys(value, output = new Set()) {
  if (!value || typeof value !== 'object') return output;
  if (Array.isArray(value)) {
    value.forEach((item) => collectKeys(item, output));
    return output;
  }
  Object.entries(value).forEach(([key, item]) => {
    output.add(key);
    collectKeys(item, output);
  });
  return output;
}

function schemaNodes(schema) {
  return Array.isArray(schema?.['@graph']) ? schema['@graph'] : [];
}

function tokens(value) {
  return new Set(
    stripMarkup(value)
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, ' ')
      .split(/\s+/)
      .filter((token) => token.length > 3),
  );
}

function jaccard(left, right) {
  const intersection = [...left].filter((token) => right.has(token)).length;
  const union = new Set([...left, ...right]).size;
  return union ? intersection / union : 1;
}

function assertFamilyCount(routes, prefix, expected, label) {
  const count = routes.filter((route) => route.path.startsWith(prefix) && route.path !== prefix).length;
  if (count !== expected) errors.push(`${label} route count is ${count}; expected ${expected}.`);
}

function assertLayoutVariants(prefix, expectedMinimum, label) {
  const family = [...routeHtml.entries()].filter(([routePath]) => routePath.startsWith(prefix) && routePath !== prefix);
  const variants = new Set();
  for (const [routePath, html] of family) {
    const value = html.match(/\bdata-layout=["']([^"']+)["']/i)?.[1];
    if (!value) errors.push(`${routePath} is missing an intentional ${label} layout variant.`);
    else variants.add(value);
  }
  if (variants.size < expectedMinimum) {
    errors.push(`${label} pages use ${variants.size} layout variant${variants.size === 1 ? '' : 's'}; expected at least ${expectedMinimum}.`);
  }
}

const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
const routes = manifest.canonicalRoutes;
const redirects = manifest.legacyRedirects;
const legacyBlogSource = await readFile(legacyBlogPath, 'utf8');
const expectedLegacyBlogCount = Number(
  legacyBlogSource.match(/EXPECTED_LEGACY_BLOG_POST_COUNT\s*=\s*(\d+)/)?.[1] || 0,
);
const legacyBlogInventory = [...legacyBlogSource.matchAll(
  /source: "([^"]+)", destination: "([^"]+)", disposition: '(migrated|consolidated)'/g,
)].map((match) => ({ source: normalizeRoute(match[1]), destination: normalizeRoute(match[2]), disposition: match[3] }));
const canonicalPaths = new Set(routes.map((route) => normalizeRoute(route.path)));
const redirectPaths = new Set(redirects.map((redirect) => normalizeRoute(redirect.source)));
const redirectDestinations = new Map(
  redirects.map((redirect) => [normalizeRoute(redirect.source), normalizeRoute(redirect.destination)]),
);
const routeHtml = new Map();
const titleOwners = new Map();
const descriptionOwners = new Map();
const h1Owners = new Map();
let internalReferences = 0;
let imageReferences = 0;

for (const route of routes) {
  const routePath = normalizeRoute(route.path);
  const filePath = routeFile(routePath);
  if (!(await exists(filePath))) {
    errors.push(`Missing prerendered HTML for ${routePath}`);
    continue;
  }

  const html = await readFile(filePath, 'utf8');
  routeHtml.set(routePath, html);
  const title = decodeEntities(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '');
  const description = metaContent(html, 'description');
  const canonical = canonicalHref(html);
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((match) => stripMarkup(match[1]));
  const expectedCanonical = new URL(routePath.replace(/^\//, ''), `${siteOrigin}/`).toString();
  const hasVerifiedProjectImage = route.kind === 'project' && route.image?.startsWith('/images/ayms/gallery-');
  const expectedSocialImage = new URL(
    hasVerifiedProjectImage ? route.image : '/images/ayms/ayms-logo.png',
    `${siteOrigin}/`,
  ).toString();

  if (title !== route.title) errors.push(`${routePath} title mismatch: "${title}"`);
  if (description !== route.description) errors.push(`${routePath} description mismatch.`);
  if (canonical !== expectedCanonical) errors.push(`${routePath} canonical mismatch: ${canonical || 'missing'}`);
  if (metaContent(html, 'og:image', 'property') !== expectedSocialImage) errors.push(`${routePath} Open Graph image mismatch.`);
  if (metaContent(html, 'twitter:image') !== expectedSocialImage) errors.push(`${routePath} Twitter image mismatch.`);
  if (h1s.length !== 1) errors.push(`${routePath} has ${h1s.length} H1 elements; expected exactly one.`);
  if (!scriptJson(html, 'ayms-localbusiness-schema')) errors.push(`${routePath} is missing valid business JSON-LD.`);
  const routeSchema = scriptJson(html, 'ayms-route-schema');
  if (!routeSchema) errors.push(`${routePath} is missing valid route JSON-LD.`);

  for (const [value, owners, label] of [
    [title, titleOwners, 'title'],
    [description, descriptionOwners, 'description'],
    [h1s[0], h1Owners, 'H1'],
  ]) {
    if (!value) continue;
    if (owners.has(value)) errors.push(`Duplicate ${label}: ${owners.get(value)} and ${routePath}`);
    owners.set(value, routePath);
  }

  const schemaKeys = collectKeys(routeSchema);
  for (const unsafeKey of ['aggregateRating', 'review', 'reviewCount', 'openingHours', 'priceRange']) {
    if (schemaKeys.has(unsafeKey)) errors.push(`${routePath} schema includes unverified ${unsafeKey}.`);
  }

  const nodes = schemaNodes(routeSchema);
  const pageNode = nodes.find((node) => String(node?.['@id'] || '').endsWith('#webpage'));
  const expectedStructuredImage = hasVerifiedProjectImage
    ? new URL(route.image, `${siteOrigin}/`).toString()
    : null;

  if (expectedStructuredImage) {
    if (pageNode?.primaryImageOfPage?.url !== expectedStructuredImage) {
      errors.push(`${routePath} is missing its verified primaryImageOfPage.`);
    }
    const projectNode = nodes.find((node) => node?.['@type'] === 'CreativeWork');
    if (projectNode?.image !== expectedStructuredImage) {
      errors.push(`${routePath} is missing its verified CreativeWork image.`);
    }
  } else if (pageNode && 'primaryImageOfPage' in pageNode) {
    errors.push(`${routePath} uses primaryImageOfPage without a verified route image.`);
  }

  for (const node of nodes) {
    if ((node?.['@type'] === 'Service' || node?.['@type'] === 'BlogPosting') && 'image' in node) {
      errors.push(`${routePath} uses an unverified ${node['@type']} image.`);
    }
  }

  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
  if (/\b(?:lorem ipsum|coming soon|same-day guarantee|lifetime warranty)\b/i.test(main)) {
    errors.push(`${routePath} contains banned placeholder or unverified promise text.`);
  }
  if (/href=["']#["']/i.test(html)) errors.push(`${routePath} contains href="#".`);

  const ids = new Set([...html.matchAll(/\bid=["']([^"']+)["']/gi)].map((match) => match[1]));
  for (const match of html.matchAll(/\b(href|src)=["']([^"']+)["']/gi)) {
    const kind = match[1].toLowerCase();
    const reference = decodeEntities(match[2]);
    if (!reference || /^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(reference)) continue;
    internalReferences += 1;
    if (kind === 'src') imageReferences += 1;

    if (reference.startsWith('#')) {
      if (!ids.has(reference.slice(1))) errors.push(`${routePath} links to missing local anchor ${reference}.`);
      continue;
    }

    const url = new URL(reference, `${siteOrigin}${routePath}`);
    const pathname = decodeURI(url.pathname);
    if (url.hash && normalizeRoute(pathname) === routePath && !ids.has(url.hash.slice(1))) {
      errors.push(`${routePath} links to missing local anchor ${url.hash}.`);
    }

    if (kind === 'href' && !path.extname(pathname)) {
      const linkedRoute = normalizeRoute(pathname);
      if (!canonicalPaths.has(linkedRoute) && !redirectPaths.has(linkedRoute)) {
        errors.push(`${routePath} links to unknown internal route ${linkedRoute}.`);
      }
      continue;
    }

    const assetPath = path.join(distDirectory, ...pathname.split('/').filter(Boolean));
    if (!(await exists(assetPath))) errors.push(`${routePath} references missing asset ${pathname}.`);
  }
}

assertFamilyCount(routes, '/fence-types/', 6, 'Fence type');
assertFamilyCount(routes, '/services/', 9, 'Service');
assertFamilyCount(routes, '/service-areas/', 14, 'Service area');
assertFamilyCount(routes, '/projects/', 2, 'Gallery reference');
assertFamilyCount(routes, '/compare/', 6, 'Comparison');
assertLayoutVariants('/fence-types/', 3, 'Fence type');
assertLayoutVariants('/services/', 3, 'Service');
assertLayoutVariants('/service-areas/', 4, 'Service area');

if (!expectedLegacyBlogCount || legacyBlogInventory.length !== expectedLegacyBlogCount) {
  errors.push(`Legacy blog inventory has ${legacyBlogInventory.length} entries; expected ${expectedLegacyBlogCount || 'a declared count'}.`);
}
if (new Set(legacyBlogInventory.map((entry) => entry.source)).size !== legacyBlogInventory.length) {
  errors.push('Legacy blog inventory contains duplicate source URLs.');
}
for (const entry of legacyBlogInventory) {
  if (redirectDestinations.get(entry.source) !== entry.destination) {
    errors.push(`Legacy blog migration mismatch: ${entry.source} must redirect to ${entry.destination}.`);
  }
  if (!canonicalPaths.has(entry.destination)) {
    errors.push(`Legacy blog destination is not canonical: ${entry.destination}.`);
  }
}

const categoryRoutes = routes.filter((route) => route.path.startsWith('/resources/') && route.path !== '/resources/' && route.kind === 'collection');
const articleRoutes = routes.filter((route) => route.path.startsWith('/resources/') && route.kind === 'article');
if (categoryRoutes.length !== 6) errors.push(`Resource category route count is ${categoryRoutes.length}; expected 6.`);
const migratedLegacyArticles = legacyBlogInventory.filter((entry) => entry.disposition === 'migrated');
if (articleRoutes.length !== migratedLegacyArticles.length) {
  errors.push(`Article route count is ${articleRoutes.length}; expected ${migratedLegacyArticles.length} migrated legacy articles.`);
}
for (const entry of migratedLegacyArticles) {
  if (!articleRoutes.some((route) => normalizeRoute(route.path) === entry.destination)) {
    errors.push(`Migrated legacy article has no standalone canonical page: ${entry.destination}.`);
  }
}

for (const requiredPath of [
  '/', '/about/', '/contact/', '/request-estimate/', '/our-process/', '/warranty/', '/financing/',
  '/reviews/', '/fence-cost/', '/fence-supplies/', '/ask-ayms/', '/resources/', '/sitemap/',
]) {
  if (!canonicalPaths.has(requiredPath)) errors.push(`Missing required canonical route ${requiredPath}.`);
}

const sitemap = await readFile(path.join(distDirectory, 'sitemap.xml'), 'utf8');
const sitemapPaths = new Set(
  [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => normalizeRoute(new URL(match[1]).pathname)),
);
for (const routePath of canonicalPaths) {
  if (!sitemapPaths.has(routePath)) errors.push(`Sitemap omits ${routePath}.`);
}
for (const sitemapPath of sitemapPaths) {
  if (!canonicalPaths.has(sitemapPath)) errors.push(`Sitemap contains noncanonical route ${sitemapPath}.`);
}

const redirectsText = await readFile(path.join(distDirectory, '_redirects'), 'utf8');
for (const redirect of redirects) {
  const expected = `${normalizeRoute(redirect.source)} ${normalizeRoute(redirect.destination)} 301`;
  if (!redirectsText.split(/\r?\n/).includes(expected)) errors.push(`_redirects is missing: ${expected}`);
}

const vercelConfig = JSON.parse(await readFile(path.join(projectRoot, 'vercel.json'), 'utf8'));
const vercelPairs = new Set(vercelConfig.redirects.map((redirect) => `${normalizeRoute(redirect.source)}>${normalizeRoute(redirect.destination)}`));
for (const redirect of redirects) {
  const pair = `${normalizeRoute(redirect.source)}>${normalizeRoute(redirect.destination)}`;
  if (!vercelPairs.has(pair)) errors.push(`vercel.json is missing redirect ${pair}.`);
}
if (vercelPairs.size !== redirects.length) errors.push('vercel.json redirect count does not match the route manifest.');

const notFoundPath = path.join(distDirectory, '404.html');
if (!(await exists(notFoundPath))) {
  errors.push('Missing dist/404.html.');
} else {
  const notFound = await readFile(notFoundPath, 'utf8');
  if (canonicalHref(notFound)) errors.push('404.html must not contain a canonical URL.');
  if (scriptJson(notFound, 'ayms-route-schema')) errors.push('404.html must not contain canonical route JSON-LD.');
  if (metaContent(notFound, 'robots') !== 'noindex,follow') errors.push('404.html must be noindex,follow.');
}

if (await exists(path.join(distDirectory, 'crew-work.jpg'))) errors.push('Competitor-branded crew-work.jpg was copied to production.');

for (const [label, paths] of [
  ['service-area', [...canonicalPaths].filter((value) => value.startsWith('/service-areas/') && value !== '/service-areas/')],
  ['service', [...canonicalPaths].filter((value) => value.startsWith('/services/') && value !== '/services/')],
  ['fence-type', [...canonicalPaths].filter((value) => value.startsWith('/fence-types/') && value !== '/fence-types/')],
]) {
  let highest = { score: 0, pair: '' };
  for (let left = 0; left < paths.length; left += 1) {
    for (let right = left + 1; right < paths.length; right += 1) {
      const leftMain = routeHtml.get(paths[left])?.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
      const rightMain = routeHtml.get(paths[right])?.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
      const score = jaccard(tokens(leftMain), tokens(rightMain));
      if (score > highest.score) highest = { score, pair: `${paths[left]} ↔ ${paths[right]}` };
    }
  }
  notes.push(`Highest ${label} token similarity: ${(highest.score * 100).toFixed(1)}% (${highest.pair})`);
  if (highest.score > 0.92) errors.push(`${label} pages are too similar: ${highest.pair} at ${(highest.score * 100).toFixed(1)}%.`);
}

if (errors.length) {
  console.error(`Build validation failed with ${errors.length} issue${errors.length === 1 ? '' : 's'}:`);
  errors.forEach((error) => console.error(`- ${error}`));
  notes.forEach((note) => console.error(`- ${note}`));
  process.exit(1);
}

console.log(`Validated ${routes.length} canonical routes and ${redirects.length} redirects.`);
console.log(`Checked ${internalReferences} internal HTML references, including ${imageReferences} asset references.`);
notes.forEach((note) => console.log(note));

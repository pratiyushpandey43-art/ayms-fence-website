import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDirectory, '..');
const clientDirectory = path.join(projectRoot, 'dist');
const serverEntry = path.join(projectRoot, 'dist-ssr', 'entry-server.js');
const templatePath = path.join(clientDirectory, 'index.html');
const siteUrl = (process.env.SITE_URL || process.env.VITE_SITE_URL || 'https://aymsfence.com').replace(/\/+$/, '');

const {
  CANONICAL_ROUTES,
  LEGACY_REDIRECTS,
  buildLocalBusinessSchema,
  buildRouteSchema,
  metadataImageForRoute,
  normalizeRoutePath,
  render,
} = await import(`${pathToFileURL(serverEntry).href}?build=${Date.now()}`);

const template = await readFile(templatePath, 'utf8');

if (!template.includes('<div id="root"></div>')) {
  throw new Error('The client build template is missing an empty #root element.');
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeXml(value) {
  return escapeHtml(value);
}

function safeJson(value) {
  return JSON.stringify(value).replaceAll('<', '\\u003c');
}

function absoluteUrl(routePath) {
  return new URL(routePath.replace(/^\//, ''), `${siteUrl}/`).toString();
}

function outputPathForRoute(routePath) {
  const normalized = normalizeRoutePath(routePath);
  if (normalized === '/') return path.join(clientDirectory, 'index.html');
  const segments = normalized.split('/').filter(Boolean);
  return path.join(clientDirectory, ...segments, 'index.html');
}

function replaceDocumentMetadata(documentHtml, route, { canonical = true, routeSchema = true } = {}) {
  const canonicalUrl = absoluteUrl(route.path);
  const imageUrl = absoluteUrl(metadataImageForRoute(route));
  const ogType = ['article', 'project', 'comparison'].includes(route.kind) ? 'article' : 'website';
  const title = escapeHtml(route.title);
  const description = escapeHtml(route.description);

  let html = documentHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
  html = html.replace(
    /<meta\s+name=["']description["'][^>]*>/i,
    `<meta name="description" content="${description}" />`,
  );

  const routeHead = [
    canonical ? `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />` : '',
    `<meta property="og:site_name" content="AYMS Fence" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    canonical ? `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />` : '',
    `<meta property="og:image" content="${escapeHtml(imageUrl)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${escapeHtml(imageUrl)}" />`,
    `<script id="ayms-localbusiness-schema" type="application/ld+json">${safeJson(buildLocalBusinessSchema(siteUrl))}</script>`,
    routeSchema ? `<script id="ayms-route-schema" type="application/ld+json">${safeJson(buildRouteSchema(route, siteUrl))}</script>` : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  return html.replace('</head>', `    ${routeHead}\n  </head>`);
}

function renderCanonicalDocument(route) {
  const appHtml = render(route.path);
  if (!/<h1(?:\s|>)/i.test(appHtml)) {
    throw new Error(`Prerendered route does not contain an H1: ${route.path}`);
  }

  const withApp = template.replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`);
  const documentHtml = replaceDocumentMetadata(withApp, route);

  if (!documentHtml.includes(`rel="canonical" href="${absoluteUrl(route.path)}"`)) {
    throw new Error(`Canonical URL was not injected for ${route.path}`);
  }

  return documentHtml;
}

function renderRedirectDocument(redirect) {
  const destinationUrl = absoluteUrl(redirect.destination);
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex,follow" />
    <meta http-equiv="refresh" content="0;url=${escapeHtml(destinationUrl)}" />
    <link rel="canonical" href="${escapeHtml(destinationUrl)}" />
    <title>Page moved | AYMS Fence</title>
    <script>window.location.replace(${JSON.stringify(destinationUrl)});</script>
  </head>
  <body>
    <main>
      <h1>This page has moved.</h1>
      <p><a href="${escapeHtml(destinationUrl)}">Continue to the current AYMS Fence page</a>.</p>
    </main>
  </body>
</html>
`;
}

async function writeRoute(routePath, html) {
  const destination = outputPathForRoute(routePath);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, html, 'utf8');
}

for (const route of CANONICAL_ROUTES) {
  await writeRoute(route.path, renderCanonicalDocument(route));
}

for (const redirect of LEGACY_REDIRECTS) {
  await writeRoute(redirect.source, renderRedirectDocument(redirect));
}

const notFoundRoute = {
  path: '/404/',
  title: 'Page Not Found | AYMS Fence',
  description: "The page you were looking for doesn't exist. Call AYMS Fence or navigate back to the homepage.",
  label: 'Page Not Found',
  kind: 'standard',
  image: '/hero-home.jpg',
  breadcrumbs: [],
};
const notFoundApp = render('/__ayms-not-found__/');
let notFoundDocument = template.replace('<div id="root"></div>', () => `<div id="root">${notFoundApp}</div>`);
notFoundDocument = replaceDocumentMetadata(notFoundDocument, notFoundRoute, { canonical: false, routeSchema: false });
notFoundDocument = notFoundDocument.replace('</head>', '    <meta name="robots" content="noindex,follow" />\n  </head>');
await writeFile(path.join(clientDirectory, '404.html'), notFoundDocument, 'utf8');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${CANONICAL_ROUTES.map((route) => `  <url><loc>${escapeXml(absoluteUrl(route.path))}</loc></url>`).join('\n')}
</urlset>
`;
await writeFile(path.join(clientDirectory, 'sitemap.xml'), sitemap, 'utf8');

const redirectsFile = `${LEGACY_REDIRECTS.map(
  (redirect) => `${redirect.source} ${redirect.destination} 301`,
).join('\n')}\n`;
await writeFile(path.join(clientDirectory, '_redirects'), redirectsFile, 'utf8');

await writeFile(
  path.join(clientDirectory, 'route-manifest.json'),
  `${JSON.stringify({ canonicalRoutes: CANONICAL_ROUTES, legacyRedirects: LEGACY_REDIRECTS }, null, 2)}\n`,
  'utf8',
);

console.log(
  `Prerendered ${CANONICAL_ROUTES.length} canonical routes and ${LEGACY_REDIRECTS.length} legacy redirects for ${siteUrl}.`,
);

import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDirectory, '..');
const distRoot = path.join(projectRoot, 'dist');
const manifestPath = path.join(distRoot, 'route-manifest.json');

const MIME_TYPES = new Map([
  ['.avif', 'image/avif'],
  ['.css', 'text/css; charset=utf-8'],
  ['.gif', 'image/gif'],
  ['.html', 'text/html; charset=utf-8'],
  ['.ico', 'image/x-icon'],
  ['.jpeg', 'image/jpeg'],
  ['.jpg', 'image/jpeg'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.map', 'application/json; charset=utf-8'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml; charset=utf-8'],
  ['.txt', 'text/plain; charset=utf-8'],
  ['.webmanifest', 'application/manifest+json; charset=utf-8'],
  ['.webp', 'image/webp'],
  ['.xml', 'application/xml; charset=utf-8'],
]);

function readOption(name) {
  const inline = process.argv.find((argument) => argument.startsWith(`${name}=`));
  if (inline) return inline.slice(name.length + 1);
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

if (process.argv.includes('--help')) {
  console.log(`Serve the prerendered dist directory with production-like redirects and 404 responses.

Usage: node scripts/preview-server.mjs [--host 127.0.0.1] [--port 4173]

Environment: PREVIEW_HOST and PREVIEW_PORT (or PORT) provide the same settings.`);
  process.exit(0);
}

const host = readOption('--host') || process.env.PREVIEW_HOST || '127.0.0.1';
const portValue = readOption('--port') || process.env.PREVIEW_PORT || process.env.PORT || '4173';
const port = Number(portValue);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error(`Invalid preview port "${portValue}". Use an integer from 1 to 65535.`);
}

const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
const redirectMap = new Map(
  manifest.legacyRedirects.flatMap(({ source, destination }) => {
    const withoutTrailingSlash = source === '/' ? '/' : source.replace(/\/$/, '');
    return [[source, destination], [withoutTrailingSlash, destination]];
  }),
);
const notFoundPath = path.join(distRoot, '404.html');

function safePathname(rawUrl = '/') {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(rawUrl, 'http://preview.local').pathname);
  } catch {
    return null;
  }

  if (pathname.includes('\\') || pathname.includes('\0')) return null;
  const segments = pathname.split('/').filter(Boolean);
  if (segments.some((segment) => segment === '.' || segment === '..')) return null;
  return `/${segments.join('/')}${pathname.endsWith('/') && segments.length ? '/' : ''}`;
}

function resolveWithinDist(pathname) {
  const segments = pathname.split('/').filter(Boolean);
  const resolved = path.resolve(distRoot, ...segments);
  const relative = path.relative(distRoot, resolved);
  if (relative.startsWith('..') || path.isAbsolute(relative)) return null;
  return resolved;
}

async function fileCandidate(pathname) {
  const resolved = resolveWithinDist(pathname);
  if (!resolved) return null;

  const candidates = pathname === '/'
    ? [path.join(distRoot, 'index.html')]
    : path.extname(pathname)
      ? [resolved]
      : [path.join(resolved, 'index.html')];

  for (const candidate of candidates) {
    try {
      if ((await stat(candidate)).isFile()) return candidate;
    } catch {
      // Try the next candidate, then fall through to the prerendered 404 page.
    }
  }
  return null;
}

function sendFile(request, response, filePath, statusCode) {
  response.writeHead(statusCode, {
    'Content-Type': MIME_TYPES.get(path.extname(filePath).toLowerCase()) || 'application/octet-stream',
    'X-Content-Type-Options': 'nosniff',
  });
  if (request.method === 'HEAD') {
    response.end();
    return;
  }
  createReadStream(filePath).on('error', (error) => {
    if (!response.headersSent) response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end(`Preview server could not read the requested file: ${error.message}`);
  }).pipe(response);
}

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD', 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Method Not Allowed');
    return;
  }

  const pathname = safePathname(request.url);
  if (!pathname) {
    sendFile(request, response, notFoundPath, 404);
    return;
  }

  const destination = redirectMap.get(pathname);
  if (destination) {
    response.writeHead(301, { Location: destination, 'Cache-Control': 'no-store' });
    response.end();
    return;
  }

  const filePath = await fileCandidate(pathname);
  sendFile(request, response, filePath || notFoundPath, filePath ? 200 : 404);
});

server.on('error', (error) => {
  console.error(`Static preview server failed: ${error.message}`);
  process.exitCode = 1;
});

server.listen(port, host, () => {
  console.log(`Static preview listening at http://${host}:${port}/`);
  console.log(`Serving ${manifest.canonicalRoutes.length} canonical routes and ${manifest.legacyRedirects.length} HTTP redirects from dist.`);
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}

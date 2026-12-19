import { createReadStream } from 'node:fs';
import { access, readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const siteRoot = path.join(projectRoot, 'dist/hola-espanol/browser');
const redirectsPath = path.join(siteRoot, '_redirects');
const mimeTypes = new Map([
  ['.css', 'text/css; charset=utf-8'],
  ['.html', 'text/html; charset=utf-8'],
  ['.ico', 'image/x-icon'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml'],
  ['.ttf', 'font/ttf'],
  ['.txt', 'text/plain; charset=utf-8'],
  ['.webp', 'image/webp'],
  ['.woff2', 'font/woff2'],
  ['.xml', 'application/xml; charset=utf-8'],
]);

await access(path.join(siteRoot, 'index.html'));
const redirects = (await readFile(redirectsPath, 'utf8'))
  .split(/\r?\n/u)
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith('#'))
  .map((line) => line.split(/\s+/u))
  .filter((parts) => parts.length >= 3 && ['200', '301', '302', '307', '308'].includes(parts[2]))
  .map(([source, destination, status]) => ({ source, destination, status: Number(status) }));

function rewrite(pathname) {
  for (const rule of redirects) {
    if (rule.source.endsWith('/*')) {
      const base = rule.source.slice(0, -2);
      if (pathname.startsWith(`${base}/`)) return rule;
    } else if (pathname === rule.source) {
      return rule;
    }
  }
  return { destination: pathname, status: 200 };
}

async function findFile(pathname) {
  const safePath = path.posix.normalize(`/${pathname}`).replace(/^\/+/, '');
  const candidates = [safePath, `${safePath}.html`, path.posix.join(safePath, 'index.html')];

  for (const candidate of candidates) {
    const filePath = path.resolve(siteRoot, candidate);
    if (
      !filePath.startsWith(`${siteRoot}${path.sep}`) &&
      filePath !== path.join(siteRoot, 'index.html')
    ) {
      continue;
    }
    try {
      if ((await stat(filePath)).isFile()) return filePath;
    } catch {
      // Try the next static-file form.
    }
  }
  return undefined;
}

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
  } catch {
    response.writeHead(400).end('Bad request');
    return;
  }

  const redirect = rewrite(pathname);
  if (redirect.status !== 200) {
    response.writeHead(redirect.status, { Location: redirect.destination }).end();
    return;
  }
  const filePath = await findFile(
    redirect.destination === '/' ? 'index.html' : redirect.destination,
  );
  const selectedFile = filePath ?? path.join(siteRoot, '404.html');
  const status = filePath ? 200 : 404;
  response.writeHead(status, {
    'Content-Type': mimeTypes.get(path.extname(selectedFile)) ?? 'application/octet-stream',
    'X-Content-Type-Options': 'nosniff',
  });
  if (request.method === 'HEAD') {
    response.end();
    return;
  }
  createReadStream(selectedFile).pipe(response);
});

const port = Number(process.env['PORT'] ?? 4200);
server.listen(port, '127.0.0.1', () => {
  process.stdout.write(`Production static site: http://127.0.0.1:${port}/\n`);
});

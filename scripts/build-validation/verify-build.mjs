import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const packageJson = JSON.parse(await readFile(path.join(projectRoot, 'package.json'), 'utf8'));
const angularJson = JSON.parse(await readFile(path.join(projectRoot, 'angular.json'), 'utf8'));
const projectName = packageJson.name;
const outputRoot = path.join(projectRoot, 'dist', projectName, 'browser');

assert.equal(angularJson.projects[projectName].architect.build.options.outputMode, 'static', 'Angular outputMode must be static');

const requiredFiles = ['index.html', 'index.csr.html', 'courses.html', '404.html', '_headers', '_redirects', 'sitemap.xml', 'data/manifest.json', 'data/artifacts.json', 'data/prerender-routes.json', 'data/curriculum/curriculum-course.json', 'data/entities/vocabulary.json', 'data/entities/grammar.json', 'data/entities/exercise.json', 'data/entities/test.json', 'data/h5p/h5p.json'];
for (const relativePath of requiredFiles) {
  await readFile(path.join(outputRoot, relativePath));
}

const homepage = await readFile(path.join(outputRoot, 'index.html'), 'utf8');
assert.match(homepage, /¡Hola! Испански/iu, 'prerendered homepage must contain meaningful product content');
assert.match(homepage, /<h1[^>]*>[^<]+/iu, 'prerendered homepage must contain a heading');

const notFound = await readFile(path.join(outputRoot, '404.html'), 'utf8');
assert.match(notFound, /name="robots" content="noindex"/iu);
assert.match(notFound, /lang="bg"/iu);
assert.match(notFound, /lang="es"/iu);
assert.doesNotMatch(notFound, /<script\b/iu, '404 page must not depend on JavaScript');
assert.doesNotMatch(notFound, /<link\b[^>]*href="https?:/iu, '404 page must not load external resources');

const redirects = (await readFile(path.join(outputRoot, '_redirects'), 'utf8'))
  .split(/\r?\n/u)
  .map((line) => line.trim())
  .filter((line) => line.length > 0 && !line.startsWith('#'))
  .map((line) => line.split(/\s+/u));
const redirectSources = new Set(redirects.map(([source]) => source));
for (const family of ['dashboard', 'progress', 'settings', 'flashcards', 'exercises', 'tests']) {
  assert.ok(redirectSources.has(`/${family}`), `missing base rewrite for /${family}`);
  assert.ok(redirectSources.has(`/${family}/*`), `missing nested rewrite for /${family}/*`);
}
for (const forbidden of ['/', '/*', '/courses/*', '/lessons/*', '/dictionary/*', '/grammar/*']) {
  assert.ok(!redirectSources.has(forbidden), `public or wildcard route must not be rewritten: ${forbidden}`);
}
const sitemap = await readFile(path.join(outputRoot, 'sitemap.xml'), 'utf8');
assert.match(sitemap, /<urlset/iu);
for (const [source, destination, status] of redirects) {
  assert.equal(destination, '/index.csr.html', `unexpected rewrite destination for ${source}`);
  assert.equal(status, '200', `client route must use an internal 200 rewrite: ${source}`);
}

const manifest = JSON.parse(await readFile(path.join(outputRoot, 'data/manifest.json'), 'utf8'));
assert.equal(manifest.schemaVersion, 1);
assert.equal(typeof manifest.contentVersion, 'string');
assert.ok(Array.isArray(manifest.partitions));
for (const partition of manifest.partitions) {
  assert.match(partition.id, /^[a-z0-9-]+$/u);
  assert.match(partition.path, /^\/data\/[a-z0-9/-]+\.json$/u);
  JSON.parse(await readFile(path.join(outputRoot, partition.path.slice(1)), 'utf8'));
}
const prerenderRoutes = JSON.parse(await readFile(path.join(outputRoot, 'data/prerender-routes.json'), 'utf8'));
for (const route of prerenderRoutes) {
  const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
  const html = await readFile(path.join(outputRoot, file), 'utf8');
  assert.match(html, /<h1\b[^>]*>[^<]+/iu, `prerendered route must contain a visible heading: ${route}`);
  assert.match(html, /<link rel="canonical" href="[^" ]+"/iu, `missing canonical metadata for ${route}`);
  assert.match(html, /property="og:title"/iu, `missing Open Graph title for ${route}`);
  assert.match(html, /property="og:description"/iu, `missing Open Graph description for ${route}`);
}
for (const route of ['/lessons/saludos', '/lessons/presentarse', '/dictionary/hola', '/dictionary/llamarse', '/grammar/ser-identidad', '/grammar/signos-de-interrogacion']) assert.ok(prerenderRoutes.includes(route), `missing public route ${route}`);
const artifactManifest = JSON.parse(await readFile(path.join(outputRoot, 'data/artifacts.json'), 'utf8'));
assert.equal(artifactManifest.schemaVersion, 1);
assert.ok(artifactManifest.artifacts.some(({ path }) => path === '/data/h5p/h5p.json'));
const h5p = JSON.parse(await readFile(path.join(outputRoot, 'data/h5p/h5p.json'), 'utf8'));
assert.equal(h5p.entries[0].deploymentUrl, null, 'unconfigured H5P placeholders must not invent a deployment URL');

const browserFiles = await readdir(outputRoot, { recursive: true, withFileTypes: true });
const bundleFiles = browserFiles
  .filter((entry) => entry.isFile() && /\.(?:m?js)$/u.test(entry.name))
  .map((entry) => path.join(entry.parentPath, entry.name));
const forbiddenBundleMarkers = ['uniqueKeys', 'remark-directive', 'remark-parse', 'parseDocument'];
for (const bundlePath of bundleFiles) {
  const contents = await readFile(bundlePath, 'utf8');
  for (const marker of forbiddenBundleMarkers) {
    assert.ok(!contents.includes(marker), `authoring/compiler marker ${marker} found in browser bundle ${bundlePath}`);
  }
}

console.log(`Build artifact invariants passed for ${outputRoot}`);

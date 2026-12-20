import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import ts from 'typescript';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const packageJson = JSON.parse(await readFile(path.join(projectRoot, 'package.json'), 'utf8'));
const outputRoot = path.join(projectRoot, 'dist', 'analog', 'public');

for (const relativePath of [
  'index.html',
  'index.csr.html',
  'courses.html',
  'courses/a1.html',
  'dictionary.html',
  '404.html',
  '_headers',
  '_redirects',
  'sitemap.xml',
]) {
  await readFile(path.join(outputRoot, relativePath));
}
const generatedRouteSource = await readFile(
  path.join(projectRoot, 'src/app/generated/public-routes.ts'),
  'utf8',
);
async function generatedExport(source, exportName, label) {
  const sourceFile = ts.createSourceFile(
    `${label}.ts`,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );
  let initializer;
  const visit = (node) => {
    if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.name.text === exportName &&
      node.initializer
    )
      initializer = node.initializer;
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
  assert.ok(initializer, `generated module ${label} must export ${exportName}`);
  while (ts.isAsExpression(initializer) || ts.isSatisfiesExpression(initializer)) {
    initializer = initializer.expression;
  }
  const javascript = ts.transpileModule(
    `export const value = ${initializer.getText(sourceFile)};`,
    {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    },
  ).outputText;
  const encoded = Buffer.from(javascript).toString('base64');
  return (await import(`data:text/javascript;base64,${encoded}`)).value;
}
const prerenderRoutes = await generatedExport(
  generatedRouteSource,
  'publishedPublicRoutes',
  'public-routes',
);
assert.ok(Array.isArray(prerenderRoutes));
assert.ok(!prerenderRoutes.some((route) => route.startsWith('/grammar/')));
async function generatedContent(moduleName) {
  const source = await readFile(
    path.join(projectRoot, `src/app/generated/content/${moduleName}.ts`),
    'utf8',
  );
  return generatedExport(source, 'content', moduleName);
}
const lessons = await generatedContent('lessons');
const vocabulary = await generatedContent('vocabulary');
const dictionaryIndexPayload = await generatedContent('dictionary-search');
const tests = await generatedContent('tests');
for (const test of tests)
  assert.ok(Number.isInteger(test.spiceLevel) && test.spiceLevel >= 1 && test.spiceLevel <= 5);
for (const lesson of lessons) assert.ok(prerenderRoutes.includes(`/lessons/${lesson.id}`));
for (const word of vocabulary) assert.ok(prerenderRoutes.includes(`/dictionary/${word.id}`));

const homepage = await readFile(path.join(outputRoot, 'index.html'), 'utf8');
assert.match(homepage, /¡Hola! Испански/iu);
const primaryNavigation =
  homepage.match(/<nav\b[^>]*class="primary-nav"[^>]*>[\s\S]*?<\/nav>/u)?.[0] ?? '';
assert.ok(primaryNavigation, 'primary navigation must be rendered');
for (const route of ['/courses', '/dictionary', '/flashcards', '/tests'])
  assert.ok(primaryNavigation.includes(`href="${route}"`));
assert.equal(
  (primaryNavigation.match(/<a\b/gu) ?? []).length,
  4,
  'primary navigation must contain exactly four destinations',
);
for (const forbidden of ['/grammar', '/exercises', '/settings', '/progress'])
  assert.ok(!primaryNavigation.includes(forbidden));

const notFound = await readFile(path.join(outputRoot, '404.html'), 'utf8');
assert.match(notFound, /name="robots" content="noindex"/iu);
assert.match(notFound, /lang="bg"/iu);
assert.match(notFound, /lang="es"/iu);
assert.doesNotMatch(notFound, /<script\b/iu);
assert.doesNotMatch(notFound, /<link\b[^>]*href="https?:/iu);

const redirects = (await readFile(path.join(outputRoot, '_redirects'), 'utf8'))
  .split(/\r?\n/u)
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith('#'))
  .map((line) => line.split(/\s+/u));
const redirectSources = new Set(redirects.map(([source]) => source));
for (const family of ['dashboard', 'progress', 'settings', 'flashcards', 'exercises', 'tests']) {
  assert.ok(redirectSources.has(`/${family}`));
  assert.ok(redirectSources.has(`/${family}/*`));
}
for (const forbidden of ['/', '/*', '/courses/*', '/lessons/*', '/dictionary/*', '/grammar/*'])
  assert.ok(!redirectSources.has(forbidden));
assert.ok(
  redirects.some(
    ([from, to, status]) =>
      from === '/grammar/ser-identidad' && to === '/lessons/presentarse' && status === '301',
  ),
);
for (const [, destination, status] of redirects.filter(([, , code]) => code === '200')) {
  assert.equal(destination, '/index.csr');
}

const sitemap = await readFile(path.join(outputRoot, 'sitemap.xml'), 'utf8');
for (const route of ['/', '/courses', '/dictionary', ...prerenderRoutes]) {
  const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
  const html = await readFile(path.join(outputRoot, file), 'utf8');
  assert.match(html, /<h1\b[^>]*>[^<]+/iu, `missing heading in ${route}`);
  assert.match(html, /<link rel="canonical" href="[^"]+"/iu, `missing canonical in ${route}`);
  assert.match(html, /property="og:title"/iu, `missing Open Graph title in ${route}`);
  assert.ok(sitemap.includes(route), `missing sitemap route ${route}`);
  if (route === '/lessons/presentarse') {
    assert.ok(html.includes('Me llamo Ana.'), 'Spanish lesson content must be prerendered');
    assert.ok(
      html.includes('Глаголът ser'),
      'referenced grammar must be prerendered within its lesson',
    );
    assert.ok(html.includes('Провери'), 'associated exercise must be available within the lesson');
    assert.ok(
      html.includes('Repaso: primeros pasos'),
      'associated test must be discoverable within the lesson',
    );
  }
  if (route.startsWith('/lessons/')) {
    const lesson = lessons.find((entry) => route === `/lessons/${entry.id}`);
    assert.ok(lesson, `lesson route ${route} must have a generated source entry`);
    assert.ok(html.includes(lesson.title.es), `lesson authored content absent from ${route}`);
  }
  if (route.startsWith('/dictionary/')) {
    const wordId = route.split('/').at(-1);
    const word = vocabulary.find((entry) => entry.id === wordId);
    assert.ok(word, `dictionary route ${route} must have a generated source entry`);
    assert.match(
      html,
      new RegExp(`<h1[^>]*>${word.term}<`, 'u'),
      `dictionary term absent from ${route}`,
    );
    assert.ok(html.includes(word.translation), `dictionary translation absent from ${route}`);
  }
}

const outputEntries = await readdir(outputRoot, { recursive: true, withFileTypes: true });
assert.ok(
  !outputEntries.some((entry) => entry.name === '_worker.js'),
  'Cloudflare Pages output must contain static files only, without a Worker bundle',
);
const jsonArtifacts = outputEntries.filter(
  (entry) => entry.isFile() && entry.name.endsWith('.json'),
);
const flashcardsShell = await readFile(path.join(outputRoot, 'flashcards.html'), 'utf8');
assert.doesNotMatch(
  flashcardsShell,
  /<app-flashcards\b/u,
  'personal flashcard route must be client rendered',
);
assert.deepEqual(
  jsonArtifacts.map((entry) => entry.name),
  [],
  'deployment must not contain JSON learning-content artifacts',
);
const jsFiles = outputEntries
  .filter((entry) => entry.isFile() && entry.name.endsWith('.js'))
  .map((entry) => path.join(entry.parentPath, entry.name));
const forbiddenMarkers = [
  'uniqueKeys',
  'remark-directive',
  'remark-parse',
  'parseDocument',
  '/data/manifest.json',
  '/data/entities/',
];
for (const bundlePath of jsFiles) {
  const contents = await readFile(bundlePath, 'utf8');
  for (const marker of forbiddenMarkers)
    assert.ok(!contents.includes(marker), `unexpected marker ${marker} in ${bundlePath}`);
}
const indexScripts = [...homepage.matchAll(/<script[^>]+src="([^"]+)"/gu)].map((match) =>
  path.join(outputRoot, match[1].replace(/^\//u, '')),
);
for (const scriptPath of indexScripts) {
  const contents = await readFile(scriptPath, 'utf8');
  assert.ok(
    !contents.includes('Me llamo Ana.'),
    'dictionary data must not be in the initial JavaScript bundle',
  );
  for (const document of dictionaryIndexPayload)
    assert.ok(
      !contents.includes(document.text),
      `dictionary search data for ${document.id} must not be in the initial JavaScript bundle`,
    );
}

const allFiles = outputEntries
  .filter((entry) => entry.isFile())
  .map((entry) => path.join(entry.parentPath, entry.name));
const fileSizes = await Promise.all(
  allFiles.map(async (file) => ({ file, bytes: (await readFile(file)).byteLength })),
);
const jsSizes = fileSizes.filter(({ file }) => file.endsWith('.js'));
const htmlSizes = fileSizes.filter(({ file }) => file.endsWith('.html'));
const indexJsSizes = await Promise.all(
  indexScripts.map(async (file) => {
    const content = await readFile(file);
    return { raw: content.byteLength, gzip: gzipSync(content).byteLength };
  }),
);
const dictionaryIndexFiles = await Promise.all(
  jsFiles.map(async (file) => ({ file, content: await readFile(file) })),
);
const dictionaryIndex = dictionaryIndexFiles.find(({ content }) =>
  content.includes(Buffer.from('llamarse казвам се')),
);
assert.ok(dictionaryIndex, 'a generated lazy dictionary search-index module must be present');
console.log(
  JSON.stringify(
    {
      outputBytes: fileSizes.reduce((sum, item) => sum + item.bytes, 0),
      outputGzipBytes: gzipSync(
        Buffer.concat(await Promise.all(allFiles.map((file) => readFile(file)))),
      ).byteLength,
      prerenderedHtmlBytes: htmlSizes.reduce((sum, item) => sum + item.bytes, 0),
      prerenderedHtmlGzipBytes: gzipSync(
        Buffer.concat(await Promise.all(htmlSizes.map(({ file }) => readFile(file)))),
      ).byteLength,
      allJavaScriptBytes: jsSizes.reduce((sum, item) => sum + item.bytes, 0),
      initialJavaScriptRawBytes: indexJsSizes.reduce((sum, item) => sum + item.raw, 0),
      initialJavaScriptGzipBytes: indexJsSizes.reduce((sum, item) => sum + item.gzip, 0),
      dictionarySearchIndexBytes: dictionaryIndex.content.byteLength,
      dictionarySearchIndexGzipBytes: gzipSync(dictionaryIndex.content).byteLength,
    },
    null,
    2,
  ),
);

console.log(
  `Build artifact invariants passed for ${outputRoot}; ${prerenderRoutes.length + 3} public content routes checked.`,
);

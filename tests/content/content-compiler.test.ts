import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, test } from 'node:test';
import {
  compileContentTree,
  compileEntry,
  compileMarkdown,
  ContentValidationError,
  parseYamlContent,
} from '../../scripts/content-compilation/compiler';

const temporaryRoots: string[] = [];

afterEach(async () => {
  await Promise.all(
    temporaryRoots.splice(0).map((root) => rm(root, { recursive: true, force: true })),
  );
});

test('YAML 1.2 parsing rejects duplicate mapping keys with source location', () => {
  assert.throws(
    () => parseYamlContent('enabled: true\nenabled: false\n', 'content/sample.yaml'),
    (error: unknown) =>
      error instanceof ContentValidationError && /content\/sample\.yaml:2:1/.test(error.message),
  );
});

test('ambiguous unquoted YAML 1.1 scalars fail while quoted values remain strings', () => {
  assert.throws(
    () => parseYamlContent('visible: no\n', 'content/sample.yaml'),
    (error: unknown) => error instanceof ContentValidationError && /:1:10/.test(error.message),
  );
  assert.deepEqual(parseYamlContent('visible: "no"\n', 'content/sample.yaml'), { visible: 'no' });
  assert.deepEqual(parseYamlContent('enabled: false\n', 'content/sample.yaml'), { enabled: false });
});

test('Markdown directives compile to typed blocks through the AST', () => {
  const markdown = [
    '# Hola',
    ':::bg',
    'Здравейте.',
    ':::',
    ':::example',
    'es: "Me llamo Ana."',
    'bg: "Казвам се Ана."',
    ':::',
  ].join('\n');
  const blocks = compileMarkdown(markdown, 'content/welcome.yaml', 'welcome');
  assert.equal(blocks[0]?.type, 'heading');
  assert.deepEqual(blocks[1], {
    type: 'bg',
    language: 'bg',
    content: [{ type: 'paragraph', children: [{ type: 'text', value: 'Здравейте.' }] }],
  });
  assert.deepEqual(blocks[2], { type: 'example', es: 'Me llamo Ana.', bg: 'Казвам се Ана.' });
});

test('unknown, nested, unclosed, or structured-invalid directives fail compilation', () => {
  for (const markdown of [
    ':::future\ntext\n:::',
    ':::bg\n:::note\ntext\n:::\n:::',
    ':::bg\ntext\n',
    ':::example\nes: yes\n:::',
  ]) {
    assert.throws(
      () => compileMarkdown(markdown, 'content/sample.yaml', 'sample'),
      ContentValidationError,
    );
  }
});

test('raw HTML, unsafe URLs, and unapproved image paths are rejected', () => {
  assert.throws(
    () => compileMarkdown('<script>alert(1)</script>', 'content/sample.yaml', 'sample'),
    ContentValidationError,
  );
  assert.throws(
    () => compileMarkdown('[open](javascript:alert(1))', 'content/sample.yaml', 'sample'),
    ContentValidationError,
  );
  assert.throws(
    () => compileMarkdown('![image](/private/image.png)', 'content/sample.yaml', 'sample'),
    ContentValidationError,
  );
});

test('content IDs and source shape are validated before compilation', () => {
  assert.throws(
    () =>
      compileEntry(
        {
          id: 'Welcome',
          kind: 'lesson',
          level: 'A1',
          title: { es: 'Hola' },
          markdown: 'Hola.',
        },
        'content/welcome.yaml',
      ),
    ContentValidationError,
  );
});

test('content compilation rejects duplicate IDs and produces deterministic route modules', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'hola-content-'));
  temporaryRoots.push(root);
  const source = path.join(root, 'content');
  const output = path.join(root, 'public');
  await mkdir(source, { recursive: true });
  const entry = [
    'id: hola-a1',
    'kind: lesson',
    'level: A1',
    'title:',
    '  es: Hola',
    'markdown: |-',
    '  # Hola',
  ].join('\n');
  await writeFile(path.join(source, 'one.yaml'), entry, 'utf8');
  await compileContentTree(source, output);
  const generatedModule = path.join(root, 'src', 'app', 'generated', 'content', 'lessons.ts');
  const firstModule = await readFile(generatedModule, 'utf8');
  await compileContentTree(source, output);
  assert.equal(await readFile(generatedModule, 'utf8'), firstModule);
  assert.match(firstModule, /hola-a1/);

  await writeFile(path.join(source, 'two.yaml'), entry.replace('Hola', 'Adios'), 'utf8');
  await assert.rejects(() => compileContentTree(source, output), ContentValidationError);
});

test('starter corpus is authentic, linked, and compiles into curriculum, exercise and H5P artifacts', async () => {
  const project = process.cwd();
  await compileContentTree(path.join(project, 'content'), path.join(project, 'public'), false);
  const salutations = parseYamlContent(
    await readFile(path.join(project, 'content/curriculum/saludos.yaml'), 'utf8'),
    'content/curriculum/saludos.yaml',
  ) as { markdown: string };
  assert.match(salutations.markdown, /buenos días/u);
  const introductions = parseYamlContent(
    await readFile(path.join(project, 'content/curriculum/presentarse.yaml'), 'utf8'),
    'content/curriculum/presentarse.yaml',
  ) as { markdown: string };
  assert.match(introductions.markdown, /¿Cómo te llamas\?/u);
  const grammar = parseYamlContent(
    await readFile(path.join(project, 'content/grammar/signos-de-interrogacion.yaml'), 'utf8'),
    'content/grammar/signos-de-interrogacion.yaml',
  ) as { explanation: { es: string; bg: string }; categories: string[] };
  assert.match(grammar.explanation.es, /¿ y terminan con \?/u);
  assert.match(grammar.explanation.bg, /В испанския език/u);
  assert.ok(grammar.categories.includes('questions'));
});

test('cross-entity references fail with content ID and source path', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'hola-refs-'));
  temporaryRoots.push(root);
  const source = path.join(root, 'content');
  await mkdir(source, { recursive: true });
  await writeFile(
    path.join(source, 'lesson.yaml'),
    'id: lesson-a\nkind: lesson\nlevel: A1\ntitle:\n  es: Hola\nreferences: [missing-entry]\nmarkdown: Hola.\n',
    'utf8',
  );
  await assert.rejects(
    () => compileContentTree(source, path.join(root, 'public'), false),
    /lesson\.yaml:1:1 \[lesson-a\].*missing-entry/u,
  );
});

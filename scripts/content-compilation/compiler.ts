import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { format as formatPrettier } from 'prettier';
import { isAlias, isScalar, LineCounter, parseDocument, visit } from 'yaml';
import { unified } from 'unified';
import remarkDirective from 'remark-directive';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import { z } from 'zod';
import {
  compiledContentEntrySchema,
  contentIdSchema,
  exerciseEntrySchema,
  grammarEntrySchema,
  h5pEntrySchema,
  mediaEntrySchema,
  testEntrySchema,
  vocabularyEntrySchema,
} from '../../src/app/content/models/content.models';
import type { ContentBlock, InlineNode } from '../../src/app/content/models/content.models';

const sourceEntrySchema = z
  .object({
    id: contentIdSchema,
    kind: z.enum(['lesson', 'dictionary', 'grammar', 'exercise', 'test']),
    level: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']).optional(),
    title: z.object({ es: z.string().min(1), bg: z.string().optional() }).strict(),
    markdown: z.string(),
    references: z.array(contentIdSchema).default([]),
  })
  .strict();
const curriculumCourseSchema = z
  .object({
    id: contentIdSchema,
    kind: z.literal('curriculum-course'),
    level: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']),
    title: z.object({ es: z.string().min(1), bg: z.string().optional() }).strict(),
    modules: z
      .array(
        z
          .object({
            id: contentIdSchema,
            title: z.object({ es: z.string().min(1), bg: z.string().optional() }).strict(),
            lessons: z.array(contentIdSchema).min(1),
          })
          .strict(),
      )
      .min(1),
  })
  .strict();

const exampleFieldsSchema = z.object({ es: z.string().min(1), bg: z.string().optional() }).strict();
const referenceFieldsSchema = z.object({ id: contentIdSchema }).strict();
const audioFieldsSchema = z
  .object({
    src: z
      .string()
      .startsWith('/data/media/')
      .refine((value) => !value.includes('..')),
    transcripts: z
      .object({ es: z.string().optional(), bg: z.string().optional() })
      .strict()
      .default({}),
  })
  .strict();

interface Position {
  line: number;
  column: number;
  offset?: number;
}

interface AstNode {
  type: string;
  name?: string;
  attributes?: Record<string, string | null>;
  children?: AstNode[];
  value?: string;
  url?: string;
  title?: string | null;
  alt?: string | null;
  depth?: number;
  ordered?: boolean | null;
  lang?: string | null;
  position?: { start: Position; end: Position };
}

export class ContentValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ContentValidationError';
  }
}

function location(filePath: string, position?: Position): string {
  return `${filePath}:${position?.line ?? 1}:${position?.column ?? 1}`;
}

function fail(filePath: string, message: string, position?: Position, contentId?: string): never {
  const identifier = contentId ? ` [${contentId}]` : '';
  throw new ContentValidationError(`${location(filePath, position)}${identifier}: ${message}`);
}

function reportYamlError(
  filePath: string,
  message: string,
  position?: Position,
  contentId?: string,
): never {
  fail(filePath, message, position, contentId);
}

function validateYamlScalars(
  document: ReturnType<typeof parseDocument>,
  filePath: string,
  lineCounter: LineCounter,
  basePosition?: Position,
): void {
  const toPosition = (local: { line: number; col: number }): Position =>
    basePosition
      ? {
          line: basePosition.line + local.line - 1,
          column: local.line === 1 ? basePosition.column + local.col - 1 : local.col,
        }
      : { line: local.line, column: local.col };

  visit(document, (_key, node) => {
    if (isAlias(node)) {
      const local = lineCounter.linePos(node.range?.[0] ?? 0);
      reportYamlError(
        filePath,
        'YAML aliases are not supported in authored content',
        toPosition(local),
      );
    }
    if (isScalar(node) && node.type === 'PLAIN' && typeof node.value === 'string') {
      const value = node.value.toLowerCase();
      if (value === 'yes' || value === 'no' || value === 'on' || value === 'off') {
        const local = lineCounter.linePos(node.range?.[0] ?? 0);
        reportYamlError(
          filePath,
          `ambiguous YAML scalar ${JSON.stringify(node.value)} must be quoted or replaced with an explicit boolean`,
          toPosition(local),
        );
      }
    }
  });
}

export function parseYamlContent(source: string, filePath: string): unknown {
  const lineCounter = new LineCounter();
  const document = parseDocument(source, {
    version: '1.2',
    schema: 'core',
    uniqueKeys: true,
    strict: true,
    lineCounter,
  });
  if (document.errors.length > 0) {
    const error = document.errors[0];
    const position = error.linePos?.[0];
    reportYamlError(
      filePath,
      error.message,
      position ? { line: position.line, column: position.col } : undefined,
    );
  }
  validateYamlScalars(document, filePath, lineCounter);
  try {
    return document.toJS({ maxAliasCount: 0 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'unable to convert YAML document';
    const position = lineCounter.linePos(0);
    reportYamlError(filePath, message, { line: position.line, column: position.col });
  }
}

const processor = unified().use(remarkParse).use(remarkDirective).use(remarkGfm);
const supportedDirectives = new Set([
  'bg',
  'example',
  'vocabulary',
  'grammar',
  'note',
  'warning',
  'audio',
]);

function markdownPosition(node: AstNode): Position | undefined {
  return node.position?.start;
}

function safeUrl(url: string, filePath: string, node: AstNode, contentId?: string): string {
  const rootRelative = url.startsWith('/') && !url.startsWith('//') && !url.includes('..');
  const https = url.startsWith('https://');
  if (!rootRelative && !https)
    fail(
      filePath,
      `unsafe or unsupported URL ${JSON.stringify(url)}`,
      markdownPosition(node),
      contentId,
    );
  return url;
}

function compileInline(nodes: AstNode[], filePath: string, contentId: string): InlineNode[] {
  return nodes.flatMap((node): InlineNode[] => {
    switch (node.type) {
      case 'text':
        return [{ type: 'text', value: node.value ?? '' }];
      case 'emphasis':
      case 'strong':
      case 'delete':
        return [
          { type: node.type, children: compileInline(node.children ?? [], filePath, contentId) },
        ];
      case 'inlineCode':
        return [{ type: 'inlineCode', value: node.value ?? '' }];
      case 'link':
        return [
          {
            type: 'link',
            url: safeUrl(node.url ?? '', filePath, node, contentId),
            ...(node.title ? { title: node.title } : {}),
            children: compileInline(node.children ?? [], filePath, contentId),
          },
        ];
      case 'image': {
        const url = node.url ?? '';
        if (!url.startsWith('/data/media/') || url.includes('..')) {
          fail(
            filePath,
            'images must use an approved local /data/media/ path',
            markdownPosition(node),
            contentId,
          );
        }
        return [
          { type: 'image', url, alt: node.alt ?? '', ...(node.title ? { title: node.title } : {}) },
        ];
      }
      case 'html':
        fail(
          filePath,
          'raw HTML is forbidden in authored Markdown',
          markdownPosition(node),
          contentId,
        );
      default:
        fail(
          filePath,
          `unsupported inline Markdown node ${JSON.stringify(node.type)}`,
          markdownPosition(node),
          contentId,
        );
    }
  });
}

function structuredDirective<T>(
  node: AstNode,
  source: string,
  schema: z.ZodType<T>,
  filePath: string,
  contentId: string,
): T {
  const children = node.children ?? [];
  const start = children[0]?.position?.start.offset;
  const end = children.at(-1)?.position?.end.offset;
  const body = start === undefined || end === undefined ? '' : source.slice(start, end);
  const lineCounter = new LineCounter();
  const document = parseDocument(body, {
    version: '1.2',
    schema: 'core',
    uniqueKeys: true,
    strict: true,
    lineCounter,
  });
  if (document.errors.length > 0) {
    const error = document.errors[0];
    const childStart = children[0]?.position?.start;
    const local = error.linePos?.[0];
    const position =
      childStart && local
        ? {
            line: childStart.line + local.line - 1,
            column: local.line === 1 ? childStart.column + local.col - 1 : local.col,
          }
        : markdownPosition(node);
    fail(filePath, error.message, position, contentId);
  }
  validateYamlScalars(document, filePath, lineCounter, children[0]?.position?.start);
  const value = document.toJS({ maxAliasCount: 0 });
  const result = schema.safeParse(value);
  if (!result.success) {
    const issue = result.error.issues[0];
    fail(
      filePath,
      `invalid :::${node.name} fields: ${issue.message}`,
      markdownPosition(node),
      contentId,
    );
  }
  return result.data;
}

function compileDirective(
  node: AstNode,
  source: string,
  filePath: string,
  contentId: string,
): ContentBlock {
  const name = node.name ?? '';
  if (!supportedDirectives.has(name))
    fail(filePath, `unknown directive :::${name}`, markdownPosition(node), contentId);
  if (Object.keys(node.attributes ?? {}).length > 0) {
    fail(filePath, `attributes are not supported on :::${name}`, markdownPosition(node), contentId);
  }

  if (name === 'bg') {
    return {
      type: 'bg',
      language: 'bg',
      content: compileBlocks(node.children ?? [], source, filePath, contentId, true),
    };
  }
  if (name === 'example') {
    return {
      type: 'example',
      ...structuredDirective(node, source, exampleFieldsSchema, filePath, contentId),
    };
  }
  if (name === 'vocabulary' || name === 'grammar') {
    return {
      type: name,
      ...structuredDirective(node, source, referenceFieldsSchema, filePath, contentId),
    };
  }
  if (name === 'audio') {
    const audio = structuredDirective(node, source, audioFieldsSchema, filePath, contentId);
    return { type: 'audio', src: audio.src, transcripts: audio.transcripts };
  }
  return {
    type: name as 'note' | 'warning',
    content: compileBlocks(node.children ?? [], source, filePath, contentId, true),
  };
}

function compileBlocks(
  nodes: AstNode[],
  source: string,
  filePath: string,
  contentId: string,
  insideDirective = false,
): ContentBlock[] {
  return nodes.flatMap((node): ContentBlock[] => {
    switch (node.type) {
      case 'paragraph':
        return [
          { type: 'paragraph', children: compileInline(node.children ?? [], filePath, contentId) },
        ];
      case 'heading':
        return [
          {
            type: 'heading',
            depth: node.depth ?? 1,
            children: compileInline(node.children ?? [], filePath, contentId),
          },
        ];
      case 'code':
        return [
          { type: 'code', ...(node.lang ? { language: node.lang } : {}), value: node.value ?? '' },
        ];
      case 'list':
        return [
          {
            type: 'list',
            ordered: Boolean(node.ordered),
            items: (node.children ?? []).map((item) =>
              compileBlocks(item.children ?? [], source, filePath, contentId, insideDirective),
            ),
          },
        ];
      case 'blockquote':
        return [
          {
            type: 'quote',
            children: compileBlocks(
              node.children ?? [],
              source,
              filePath,
              contentId,
              insideDirective,
            ),
          },
        ];
      case 'containerDirective':
      case 'leafDirective':
      case 'textDirective':
        if (insideDirective)
          fail(
            filePath,
            'custom directive nesting is forbidden',
            markdownPosition(node),
            contentId,
          );
        return [compileDirective(node, source, filePath, contentId)];
      case 'table': {
        const rows = node.children ?? [];
        const headers =
          rows[0]?.children?.map((cell) =>
            compileInline(cell.children ?? [], filePath, contentId),
          ) ?? [];
        const body = rows
          .slice(1)
          .map(
            (row) =>
              row.children?.map((cell) =>
                compileInline(cell.children ?? [], filePath, contentId),
              ) ?? [],
          );
        return [{ type: 'table', headers, rows: body }];
      }
      case 'thematicBreak':
        return [];
      case 'definition':
        return [];
      case 'html':
        fail(
          filePath,
          'raw HTML is forbidden in authored Markdown',
          markdownPosition(node),
          contentId,
        );
      default:
        fail(
          filePath,
          `unsupported Markdown node ${JSON.stringify(node.type)}`,
          markdownPosition(node),
          contentId,
        );
    }
  });
}

export function compileMarkdown(
  markdown: string,
  filePath: string,
  contentId: string,
): ContentBlock[] {
  const tree = processor.parse(markdown) as unknown as AstNode;
  const lines = markdown.split('\n');
  const validateClosures = (node: AstNode): void => {
    if (node.type === 'containerDirective') {
      const closingLine = lines[(node.position?.end.line ?? 1) - 1]?.trim();
      if (closingLine !== ':::') {
        fail(
          filePath,
          `unclosed :::${node.name ?? 'directive'} block`,
          markdownPosition(node),
          contentId,
        );
      }
    }
    for (const child of node.children ?? []) validateClosures(child);
  };
  validateClosures(tree);
  const blocks = compileBlocks(tree.children ?? [], markdown, filePath, contentId);
  const validation = z.array(z.unknown()).safeParse(blocks);
  if (!validation.success)
    fail(filePath, 'compiled Markdown did not produce JSON-safe blocks', undefined, contentId);
  return blocks;
}

export function compileEntry(
  value: unknown,
  filePath: string,
): z.infer<typeof compiledContentEntrySchema> & { references: string[] } {
  const source = sourceEntrySchema.safeParse(value);
  if (!source.success) {
    const issue = source.error.issues[0];
    const id =
      typeof value === 'object' && value !== null && 'id' in value ? String(value.id) : undefined;
    fail(filePath, `${issue.path.join('.') || 'document'}: ${issue.message}`, undefined, id);
  }
  const { markdown, references, ...entry } = source.data;
  const compiled = compiledContentEntrySchema.safeParse({
    ...entry,
    blocks: compileMarkdown(markdown, filePath, entry.id),
  });
  if (!compiled.success) fail(filePath, compiled.error.issues[0].message, undefined, entry.id);
  return { ...compiled.data, references };
}

async function yamlFiles(root: string): Promise<string[]> {
  const files: string[] = [];
  async function walk(directory: string): Promise<void> {
    for (const entry of (await readdir(directory, { withFileTypes: true })).sort((a, b) =>
      a.name.localeCompare(b.name, 'en'),
    )) {
      const absolute = path.join(directory, entry.name);
      if (entry.isDirectory()) await walk(absolute);
      else if (entry.isFile() && (entry.name.endsWith('.yaml') || entry.name.endsWith('.yml')))
        files.push(absolute);
    }
  }
  await walk(root);
  return files;
}

export async function compileContentTree(
  sourceRoot: string,
  publicRoot: string,
  writeOutput = true,
): Promise<void> {
  let files: string[];
  try {
    files = await yamlFiles(sourceRoot);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') files = [];
    else throw error;
  }

  const entries: Array<z.infer<typeof compiledContentEntrySchema> & { references: string[] }> = [];
  const auxiliary: Array<{ value: Record<string, unknown>; file: string }> = [];
  const ids = new Map<string, string>();
  for (const file of files) {
    const relativePath = path.relative(process.cwd(), file).split(path.sep).join('/');
    const source = await readFile(file, 'utf8');
    const parsed = parseYamlContent(source, relativePath);
    const kind =
      typeof parsed === 'object' && parsed !== null && 'kind' in parsed ? parsed.kind : undefined;
    const specialized = {
      vocabulary: vocabularyEntrySchema,
      grammar: grammarEntrySchema,
      exercise: exerciseEntrySchema,
      test: testEntrySchema,
      media: mediaEntrySchema,
      h5p: h5pEntrySchema,
      'curriculum-course': curriculumCourseSchema,
    } as const;
    if (typeof kind === 'string' && kind in specialized) {
      const schema = specialized[kind as keyof typeof specialized];
      const result = schema.safeParse(parsed);
      if (!result.success)
        fail(
          relativePath,
          result.error.issues[0].message,
          undefined,
          typeof (parsed as { id?: unknown }).id === 'string'
            ? (parsed as { id: string }).id
            : undefined,
        );
      auxiliary.push({ value: result.data as Record<string, unknown>, file: relativePath });
      continue;
    }
    const entry = compileEntry(parsed, relativePath);
    const priorFile = ids.get(entry.id);
    if (priorFile)
      fail(
        relativePath,
        `duplicate content ID ${entry.id}; first declared in ${priorFile}`,
        undefined,
        entry.id,
      );
    ids.set(entry.id, relativePath);
    entries.push(entry);
  }

  const allIds = new Set([
    ...entries.map((entry) => entry.id),
    ...auxiliary.map(({ value }) => value['id'] as string),
  ]);
  const collectBlockReferences = (blocks: ContentBlock[]): string[] =>
    blocks.flatMap((block) => {
      if (block.type === 'vocabulary' || block.type === 'grammar') return [block.id];
      if (
        block.type === 'bg' ||
        block.type === 'note' ||
        block.type === 'warning' ||
        block.type === 'quote'
      )
        return collectBlockReferences(
          block.type === 'bg'
            ? block.content
            : block.type === 'quote'
              ? block.children
              : block.content,
        );
      if (block.type === 'list') return block.items.flatMap(collectBlockReferences);
      return [];
    });
  for (const entry of entries) {
    const sourceFile = ids.get(entry.id) ?? 'content';
    const referenced = [...entry.references, ...collectBlockReferences(entry.blocks)];
    for (const reference of referenced)
      if (!allIds.has(reference))
        fail(sourceFile, `reference ${reference} does not resolve`, undefined, entry.id);
  }
  const auxIds = new Set<string>();
  for (const { value, file } of auxiliary) {
    const id = value['id'] as string;
    if (ids.has(id) || auxIds.has(id)) fail(file, `duplicate content ID ${id}`, undefined, id);
    auxIds.add(id);
    const refs = [
      ...(Array.isArray(value['references']) ? value['references'] : []),
      ...(Array.isArray(value['related']) ? value['related'] : []),
      ...(Array.isArray(value['exerciseIds']) ? value['exerciseIds'] : []),
      ...(Array.isArray(value['lessonIds']) ? value['lessonIds'] : []),
      ...(Array.isArray(value['modules'])
        ? value['modules'].flatMap((module) => (module as { lessons?: unknown[] }).lessons ?? [])
        : []),
      ...(typeof value['audioRef'] === 'string' ? [value['audioRef']] : []),
    ];
    for (const reference of refs)
      if (typeof reference === 'string' && !allIds.has(reference))
        fail(file, `reference ${reference} does not resolve`, undefined, id);
  }

  if (!writeOutput) return;

  const generatedContentRoot = path.join(path.dirname(sourceRoot), 'src/app/generated/content');
  await mkdir(generatedContentRoot, { recursive: true });
  const writeContentModule = async (name: string, value: unknown): Promise<void> => {
    const source = `// Generated from validated content. Do not edit.\nexport const content = ${JSON.stringify(value, null, 2)} as const;\n`;
    await writeFile(
      path.join(generatedContentRoot, `${name}.ts`),
      await formatPrettier(source, { parser: 'typescript' }),
      'utf8',
    );
  };
  await writeContentModule(
    'lessons',
    entries.filter((entry) => entry.kind === 'lesson'),
  );
  for (const [moduleName, kind] of [
    ['courses', 'curriculum-course'],
    ['vocabulary', 'vocabulary'],
    ['grammar', 'grammar'],
    ['exercises', 'exercise'],
    ['tests', 'test'],
  ] as const) {
    await writeContentModule(
      moduleName,
      auxiliary.filter(({ value }) => value['kind'] === kind).map(({ value }) => value),
    );
  }
  const vocabulary = auxiliary
    .filter(({ value }) => value['kind'] === 'vocabulary')
    .map(({ value }) => ({
      id: value['id'],
      text: [
        value['term'],
        value['translation'],
        ...(Array.isArray(value['examples'])
          ? value['examples'].flatMap((example) =>
              typeof example === 'object' && example !== null && 'es' in example
                ? [(example as { es: string })['es']]
                : [],
            )
          : []),
      ].join(' '),
    }));
  await writeContentModule('dictionary-search', vocabulary);

  const courses = auxiliary
    .filter(({ value }) => value['kind'] === 'curriculum-course')
    .map(({ value }) => `/courses/${String(value['level']).toLowerCase()}`);
  const publicEntries = [
    ...entries.filter((entry) => entry.kind === 'lesson').map((entry) => `/lessons/${entry.id}`),
    ...auxiliary
      .filter(({ value }) => value['kind'] === 'vocabulary')
      .map(({ value }) => `/dictionary/${String(value['id'])}`),
  ];
  const prerenderRoutes = [...new Set([...courses, ...publicEntries])].sort((a, b) =>
    a.localeCompare(b, 'en'),
  );
  const projectRoot = path.dirname(sourceRoot);
  await mkdir(path.join(projectRoot, 'src/app/generated'), { recursive: true });
  const siteOrigin = process.env['PUBLIC_SITE_ORIGIN'] ?? 'https://hola-espanol.pages.dev';
  await mkdir(publicRoot, { recursive: true });
  const routeSource = `// Generated from the published content manifest. Do not edit.\nexport const publishedPublicRoutes = ${JSON.stringify(prerenderRoutes, null, 2)} as const;\nexport const publicSiteOrigin = ${JSON.stringify(siteOrigin)};\n`;
  await writeFile(
    path.join(projectRoot, 'src/app/generated/public-routes.ts'),
    await formatPrettier(routeSource, { parser: 'typescript' }),
    'utf8',
  );
  const redirects = [
    '# Client-only route families: exact base paths and nested paths are intentional.',
    ...['dashboard', 'progress', 'settings', 'flashcards', 'exercises', 'tests'].flatMap(
      (route) => [`/${route} /index.csr.html 200`, `/${route}/* /index.csr.html 200`],
    ),
    '# Legacy grammar topic URLs resolve only when a lesson references that topic.',
    '/grammar /courses 301',
    ...auxiliary
      .filter(({ value }) => value['kind'] === 'grammar')
      .flatMap(({ value }) => {
        const topicId = String(value['id']);
        const lesson = entries.find(
          (entry) =>
            entry.kind === 'lesson' && collectBlockReferences(entry.blocks).includes(topicId),
        );
        return lesson ? [`/grammar/${topicId} /lessons/${lesson.id} 301`] : [];
      }),
  ];
  await writeFile(path.join(publicRoot, '_redirects'), `${redirects.join('\n')}\n`, 'utf8');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', '/courses', '/dictionary', ...prerenderRoutes].map((route) => `  <url><loc>${siteOrigin}${route}</loc></url>`).join('\n')}\n</urlset>\n`;
  await writeFile(path.join(publicRoot, 'sitemap.xml'), sitemap, 'utf8');
  const generatedDataRoot = path.join(publicRoot, 'data');
  await mkdir(path.join(generatedDataRoot, 'media'), { recursive: true });
  for (const generatedPath of [
    'manifest.json',
    'artifacts.json',
    'prerender-routes.json',
    'partitions',
    'entities',
    'curriculum',
    'h5p',
  ]) {
    await rm(path.join(generatedDataRoot, generatedPath), { recursive: true, force: true });
  }
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
if (invokedPath && fileURLToPath(import.meta.url) === invokedPath) {
  const projectRoot = process.cwd();
  const writeOutput = !process.argv.includes('--check');
  compileContentTree(
    path.join(projectRoot, 'content'),
    path.join(projectRoot, 'public'),
    writeOutput,
  ).catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}

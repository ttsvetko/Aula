import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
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
const curriculumCourseSchema = z.object({
  id: contentIdSchema, kind: z.literal('curriculum-course'), level: z.enum(['A1','A2','B1','B2','C1','C2']),
  title: z.object({ es: z.string().min(1), bg: z.string().optional() }).strict(),
  modules: z.array(z.object({ id: contentIdSchema, title: z.object({ es: z.string().min(1), bg: z.string().optional() }).strict(), lessons: z.array(contentIdSchema).min(1) }).strict()).min(1),
}).strict();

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

function stableJson(value: unknown): string {
  return `${JSON.stringify(value, null, 2)}\n`;
}

function hash(value: string): string {
  return createHash('sha256').update(value, 'utf8').digest('hex');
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
    const kind = typeof parsed === 'object' && parsed !== null && 'kind' in parsed ? parsed.kind : undefined;
    const specialized = ({ vocabulary: vocabularyEntrySchema, grammar: grammarEntrySchema, exercise: exerciseEntrySchema, test: testEntrySchema, media: mediaEntrySchema, h5p: h5pEntrySchema, 'curriculum-course': curriculumCourseSchema } as const);
    if (typeof kind === 'string' && kind in specialized) {
      const schema = specialized[kind as keyof typeof specialized];
      const result = schema.safeParse(parsed);
      if (!result.success) fail(relativePath, result.error.issues[0].message, undefined, typeof (parsed as {id?: unknown}).id === 'string' ? (parsed as {id:string}).id : undefined);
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

  const allIds = new Set([...entries.map((entry) => entry.id), ...auxiliary.map(({value}) => value.id as string)]);
  const collectBlockReferences = (blocks: ContentBlock[]): string[] => blocks.flatMap((block) => {
    if (block.type === 'vocabulary' || block.type === 'grammar') return [block.id];
    if (block.type === 'bg' || block.type === 'note' || block.type === 'warning' || block.type === 'quote') return collectBlockReferences(block.type === 'bg' ? block.content : block.type === 'quote' ? block.children : block.content);
    if (block.type === 'list') return block.items.flatMap(collectBlockReferences);
    return [];
  });
  for (const entry of entries) {
    const sourceFile = ids.get(entry.id) ?? 'content';
    const referenced = [...entry.references, ...collectBlockReferences(entry.blocks)];
    for (const reference of referenced) if (!allIds.has(reference)) fail(sourceFile, `reference ${reference} does not resolve`, undefined, entry.id);
  }
  const auxIds = new Set<string>();
  for (const { value, file } of auxiliary) {
    const id = value.id as string;
    if (ids.has(id) || auxIds.has(id)) fail(file, `duplicate content ID ${id}`, undefined, id);
    auxIds.add(id);
    const refs = [
      ...(Array.isArray(value.references) ? value.references : []),
      ...(Array.isArray(value.related) ? value.related : []),
      ...(Array.isArray(value.exerciseIds) ? value.exerciseIds : []),
      ...(Array.isArray(value.modules) ? value.modules.flatMap((module) => (module as {lessons?: unknown[]}).lessons ?? []) : []),
      ...(typeof value.audioRef === 'string' ? [value.audioRef] : []),
    ];
    for (const reference of refs) if (typeof reference === 'string' && !allIds.has(reference)) fail(file, `reference ${reference} does not resolve`, undefined, id);
  }

  const groups = new Map<string, typeof entries>();
  for (const entry of entries) {
    const partitionId = `${entry.kind}${entry.level ? `-${entry.level.toLowerCase()}` : ''}`;
    const group = groups.get(partitionId) ?? [];
    group.push(entry);
    groups.set(partitionId, group);
  }

  const partitions = [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b, 'en'))
    .map(([id, group]) => {
      const partitionEntries = group
        .map(({ references: _references, ...entry }) => entry)
        .sort((a, b) => a.id.localeCompare(b.id, 'en'));
      const contentVersion = hash(stableJson(partitionEntries));
      return {
        id,
        path: `/data/partitions/${id}.json`,
        contentVersion,
        json: stableJson({ schemaVersion: 1, contentVersion, id, entries: partitionEntries }),
      };
    });
  const manifestVersion = hash(
    stableJson(partitions.map(({ json: _json, ...partition }) => partition)),
  );
  const manifest = {
    schemaVersion: 1,
    contentVersion: manifestVersion,
    partitions: partitions.map(({ json: _json, ...partition }) => partition),
  };

  if (!writeOutput) return;

  const dataRoot = path.join(publicRoot, 'data');
  const partitionRoot = path.join(dataRoot, 'partitions');
  await mkdir(partitionRoot, { recursive: true });
  for (const boundary of ['entities', 'h5p', 'curriculum', 'media']) await mkdir(path.join(dataRoot, boundary), { recursive: true });
  for (const entry of await readdir(partitionRoot))
    await rm(path.join(partitionRoot, entry), { recursive: true, force: true });
  await writeFile(path.join(dataRoot, 'manifest.json'), stableJson(manifest), 'utf8');
  for (const partition of partitions) {
    await writeFile(path.join(partitionRoot, `${partition.id}.json`), partition.json, 'utf8');
  }
  const auxiliaryByKind = new Map<string, Record<string, unknown>[]>();
  for (const { value } of auxiliary) {
    const group = auxiliaryByKind.get(value.kind as string) ?? [];
    group.push(value); auxiliaryByKind.set(value.kind as string, group);
  }
  for (const [kind, values] of auxiliaryByKind) {
    values.sort((a, b) => String(a.id).localeCompare(String(b.id), 'en'));
    const folder = kind === 'media' ? 'media' : kind === 'h5p' ? 'h5p' : kind === 'curriculum-course' ? 'curriculum' : 'entities';
    await mkdir(path.join(dataRoot, folder), { recursive: true });
    await writeFile(path.join(dataRoot, folder, `${kind}.json`), stableJson({ schemaVersion: 1, entries: values }), 'utf8');
  }
  for (const folder of ['entities', 'h5p', 'curriculum']) {
    const target = path.join(dataRoot, folder);
    const expected = new Set([...auxiliaryByKind.keys()].filter((kind) => (kind === 'h5p' ? 'h5p' : kind === 'curriculum-course' ? 'curriculum' : !['media'].includes(kind) ? 'entities' : '') === folder).map((kind) => `${kind}.json`));
    for (const item of await readdir(target)) if (!expected.has(item)) await rm(path.join(target, item), { recursive: true, force: true });
  }
  if (!auxiliaryByKind.has('media')) await rm(path.join(dataRoot, 'media', 'media.json'), { force: true });
  for (const boundary of ['media', 'h5p', 'curriculum']) await mkdir(path.join(dataRoot, boundary), { recursive: true });
  const courses = auxiliary.filter(({ value }) => value.kind === 'curriculum-course').map(({ value }) => `/courses/${String(value.level).toLowerCase()}`);
  const publicEntries = [
    ...entries.filter((entry) => entry.kind === 'lesson').map((entry) => `/lessons/${entry.id}`),
    ...auxiliary.filter(({ value }) => value.kind === 'vocabulary').map(({ value }) => `/dictionary/${String(value.id)}`),
    ...auxiliary.filter(({ value }) => value.kind === 'grammar').map(({ value }) => `/grammar/${String(value.id)}`),
  ];
  const prerenderRoutes = [...new Set([...courses, ...publicEntries])].sort((a, b) => a.localeCompare(b, 'en'));
  await writeFile(path.join(dataRoot, 'prerender-routes.json'), stableJson(prerenderRoutes), 'utf8');
  const projectRoot = path.dirname(sourceRoot);
  await mkdir(path.join(projectRoot, 'src/app/generated'), { recursive: true });
  const siteOrigin = process.env['PUBLIC_SITE_ORIGIN'] ?? 'https://hola-espanol.pages.dev';
  await writeFile(path.join(projectRoot, 'src/app/generated/public-routes.ts'), `// Generated from the published content manifest. Do not edit.\nexport const publishedPublicRoutes = ${JSON.stringify(prerenderRoutes)} as const;\nexport const publicSiteOrigin = ${JSON.stringify(siteOrigin)};\n`, 'utf8');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', '/courses', '/dictionary', '/grammar', ...prerenderRoutes].map(route => `  <url><loc>${siteOrigin}${route}</loc></url>`).join('\n')}\n</urlset>\n`;
  await writeFile(path.join(publicRoot, 'sitemap.xml'), sitemap, 'utf8');
  const artifactPaths = [
    ...partitions.map(({ path: artifactPath }) => artifactPath),
    ...[...auxiliaryByKind.keys()].map((kind) => `/data/${kind === 'media' ? 'media' : kind === 'h5p' ? 'h5p' : kind === 'curriculum-course' ? 'curriculum' : 'entities'}/${kind}.json`),
    '/data/prerender-routes.json',
  ].sort((a, b) => a.localeCompare(b, 'en'));
  const artifactDigests = await Promise.all(artifactPaths.map(async (artifactPath) => [artifactPath, hash(await readFile(path.join(publicRoot, artifactPath.slice(1)), 'utf8'))]));
  const artifactManifest = {
    schemaVersion: 1,
    contentVersion: hash(stableJson(artifactDigests)),
    artifacts: artifactPaths.map((artifactPath) => ({ path: artifactPath })),
  };
  await writeFile(path.join(dataRoot, 'artifacts.json'), stableJson(artifactManifest), 'utf8');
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

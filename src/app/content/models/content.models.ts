import { z } from 'zod';

export const CONTENT_ID_PATTERN = /^[a-z0-9-]+$/;
export const contentIdSchema = z.string().regex(CONTENT_ID_PATTERN);

export const cefrLevelSchema = z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
export type CefrLevel = z.infer<typeof cefrLevelSchema>;

export const interfaceLanguageSchema = z.enum(['bg', 'es']);
export const contentModeSchema = z.enum(['es-only', 'es-bg']);

const inlineNodeSchema: z.ZodType<InlineNode> = z.lazy(() =>
  z.discriminatedUnion('type', [
    z.object({ type: z.literal('text'), value: z.string() }).strict(),
    z
      .object({
        type: z.enum(['emphasis', 'strong', 'delete']),
        children: z.array(inlineNodeSchema),
      })
      .strict(),
    z.object({ type: z.literal('inlineCode'), value: z.string() }).strict(),
    z
      .object({
        type: z.literal('link'),
        url: z.string(),
        title: z.string().optional(),
        children: z.array(inlineNodeSchema),
      })
      .strict(),
    z
      .object({
        type: z.literal('image'),
        url: z.string(),
        alt: z.string(),
        title: z.string().optional(),
      })
      .strict(),
  ]),
);

const contentBlockSchema: z.ZodType<ContentBlock> = z.lazy(() =>
  z.discriminatedUnion('type', [
    z.object({ type: z.literal('paragraph'), children: z.array(inlineNodeSchema) }).strict(),
    z
      .object({
        type: z.literal('heading'),
        depth: z.number().int().min(1).max(6),
        children: z.array(inlineNodeSchema),
      })
      .strict(),
    z
      .object({ type: z.literal('code'), language: z.string().optional(), value: z.string() })
      .strict(),
    z
      .object({
        type: z.literal('list'),
        ordered: z.boolean(),
        items: z.array(z.array(contentBlockSchema)),
      })
      .strict(),
    z.object({ type: z.literal('quote'), children: z.array(contentBlockSchema) }).strict(),
    z
      .object({
        type: z.literal('bg'),
        language: z.literal('bg'),
        content: z.array(contentBlockSchema),
      })
      .strict(),
    z
      .object({ type: z.literal('example'), es: z.string().min(1), bg: z.string().optional() })
      .strict(),
    z.object({ type: z.enum(['vocabulary', 'grammar']), id: contentIdSchema }).strict(),
    z.object({ type: z.enum(['note', 'warning']), content: z.array(contentBlockSchema) }).strict(),
    z
      .object({
        type: z.literal('audio'),
        src: z.string().startsWith('/data/media/'),
        transcripts: z.object({ es: z.string().optional(), bg: z.string().optional() }).strict(),
      })
      .strict(),
    z
      .object({
        type: z.literal('table'),
        headers: z.array(z.array(inlineNodeSchema)),
        rows: z.array(z.array(z.array(inlineNodeSchema))),
      })
      .strict(),
  ]),
);

export const compiledContentEntrySchema = z
  .object({
    id: contentIdSchema,
    kind: z.enum(['lesson', 'dictionary', 'grammar', 'exercise', 'test']),
    level: cefrLevelSchema.optional(),
    title: z.object({ es: z.string().min(1), bg: z.string().optional() }).strict(),
    blocks: z.array(contentBlockSchema),
  })
  .strict();

export const compiledContentEntriesSchema = z.array(compiledContentEntrySchema);

export const contentManifestSchema = z
  .object({
    schemaVersion: z.literal(1),
    contentVersion: z.string().min(1),
    partitions: z.array(
      z
        .object({
          id: contentIdSchema,
          path: z.string().startsWith('/data/'),
          contentVersion: z.string().min(1),
        })
        .strict(),
    ),
  })
  .strict();

export const contentPartitionSchema = z
  .object({
    schemaVersion: z.literal(1),
    contentVersion: z.string().min(1),
    id: contentIdSchema,
    entries: compiledContentEntriesSchema,
  })
  .strict();

export type ContentManifest = z.infer<typeof contentManifestSchema>;
export type ContentPartition = z.infer<typeof contentPartitionSchema>;

export type InlineNode =
  | { type: 'text'; value: string }
  | { type: 'emphasis' | 'strong' | 'delete'; children: InlineNode[] }
  | { type: 'inlineCode'; value: string }
  | { type: 'link'; url: string; title?: string; children: InlineNode[] }
  | { type: 'image'; url: string; alt: string; title?: string };

export type ContentBlock =
  | { type: 'paragraph'; children: InlineNode[] }
  | { type: 'heading'; depth: number; children: InlineNode[] }
  | { type: 'code'; language?: string; value: string }
  | { type: 'list'; ordered: boolean; items: ContentBlock[][] }
  | { type: 'quote'; children: ContentBlock[] }
  | { type: 'bg'; language: 'bg'; content: ContentBlock[] }
  | { type: 'example'; es: string; bg?: string }
  | { type: 'vocabulary' | 'grammar'; id: string }
  | { type: 'note' | 'warning'; content: ContentBlock[] }
  | { type: 'audio'; src: string; transcripts: Partial<Record<'es' | 'bg', string>> }
  | { type: 'table'; headers: InlineNode[][]; rows: InlineNode[][][] };

export interface LocalizedText {
  es: string;
  bg?: string;
}

export interface LanguageCaption {
  language: 'es' | 'bg';
  text: string;
}

export interface ContentEntry {
  id: string;
  level: CefrLevel;
  title: LocalizedText;
  blocks: ContentBlock[];
  captions?: LanguageCaption[];
}

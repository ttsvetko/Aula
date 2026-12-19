import { z } from 'zod';

export const CONTENT_ID_PATTERN = /^[a-z0-9-]+$/;
export const contentIdSchema = z.string().regex(CONTENT_ID_PATTERN);

export const cefrLevelSchema = z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
export type CefrLevel = z.infer<typeof cefrLevelSchema>;

export const interfaceLanguageSchema = z.enum(['bg', 'es']);
export const contentModeSchema = z.enum(['es-only', 'es-bg']);
export const grammarCategorySchema = z.enum([
  'nouns',
  'articles',
  'gender-number',
  'adjectives',
  'pronouns',
  'verbs',
  'verb-tenses',
  'prepositions',
  'adverbs',
  'sentence-structure',
  'questions',
  'negation',
  'conjunctions',
]);
export const vocabularyEntrySchema = z
  .object({
    id: contentIdSchema,
    kind: z.literal('vocabulary'),
    level: cefrLevelSchema,
    term: z.string().min(1),
    translation: z.string().min(1),
    partOfSpeech: z.string().min(1),
    gender: z.enum(['masculine', 'feminine']).optional(),
    plural: z.string().optional(),
    pronunciation: z.string().optional(),
    audioRef: contentIdSchema.optional(),
    irregularForms: z.record(z.string(), z.string()).default({}),
    examples: z
      .array(z.object({ es: z.string().min(1), bg: z.string().optional() }).strict())
      .default([]),
    categories: z.array(contentIdSchema).default([]),
    related: z.array(contentIdSchema).default([]),
  })
  .strict();
export const grammarEntrySchema = z
  .object({
    id: contentIdSchema,
    kind: z.literal('grammar'),
    level: cefrLevelSchema,
    title: z.object({ es: z.string().min(1), bg: z.string().min(1) }).strict(),
    categories: z.array(grammarCategorySchema).min(1),
    explanation: z.object({ es: z.string().min(1), bg: z.string().min(1).optional() }).strict(),
    rules: z.array(z.string().min(1)).default([]),
    examples: z
      .array(z.object({ es: z.string().min(1), bg: z.string().optional() }).strict())
      .default([]),
    exceptions: z.array(z.string()).default([]),
    commonMistakes: z.array(z.string()).default([]),
    references: z.array(contentIdSchema).default([]),
  })
  .strict();
export const exerciseEntrySchema = z
  .object({
    id: contentIdSchema,
    kind: z.literal('exercise'),
    level: cefrLevelSchema,
    exerciseType: z.enum([
      'single-choice',
      'multiple-choice',
      'true-false',
      'fill-blank',
      'matching',
      'ordering',
      'translation',
      'text-input',
      'error-correction',
      'reading',
      'listening',
    ]),
    instructions: z.object({ es: z.string().min(1), bg: z.string().optional() }).strict(),
    prompt: z.string().min(1),
    answer: z.unknown(),
    explanation: z.string().min(1),
    hints: z.array(z.string()).default([]),
    references: z.array(contentIdSchema).default([]),
  })
  .strict();
export const testEntrySchema = z
  .object({
    id: contentIdSchema,
    kind: z.literal('test'),
    level: cefrLevelSchema,
    title: z.object({ es: z.string().min(1), bg: z.string().optional() }).strict(),
    exerciseIds: z.array(contentIdSchema).min(1),
    passPercent: z.number().int().min(0).max(100),
  })
  .strict();
export const mediaEntrySchema = z
  .object({
    id: contentIdSchema,
    kind: z.literal('media'),
    path: z.string().startsWith('/data/media/'),
    mediaType: z.enum(['audio', 'image', 'video']),
    attribution: z.string().min(1),
  })
  .strict();
export const h5pEntrySchema = z
  .object({
    id: contentIdSchema,
    kind: z.literal('h5p'),
    title: z.string().min(1),
    deploymentUrl: z.string().url().nullable(),
    contentType: z.string().min(1),
    references: z.array(contentIdSchema).default([]),
  })
  .strict();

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

export const courseCatalogSchema = z
  .object({
    schemaVersion: z.literal(1),
    entries: z.array(
      z
        .object({
          id: contentIdSchema,
          kind: z.literal('curriculum-course'),
          level: cefrLevelSchema,
          title: z.object({ es: z.string(), bg: z.string().optional() }).strict(),
          modules: z.array(
            z
              .object({
                id: contentIdSchema,
                title: z.object({ es: z.string(), bg: z.string().optional() }).strict(),
                lessons: z.array(contentIdSchema),
              })
              .strict(),
          ),
        })
        .strict(),
    ),
  })
  .strict();
export const vocabularyCatalogSchema = z
  .object({ schemaVersion: z.literal(1), entries: z.array(vocabularyEntrySchema) })
  .strict();
export const grammarCatalogSchema = z
  .object({ schemaVersion: z.literal(1), entries: z.array(grammarEntrySchema) })
  .strict();
export const exerciseCatalogSchema = z
  .object({ schemaVersion: z.literal(1), entries: z.array(exerciseEntrySchema) })
  .strict();
export type CourseCatalog = z.infer<typeof courseCatalogSchema>;
export type VocabularyCatalog = z.infer<typeof vocabularyCatalogSchema>;
export type GrammarCatalog = z.infer<typeof grammarCatalogSchema>;
export type ExerciseCatalog = z.infer<typeof exerciseCatalogSchema>;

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

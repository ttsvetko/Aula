import { Injectable, PendingTasks, inject } from '@angular/core';
import { Observable, catchError, defer, map, throwError } from 'rxjs';
import {
  ContentEntry,
  CourseCatalog,
  ExerciseCatalog,
  GrammarCatalog,
  VocabularyCatalog,
  TestCatalog,
  compiledContentEntriesSchema,
  courseCatalogSchema,
  exerciseCatalogSchema,
  grammarCatalogSchema,
  testCatalogSchema,
  vocabularyCatalogSchema,
} from '../models/content.models';

export type ContentLoadErrorCode = 'invalid-content';

export class ContentLoadError extends Error {
  constructor(
    readonly code: ContentLoadErrorCode,
    message: string,
  ) {
    super(message);
    this.name = 'ContentLoadError';
  }
}

@Injectable({ providedIn: 'root' })
export class ContentLoader {
  private readonly pendingTasks = inject(PendingTasks);
  loadCourses(): Observable<CourseCatalog> {
    return this.loadModule(() => import('../../generated/content/courses'), courseCatalogSchema);
  }

  loadVocabulary(): Observable<VocabularyCatalog> {
    return this.loadModule(
      () => import('../../generated/content/vocabulary'),
      vocabularyCatalogSchema,
    );
  }

  loadGrammar(): Observable<GrammarCatalog> {
    return this.loadModule(() => import('../../generated/content/grammar'), grammarCatalogSchema);
  }

  loadExercises(): Observable<ExerciseCatalog> {
    return this.loadModule(
      () => import('../../generated/content/exercises'),
      exerciseCatalogSchema,
    );
  }

  loadTests(): Observable<TestCatalog> {
    return this.loadModule(() => import('../../generated/content/tests'), testCatalogSchema);
  }

  loadLessonEntries(): Observable<ContentEntry[]> {
    return this.loadModule(
      () => import('../../generated/content/lessons'),
      compiledContentEntriesSchema,
      false,
    ).pipe(
      map((entries) =>
        entries
          .filter((entry) => entry.kind === 'lesson' && entry.level !== undefined)
          .map((entry) => ({ ...entry, level: entry.level! }) as ContentEntry),
      ),
    );
  }

  loadDictionarySearchIndex(): Observable<{ id: string; text: string }[]> {
    return defer(() =>
      this.trackPending(() => import('../../generated/content/dictionary-search')),
    ).pipe(
      map((module) => module.content as unknown as { id: string; text: string }[]),
      catchError((error: unknown) =>
        throwError(() => this.toLoadError(error, 'dictionary search index')),
      ),
    );
  }

  private loadModule<T>(
    load: () => Promise<{ content: unknown }>,
    schema: {
      safeParse(
        value: unknown,
      ): { success: true; data: T } | { success: false; error: { message: string } };
    },
    wrapEntries = true,
  ): Observable<T> {
    return defer(() => this.trackPending(load)).pipe(
      map((module) => {
        const parsed = schema.safeParse(
          wrapEntries ? { schemaVersion: 1, entries: module.content } : module.content,
        );
        if (!parsed.success) throw new ContentLoadError('invalid-content', parsed.error.message);
        return parsed.data;
      }),
      catchError((error: unknown) =>
        throwError(() => this.toLoadError(error, 'published learning content')),
      ),
    );
  }

  private trackPending<T>(load: () => Promise<T>): Promise<T> {
    const cleanup = this.pendingTasks.add();
    return load().finally(cleanup);
  }

  private toLoadError(error: unknown, label: string): ContentLoadError {
    if (error instanceof ContentLoadError) return error;
    return new ContentLoadError(
      'invalid-content',
      `Unable to load ${label}: ${error instanceof Error ? error.message : 'unknown error'}`,
    );
  }
}

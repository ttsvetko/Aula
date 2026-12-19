import { HttpClient, HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, forkJoin, map, shareReplay, switchMap, throwError } from 'rxjs';
import {
  ContentManifest,
  ContentPartition,
  ContentEntry,
  CourseCatalog, ExerciseCatalog, GrammarCatalog, VocabularyCatalog,
  courseCatalogSchema, exerciseCatalogSchema, grammarCatalogSchema, vocabularyCatalogSchema,
  contentIdSchema,
  contentManifestSchema,
  contentPartitionSchema,
} from '../models/content.models';

export type ContentLoadErrorCode =
  | 'http'
  | 'content-type'
  | 'invalid-json'
  | 'invalid-schema'
  | 'missing-partition'
  | 'stale-content'
  | 'invalid-id';

export class ContentLoadError extends Error {
  constructor(
    readonly code: ContentLoadErrorCode,
    message: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = 'ContentLoadError';
  }
}

@Injectable({ providedIn: 'root' })
export class ContentLoader {
  private readonly http = inject(HttpClient);
  private manifestRequest?: Observable<ContentManifest>;
  private readonly partitionRequests = new Map<string, Observable<ContentPartition>>();
  private readonly catalogRequests = new Map<string, Observable<CourseCatalog | ExerciseCatalog | VocabularyCatalog | GrammarCatalog>>();

  loadCourses(): Observable<CourseCatalog> { return this.loadCatalog('/data/curriculum/curriculum-course.json', courseCatalogSchema) as Observable<CourseCatalog>; }
  loadVocabulary(): Observable<VocabularyCatalog> { return this.loadCatalog('/data/entities/vocabulary.json', vocabularyCatalogSchema) as Observable<VocabularyCatalog>; }
  loadGrammar(): Observable<GrammarCatalog> { return this.loadCatalog('/data/entities/grammar.json', grammarCatalogSchema) as Observable<GrammarCatalog>; }
  loadExercises(): Observable<ExerciseCatalog> { return this.loadCatalog('/data/entities/exercise.json', exerciseCatalogSchema) as Observable<ExerciseCatalog>; }

  loadLessonEntries(): Observable<ContentEntry[]> {
    return this.loadManifest().pipe(switchMap(manifest => {
      const lessonPartitions = manifest.partitions.filter(partition => partition.id.startsWith('lesson-'));
      if (lessonPartitions.length === 0) return forkJoin([]).pipe(map(() => [] as ContentEntry[]));
      return forkJoin(lessonPartitions.map(partition => this.loadPartition(partition.id))).pipe(
        map(partitions => partitions.flatMap(partition => partition.entries.filter(entry => entry.kind === 'lesson') as ContentEntry[])),
      );
    }));
  }

  private loadCatalog<T>(path: string, schema: { safeParse(value: unknown): { success: true; data: T } | { success: false; error: { message: string } } }): Observable<T> {
    let request = this.catalogRequests.get(path) as Observable<T> | undefined;
    if (!request) {
      request = this.http.get(path, { observe: 'response', responseType: 'text' }).pipe(
        map(response => this.decode(response, schema, path)),
        catchError((error: unknown) => { this.catalogRequests.delete(path); return throwError(() => this.toLoadError(error)); }),
        shareReplay({ bufferSize: 1, refCount: false }),
      );
      this.catalogRequests.set(path, request as Observable<CourseCatalog | ExerciseCatalog | VocabularyCatalog | GrammarCatalog>);
    }
    return request;
  }

  loadManifest(): Observable<ContentManifest> {
    if (!this.manifestRequest) {
      this.manifestRequest = this.http
        .get('/data/manifest.json', { observe: 'response', responseType: 'text' })
        .pipe(
          map((response) => this.decode(response, contentManifestSchema, 'content manifest')),
          catchError((error: unknown) => {
            this.manifestRequest = undefined;
            return throwError(() => this.toLoadError(error));
          }),
          shareReplay({ bufferSize: 1, refCount: false }),
        );
    }
    return this.manifestRequest;
  }

  loadPartition(id: string): Observable<ContentPartition> {
    if (!contentIdSchema.safeParse(id).success) {
      return throwError(
        () => new ContentLoadError('invalid-id', `Invalid content partition ID: ${id}`),
      );
    }
    const cached = this.partitionRequests.get(id);
    if (cached) return cached;

    const request = this.loadManifest().pipe(
      switchMap((manifest) => {
        const partition = manifest.partitions.find((entry) => entry.id === id);
        if (!partition)
          throw new ContentLoadError(
            'missing-partition',
            `Content partition ${id} is not published`,
          );
        return this.http.get(partition.path, { observe: 'response', responseType: 'text' }).pipe(
          map((response) =>
            this.decode(response, contentPartitionSchema, `content partition ${id}`),
          ),
          map((content) => {
            if (content.contentVersion !== partition.contentVersion) {
              throw new ContentLoadError(
                'stale-content',
                `Content partition ${id} does not match the manifest version`,
              );
            }
            return content;
          }),
        );
      }),
      catchError((error: unknown) => {
        this.partitionRequests.delete(id);
        return throwError(() => this.toLoadError(error));
      }),
      shareReplay({ bufferSize: 1, refCount: false }),
    );

    this.partitionRequests.set(id, request);
    return request;
  }

  private decode<T>(
    response: HttpResponse<string>,
    schema: {
      safeParse(
        value: unknown,
      ): { success: true; data: T } | { success: false; error: { message: string } };
    },
    label: string,
  ): T {
    if (response.status < 200 || response.status >= 300 || response.body === null) {
      throw new ContentLoadError('http', `Unable to load ${label}`, response.status);
    }
    const contentType = response.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase();
    if (contentType !== 'application/json') {
      throw new ContentLoadError('content-type', `Expected application/json for ${label}`);
    }
    let value: unknown;
    try {
      value = JSON.parse(response.body);
    } catch {
      throw new ContentLoadError('invalid-json', `Invalid JSON for ${label}`);
    }
    const parsed = schema.safeParse(value);
    if (!parsed.success)
      throw new ContentLoadError(
        'invalid-schema',
        `Invalid ${label} schema: ${parsed.error.message}`,
      );
    return parsed.data;
  }

  private toLoadError(error: unknown): ContentLoadError {
    if (error instanceof ContentLoadError) return error;
    if (error instanceof HttpErrorResponse)
      return new ContentLoadError('http', 'Content request failed', error.status);
    return new ContentLoadError(
      'http',
      error instanceof Error ? error.message : 'Content request failed',
    );
  }
}

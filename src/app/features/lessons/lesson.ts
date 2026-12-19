import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentLoader } from '../../content/loaders/content-loader';
import type {
  ContentBlock,
  ContentEntry,
  ExerciseCatalog,
  GrammarCatalog,
  TestCatalog,
} from '../../content/models/content.models';
import { LocaleService } from '../../core/i18n/locale.service';
import { SeoService } from '../../core/seo/seo.service';
import { ExerciseEntry, evaluateExercise } from '../learning/exercise-engine';
import { formatBlocks } from '../learning/learning-format';
import { LearningView } from '../learning/learning-view';

function referencedIds(blocks: ContentBlock[], kind: 'grammar' | 'vocabulary'): string[] {
  return blocks.flatMap((block) => {
    if (block.type === kind) return [block.id];
    if (
      block.type === 'bg' ||
      block.type === 'note' ||
      block.type === 'warning' ||
      block.type === 'quote'
    )
      return referencedIds(
        block.type === 'quote'
          ? block.children
          : block.type === 'bg'
            ? block.content
            : block.content,
        kind,
      );
    if (block.type === 'list') return block.items.flatMap((item) => referencedIds(item, kind));
    return [];
  });
}

@Component({
  selector: 'app-lesson',
  standalone: true,
  imports: [RouterLink, LearningView],
  template: `<article class="page">
    <a routerLink="/courses">← {{ locale.text('learning.back') }}</a>
    @if (lesson(); as item) {
      <p class="eyebrow">{{ locale.text('learning.lesson') }} · {{ item.level }}</p>
      <h1>{{ title(item) }}</h1>
      <app-learning-view [lines]="lines()" />
      @if (grammarTopics().length) {
        <section aria-labelledby="grammar-title">
          <h2 id="grammar-title">{{ locale.text('learning.rules') }}</h2>
          @for (topic of grammarTopics(); track topic.id) {
            <article class="card">
              <h3>{{ localized(topic.title.es, topic.title.bg) }}</h3>
              <p>{{ localized(topic.explanation.es, topic.explanation.bg) }}</p>
              @if (topic.rules.length) {
                <ul>
                  @for (rule of topic.rules; track rule) {
                    <li>{{ rule }}</li>
                  }
                </ul>
              }
              @for (example of topic.examples; track example.es) {
                <blockquote lang="es">{{ example.es }}</blockquote>
                @if (example.bg && locale.contentMode() === 'es-bg') {
                  <p lang="bg">{{ example.bg }}</p>
                }
              }
            </article>
          }
        </section>
      }
      @if (exercises().length) {
        <section aria-labelledby="practice-title">
          <h2 id="practice-title">{{ locale.text('page.exercises.title') }}</h2>
          @for (exercise of exercises(); track exercise.id) {
            <article class="card">
              <p>{{ exercise.instructions[locale.language()] || exercise.instructions.es }}</p>
              <h3>{{ exercise.prompt }}</h3>
              <label [for]="exercise.id">{{
                locale.language() === 'bg' ? 'Вашият отговор' : 'Tu respuesta'
              }}</label>
              <input
                [id]="exercise.id"
                [value]="responses()[exercise.id] || ''"
                (input)="setResponse(exercise.id, $event)"
                (keydown.enter)="check(exercise)"
              />
              <button
                type="button"
                (click)="check(exercise)"
                [disabled]="!(responses()[exercise.id] || '').trim()"
              >
                {{ locale.language() === 'bg' ? 'Провери' : 'Comprobar' }}
              </button>
              @if (results()[exercise.id] !== undefined) {
                <p role="status">
                  {{
                    results()[exercise.id]
                      ? locale.language() === 'bg'
                        ? 'Вярно!'
                        : '¡Correcto!'
                      : exercise.explanation
                  }}
                </p>
              }
            </article>
          }
        </section>
      }
      @if (tests().length) {
        <section aria-labelledby="review-title">
          <h2 id="review-title">{{ locale.text('page.tests.title') }}</h2>
          @for (test of tests(); track test.id) {
            <p>
              <a [routerLink]="['/tests', test.id]">{{
                test.title[locale.language()] || test.title.es
              }}</a>
            </p>
          }
        </section>
      }
    } @else if (error()) {
      <p role="alert">{{ locale.text('learning.error') }}</p>
    }
  </article>`,
  styles: `
    .page {
      max-width: 60rem;
      margin: 2rem auto;
      padding: 1rem;
    }
    .eyebrow {
      color: #405750;
      font-weight: 700;
    }
    h1 {
      font-size: clamp(2rem, 4vw, 3rem);
    }
    .card {
      margin-block: 1rem;
      padding: 1.2rem;
      border: 1px solid #d5e0dc;
      border-radius: 0.8rem;
      background: #fff;
    }
    input {
      display: block;
      max-width: 28rem;
      width: 100%;
      padding: 0.7rem;
      margin: 0.5rem 0 1rem;
    }
    button {
      padding: 0.6rem 1rem;
    }
    a:focus-visible,
    input:focus-visible,
    button:focus-visible {
      outline: 3px solid #8a4c00;
      outline-offset: 3px;
    }
  `,
})
export class LessonPage implements OnInit {
  protected readonly locale = inject(LocaleService);
  private readonly route = inject(ActivatedRoute);
  private readonly loader = inject(ContentLoader);
  private readonly seo = inject(SeoService);
  protected readonly lesson = signal<ContentEntry | null>(null);
  protected readonly lines = signal<ReturnType<typeof formatBlocks>>([]);
  protected readonly grammar = signal<GrammarCatalog['entries']>([]);
  protected readonly exerciseCatalog = signal<ExerciseCatalog['entries']>([]);
  protected readonly testCatalog = signal<TestCatalog['entries']>([]);
  protected readonly responses = signal<Record<string, string>>({});
  protected readonly results = signal<Record<string, boolean>>({});
  protected readonly error = signal(false);

  protected title(item: ContentEntry): string {
    return this.locale.contentMode() === 'es-only'
      ? item.title.es
      : item.title[this.locale.language()] || item.title.es;
  }
  protected localized(es: string, bg?: string): string {
    return this.locale.contentMode() === 'es-only'
      ? es
      : this.locale.language() === 'bg'
        ? bg || es
        : es;
  }
  protected grammarTopics(): GrammarCatalog['entries'] {
    const item = this.lesson();
    if (!item) return [];
    const ids = new Set(referencedIds(item.blocks, 'grammar'));
    return this.grammar().filter((topic) => ids.has(topic.id));
  }
  protected exercises(): ExerciseEntry[] {
    const item = this.lesson();
    if (!item) return [];
    return this.exerciseCatalog().filter((exercise) => exercise.lessonIds.includes(item.id));
  }
  protected tests(): TestCatalog['entries'] {
    const item = this.lesson();
    return item ? this.testCatalog().filter((test) => test.lessonIds.includes(item.id)) : [];
  }
  protected setResponse(id: string, event: Event): void {
    const input = event.target as HTMLInputElement;
    this.responses.update((value) => ({ ...value, [id]: input.value }));
  }
  protected check(exercise: ExerciseEntry): void {
    const result = evaluateExercise(exercise, this.responses()[exercise.id] || '');
    this.results.update((value) => ({ ...value, [exercise.id]: result.correct }));
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('lessonId');
    this.loader.loadLessonEntries().subscribe({
      next: (entries) => {
        const item = entries.find((entry) => entry.id === id);
        if (!item) {
          this.error.set(true);
          return;
        }
        this.lesson.set(item);
        this.lines.set(formatBlocks(item.blocks));
        this.seo.update(
          item.title[this.locale.language()] || item.title.es,
          item.title.es,
          `/lessons/${id}`,
        );
      },
      error: () => this.error.set(true),
    });
    this.loader.loadGrammar().subscribe({
      next: (value) => this.grammar.set(value.entries),
      error: () => this.error.set(true),
    });
    this.loader.loadExercises().subscribe({
      next: (value) => this.exerciseCatalog.set(value.entries),
      error: () => this.error.set(true),
    });
    this.loader.loadTests().subscribe({
      next: (value) => this.testCatalog.set(value.entries),
      error: () => this.error.set(true),
    });
  }
}

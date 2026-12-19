import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentLoader } from '../../content/loaders/content-loader';
import type { CefrLevel, TestCatalog } from '../../content/models/content.models';
import { LocaleService } from '../../core/i18n/locale.service';
import { SeoService } from '../../core/seo/seo.service';

const LEVELS: CefrLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

@Component({
  selector: 'app-tests',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `<section class="page">
    @if (detailId()) {
      <a class="back" routerLink="/tests">← {{ locale.text('learning.back') }}</a>
    }
    <h1>{{ locale.text('page.tests.title') }}</h1>
    @if (error()) {
      <p role="alert">{{ locale.text('learning.error') }}</p>
    } @else if (detailId()) {
      @if (selectedTest(); as test) {
        <article class="test-card detail">
          <div class="metadata">
            <span class="level">{{ test.level }}</span><span
              class="chili-rating"
              [attr.aria-label]="difficultyLabel(test)"
              ><span aria-hidden="true">{{ chilies(test.spiceLevel) }}</span></span
            >
          </div>
          <h2>{{ title(test) }}</h2>
          <p>{{ locale.text('tests.difficulty') }}: {{ difficultyLabel(test) }}</p>
          @if (test.lessonIds.length) {
            <h3>{{ locale.text('tests.relatedLessons') }}</h3>
            @for (lessonId of test.lessonIds; track lessonId) {
              <a [routerLink]="['/lessons', lessonId]">{{ lessonId }}</a>
            }
          }
        </article>
      } @else {
        <p role="alert">{{ locale.text('learning.error') }}</p>
      }
    } @else {
      <label class="filter"
        >{{ locale.text('tests.level') }}
        <select [value]="selectedLevel()" (change)="setLevel($event)">
          <option value="all">{{ locale.text('tests.allLevels') }}</option>
          @for (level of levels; track level) {
            <option [value]="level">{{ level }}</option>
          }
        </select>
      </label>
      @if (visibleTests().length) {
        <div class="grid">
          @for (test of visibleTests(); track test.id) {
            <article class="test-card">
              <div class="metadata">
                <span class="level">{{ test.level }}</span><span
                  class="chili-rating"
                  [attr.aria-label]="difficultyLabel(test)"
                  ><span aria-hidden="true">{{ chilies(test.spiceLevel) }}</span></span
                >
              </div>
              <h2>
                <a [routerLink]="['/tests', test.id]">{{ title(test) }}</a>
              </h2>
              <p>{{ locale.text('tests.difficulty') }}: {{ difficultyLabel(test) }}</p>
            </article>
          }
        </div>
      } @else {
        <p>
          {{
            selectedLevel() === 'all'
              ? locale.text('learning.empty')
              : locale.text('tests.noLevelResults')
          }}
        </p>
      }
    }
  </section>`,
  styles: `
    .page {
      max-width: 64rem;
      margin: 2rem auto;
      padding: 1rem;
    }
    .back {
      color: inherit;
    }
    .filter {
      display: grid;
      gap: 0.4rem;
      max-width: 18rem;
      margin-block: 1.5rem;
    }
    select {
      min-height: 2.8rem;
      padding: 0.5rem 0.7rem;
      border: 1px solid #586b65;
      border-radius: 0.5rem;
      font: inherit;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(17rem, 1fr));
      gap: 1rem;
    }
    .test-card {
      padding: 1.25rem;
      border: 1px solid #eadfd1;
      border-radius: 0.8rem;
      background: #fff;
    }
    .detail {
      max-width: 42rem;
      margin-top: 1.5rem;
    }
    .metadata {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }
    .level {
      padding: 0.25rem 0.55rem;
      border-radius: 999px;
      background: #fff0c2;
      font-weight: 700;
    }
    .chili-rating {
      color: #b3421a;
      font-size: 1.35rem;
      letter-spacing: 0.12em;
    }
    h2 {
      margin-block: 1rem 0.5rem;
    }
    h2 a,
    .detail a {
      color: #124e44;
    }
    a:focus-visible,
    select:focus-visible {
      outline: 3px solid #8a4c00;
      outline-offset: 3px;
    }
  `,
})
export class TestsPage implements OnInit {
  protected readonly locale = inject(LocaleService);
  private readonly route = inject(ActivatedRoute);
  private readonly loader = inject(ContentLoader);
  private readonly seo = inject(SeoService);
  protected readonly levels = LEVELS;
  protected readonly tests = signal<TestCatalog['entries']>([]);
  protected readonly selectedLevel = signal<CefrLevel | 'all'>('all');
  protected readonly detailId = signal<string | null>(null);
  protected readonly error = signal(false);
  protected readonly visibleTests = computed(() => {
    const level = this.selectedLevel();
    return this.tests().filter((test) => level === 'all' || test.level === level);
  });
  protected readonly selectedTest = computed(
    () => this.tests().find((test) => test.id === this.detailId()) ?? null,
  );

  protected setLevel(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    if (value === 'all' || LEVELS.includes(value as CefrLevel)) {
      this.selectedLevel.set(value as CefrLevel | 'all');
    }
  }

  protected title(test: TestCatalog['entries'][number]): string {
    return test.title[this.locale.language()] || test.title.es;
  }

  protected chilies(level: number): string {
    return '🌶️'.repeat(level);
  }

  protected difficultyLabel(test: TestCatalog['entries'][number]): string {
    return this.locale.text('tests.difficultyLabel').replace('{level}', String(test.spiceLevel));
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('testId');
    this.detailId.set(id);
    this.loader.loadTests().subscribe({
      next: (catalog) => {
        this.tests.set(catalog.entries);
        const selected = catalog.entries.find((test) => test.id === id);
        this.seo.update(
          selected ? this.title(selected) : this.locale.text('page.tests.title'),
          this.locale.text('page.tests.description'),
          id ? `/tests/${id}` : '/tests',
        );
      },
      error: () => this.error.set(true),
    });
  }
}

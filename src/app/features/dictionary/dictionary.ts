import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ContentLoader } from '../../content/loaders/content-loader';
import type { VocabularyCatalog } from '../../content/models/content.models';
import { LocaleService } from '../../core/i18n/locale.service';
import { AccentInsensitiveSearch } from '../../core/search/search-index';
import { SeoService } from '../../core/seo/seo.service';

@Component({
  selector: 'app-dictionary',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `<section class="page">
    <a routerLink="/dictionary">{{ locale.text('learning.back') }}</a>
    <h1>{{ selected()?.term || locale.text('page.dictionary.title') }}</h1>
    <label class="search"
      >{{ locale.text('learning.search')
      }}<input
        type="search"
        [ngModel]="query()"
        (ngModelChange)="query.set($event)"
        [attr.aria-label]="locale.text('learning.search')"
    /></label>
    @if (error()) {
      <p role="alert">{{ locale.text('learning.error') }}</p>
    }
    <div class="grid">
      @for (word of results(); track word.id) {
        <article>
          <a class="word" [routerLink]="['/dictionary', word.id]">{{ word.term }}</a>
          @if (locale.contentMode() === 'es-bg') {
            <p>
              {{ locale.text('learning.translation') }}:
              <span lang="bg">{{ word.translation }}</span>
            </p>
          }
          <p>{{ locale.text('learning.partOfSpeech') }}: {{ word.partOfSpeech }}</p>
          @for (example of word.examples; track example.es) {
            <blockquote lang="es">{{ example.es }}</blockquote>
            @if (example.bg && locale.contentMode() === 'es-bg') {
              <p lang="bg">{{ example.bg }}</p>
            }
          }
        </article>
      }
    </div>
    @if (!error() && results().length === 0) {
      <p>{{ locale.text('learning.empty') }}</p>
    }
  </section>`,
  styles: `
    .page {
      max-width: 68rem;
      margin: 2rem auto;
      padding: 1rem;
    }
    .search {
      display: grid;
      gap: 0.4rem;
      max-width: 34rem;
      margin-block: 1.5rem;
    }
    .search input {
      min-height: 3rem;
      padding: 0.65rem;
      border: 1px solid #586b65;
      border-radius: 0.5rem;
      font: inherit;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
      gap: 1rem;
    }
    article {
      padding: 1.2rem;
      border: 1px solid #d5e0dc;
      border-radius: 0.8rem;
      background: #fff;
    }
    .word {
      font-size: 1.35rem;
      font-weight: 700;
      color: #124e44;
    }
    a:focus-visible,
    input:focus-visible {
      outline: 3px solid #8a4c00;
      outline-offset: 3px;
    }
  `,
})
export class DictionaryPage implements OnInit {
  protected readonly locale = inject(LocaleService);
  private readonly loader = inject(ContentLoader);
  private readonly search = inject(AccentInsensitiveSearch);
  private readonly seo = inject(SeoService);
  private readonly route = inject(ActivatedRoute);
  protected readonly words = signal<VocabularyCatalog['entries']>([]);
  protected readonly searchIndex = signal<{ id: string; text: string }[]>([]);
  protected readonly query = signal('');
  protected readonly error = signal(false);
  protected readonly selected = signal<VocabularyCatalog['entries'][number] | null>(null);
  protected readonly results = computed(() => {
    const selectedId = this.selected()?.id;
    const hits = new Set(
      this.search.search(this.searchIndex(), this.query()).map((item) => item.id),
    );
    return this.words().filter(
      (word) => hits.has(word.id) && (!selectedId || word.id === selectedId),
    );
  });
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('wordId');
    this.loader.loadVocabulary().subscribe({
      next: (c) => {
        this.words.set(c.entries);
        if (id) {
          const word = c.entries.find((e) => e.id === id);
          if (!word) {
            this.error.set(true);
            return;
          }
          this.selected.set(word);
          this.seo.update(word.term, word.term, '/dictionary/' + id);
        } else
          this.seo.update(
            this.locale.text('page.dictionary.title'),
            this.locale.text('page.dictionary.description'),
            '/dictionary',
          );
      },
      error: () => this.error.set(true),
    });
    this.loader.loadDictionarySearchIndex().subscribe({
      next: (index) => this.searchIndex.set(index),
      error: () => this.error.set(true),
    });
  }
}

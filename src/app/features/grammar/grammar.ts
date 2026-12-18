import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ContentLoader } from '../../content/loaders/content-loader';
import type { GrammarCatalog } from '../../content/models/content.models';
import { LocaleService } from '../../core/i18n/locale.service';
import { AccentInsensitiveSearch } from '../../core/search/search-index';
import { SeoService } from '../../core/seo/seo.service';

@Component({
  selector: 'app-grammar',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `<section class="page">
    <a routerLink="/grammar">{{ locale.text('learning.back') }}</a>
    <h1>{{ selected() ? title(selected()!) : locale.text('page.grammar.title') }}</h1>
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
    @for (topic of results(); track topic.id) {
      <article [id]="topic.id">
        <h2>
          <a [routerLink]="['/grammar', topic.id]">{{ title(topic) }}</a>
        </h2>
        <p>
          {{ locale.text('learning.explanation') }}: {{ topic.explanation.es }}
          @if (topic.explanation.bg && locale.contentMode() === 'es-bg') {
            <span lang="bg"> — {{ topic.explanation.bg }}</span>
          }
        </p>
        @if (topic.rules.length) {
          <h3>{{ locale.text('learning.rules') }}</h3>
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
    article {
      margin-block: 1rem;
      padding: 1.2rem;
      border: 1px solid #d5e0dc;
      border-radius: 0.8rem;
      background: #fff;
    }
    h2 a {
      color: #124e44;
    }
    a:focus-visible,
    input:focus-visible {
      outline: 3px solid #8a4c00;
      outline-offset: 3px;
    }
  `,
})
export class GrammarPage implements OnInit {
  protected readonly locale = inject(LocaleService);
  private readonly loader = inject(ContentLoader);
  private readonly search = inject(AccentInsensitiveSearch);
  private readonly seo = inject(SeoService);
  private readonly route = inject(ActivatedRoute);
  protected readonly topics = signal<GrammarCatalog['entries']>([]);
  protected readonly query = signal('');
  protected readonly error = signal(false);
  protected readonly selected = signal<GrammarCatalog['entries'][number] | null>(null);
  protected readonly results = computed(() =>
    this.search
      .search(
        this.topics().map((topic) => ({
          ...topic,
          text: `${topic.title.es} ${topic.title.bg} ${topic.explanation.es} ${topic.explanation.bg}`,
        })),
        this.query(),
      )
      .filter((topic) => !this.selected() || topic.id === this.selected()!.id),
  );
  protected title(topic: GrammarCatalog['entries'][number]): string {
    return this.locale.contentMode() === 'es-only'
      ? topic.title.es
      : topic.title[this.locale.language()] || topic.title.es;
  }
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('topicId');
    this.loader.loadGrammar().subscribe({
      next: (c) => {
        this.topics.set(c.entries);
        if (id) {
          const topic = c.entries.find((e) => e.id === id);
          if (!topic) {
            this.error.set(true);
            return;
          }
          this.selected.set(topic);
          this.seo.update(this.title(topic), topic.explanation.es, '/grammar/' + id);
        } else
          this.seo.update(
            this.locale.text('page.grammar.title'),
            this.locale.text('page.grammar.description'),
            '/grammar',
          );
      },
      error: () => this.error.set(true),
    });
  }
}

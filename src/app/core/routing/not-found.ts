import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocaleService } from '../i18n/locale.service';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="not-found" aria-labelledby="not-found-title">
      <p class="code">404</p>
      <h1 id="not-found-title">{{ locale.text('page.notFound.title') }}</h1>
      <p>{{ locale.text('page.notFound.description') }}</p>
      <a routerLink="/">{{ locale.text('nav.home') }}</a>
    </section>
  `,
  styles: `
    .not-found {
      max-width: 42rem;
      margin: 4rem auto;
      padding: 1.5rem;
    }
    .code {
      color: var(--app-accent);
      font-weight: 700;
    }
    h1 {
      margin-block: 0.5rem;
    }
    p {
      line-height: 1.6;
    }
  `,
})
export class NotFoundPage {
  protected readonly locale = inject(LocaleService);
}

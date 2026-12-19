import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { LucideBookOpen } from '@lucide/angular';
import { LocaleService } from '../../core/i18n/locale.service';
import { SeoService } from '../../core/seo/seo.service';

@Component({
  selector: 'app-home',
  imports: [LucideBookOpen, RouterLink, MatButtonModule],
  template: `
    <section class="welcome" aria-labelledby="welcome-title">
      <div class="welcome__icon" aria-hidden="true"><svg lucideBookOpen></svg></div>
      <p class="eyebrow">{{ locale.text('app.name') }}</p>
      <h1 id="welcome-title">{{ locale.text('home.title') }}</h1>
      <p class="welcome__description">{{ locale.text('home.description') }}</p>
      <nav aria-label="{{ locale.text('a11y.primaryNavigation') }}">
        <a matButton routerLink="/courses">{{ locale.text('learning.continue') }}</a>
        <a matButton routerLink="/dictionary">{{ locale.text('nav.dictionary') }}</a>
        <a matButton routerLink="/flashcards">{{ locale.text('nav.flashcards') }}</a>
        <a matButton routerLink="/tests">{{ locale.text('nav.tests') }}</a>
      </nav>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }
    .welcome {
      max-width: 46rem;
      margin: clamp(2rem, 8vw, 6rem) auto;
      padding: 2rem;
      border-inline-start: 0.3rem solid var(--flag-red);
      border-radius: 0.25rem 1rem 1rem 0.25rem;
      background: linear-gradient(115deg, #fff2c9 0%, #fffaf0 72%);
    }
    .welcome__icon {
      color: var(--app-accent);
    }
    .welcome__icon svg {
      width: 2rem;
      height: 2rem;
    }
    .eyebrow {
      color: var(--app-muted);
      font-weight: 650;
      letter-spacing: 0.04em;
    }
    h1 {
      max-width: 14ch;
      margin: 0.75rem 0;
      font-size: clamp(2.2rem, 6vw, 4.5rem);
      line-height: 1.05;
    }
    .welcome__description {
      max-width: 38rem;
      color: var(--app-muted);
      font-size: 1.15rem;
      line-height: 1.7;
    }
    nav {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-block: 1.5rem;
    }
    a:focus-visible {
      outline: 3px solid #8a4c00;
      outline-offset: 3px;
    }
  `,
})
export class HomePage implements OnInit {
  protected readonly locale = inject(LocaleService);
  private readonly seo = inject(SeoService);
  ngOnInit(): void {
    this.seo.update(this.locale.text('app.name'), this.locale.text('home.description'), '/');
  }
}

import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LocaleService } from '../../core/i18n/locale.service';
import { MessageKey } from '../../core/i18n/messages';

@Component({
  selector: 'app-feature-placeholder',
  template: `
    <section class="page" aria-labelledby="page-title">
      <p class="eyebrow">{{ locale.text('app.name') }}</p>
      <h1 id="page-title">{{ locale.text(titleKey) }}</h1>
      <p>{{ locale.text(descriptionKey) }}</p>
    </section>
  `,
  styles: `
    .page {
      max-width: 48rem;
      margin: 3rem auto;
      padding: 1.5rem;
    }
    .eyebrow {
      color: var(--app-muted);
      font-weight: 650;
    }
    h1 {
      margin-block: 0.5rem;
    }
    p {
      line-height: 1.6;
    }
  `,
})
export class FeaturePlaceholder {
  private readonly route = inject(ActivatedRoute);
  protected readonly locale = inject(LocaleService);
  protected readonly titleKey = this.route.snapshot.data['titleKey'] as MessageKey;
  protected readonly descriptionKey = this.route.snapshot.data['descriptionKey'] as MessageKey;
}

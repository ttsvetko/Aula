import { Component, Input, inject } from '@angular/core';
import { LocaleService } from '../../core/i18n/locale.service';
import { LearningLine, visibleGlosses } from './learning-format';

@Component({ selector: 'app-learning-view', standalone: true, template: `
  <section class="learning-copy" aria-label="{{ locale.text('learning.lesson') }}">
    @for (line of lines; track $index) {
      @if (line.language !== 'bg' || locale.contentMode() === 'es-bg') {
      @if (line.kind === 'heading') { <h2>{{ clean(line.text) }}</h2> }
      @else if (line.kind === 'example') { <figure class="example"><figcaption>{{ locale.text('learning.example') }}</figcaption><blockquote>{{ clean(line.text) }}</blockquote>@if (line.bg && locale.contentMode() === 'es-bg') { <p lang="bg">{{ line.bg }}</p> }</figure> }
      @else if (line.kind === 'list') { <p class="list-line"><span aria-hidden="true">•</span> {{ clean(line.text) }}</p> }
      @else { <p>{{ clean(line.text) }}</p> }
      }
    }
  </section>`, styles: `
    .learning-copy { max-width: 52rem; line-height: 1.75; }
    h2 { margin-block: 1.6rem .5rem; font-size: 1.25rem; }
    .example { margin: 1rem 0; padding: 1rem 1.2rem; border-inline-start: .25rem solid #146356; background: #eef5f1; }
    figcaption { color: #344b45; font-size: .82rem; font-weight: 700; }
    blockquote { margin: .45rem 0; font-size: 1.1rem; }
    [lang="bg"] { margin: .3rem 0 0; color: #405750; }
    .list-line { padding-inline-start: .5rem; }
  ` })
export class LearningView {
  @Input({ required: true }) lines: LearningLine[] = [];
  protected readonly locale = inject(LocaleService);
  protected clean(text: string): string { return visibleGlosses(text, this.locale.contentMode()); }
}

import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { publicSiteOrigin } from '../../generated/public-routes';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  update(title: string, description: string, path: string): void {
    this.title.setTitle(`${title} | ¡Hola! Испански`);
    this.meta.updateTag({ name: 'description', content: description });
    const canonicalUrl = new URL(path || '/', publicSiteOrigin).href;
    let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) { canonical = this.document.createElement('link'); canonical.rel = 'canonical'; this.document.head.append(canonical); }
    canonical.href = canonicalUrl;
    this.meta.updateTag({ property: 'og:title', content: `${title} | ¡Hola! Испански` });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
  }
}

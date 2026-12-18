import { afterNextRender, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { InterfaceLanguage, messages, MessageKey } from './messages';

export type ContentMode = 'es-only' | 'es-bg';

const LANGUAGE_KEY = 'hola-espanol.interface-language';
const CONTENT_MODE_KEY = 'hola-espanol.content-mode';

@Injectable({ providedIn: 'root' })
export class LocaleService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  readonly language = signal<InterfaceLanguage>('bg');
  readonly contentMode = signal<ContentMode>('es-bg');

  constructor() {
    afterNextRender(() => this.restorePreferences());
  }

  text(key: MessageKey): string {
    return messages[this.language()][key];
  }

  setLanguage(value: string): void {
    if (value !== 'bg' && value !== 'es') return;
    this.language.set(value);
    if (isPlatformBrowser(this.platformId)) this.document.documentElement.lang = value;
    this.persist(LANGUAGE_KEY, value);
  }

  setContentMode(value: string): void {
    if (value !== 'es-only' && value !== 'es-bg') return;
    this.contentMode.set(value);
    this.persist(CONTENT_MODE_KEY, value);
  }

  private restorePreferences(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      const language = localStorage.getItem(LANGUAGE_KEY);
      const mode = localStorage.getItem(CONTENT_MODE_KEY);
      if (language === 'bg' || language === 'es') this.language.set(language);
      if (mode === 'es-only' || mode === 'es-bg') this.contentMode.set(mode);
      this.document.documentElement.lang = this.language();
    } catch {
      // Preferences remain usable for this session when storage is unavailable.
    }
  }

  private persist(key: string, value: string): void {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      localStorage.setItem(key, value);
    } catch {
      // Storage is optional; the in-memory preference has already changed.
    }
  }
}

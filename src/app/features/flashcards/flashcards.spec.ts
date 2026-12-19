import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { ContentLoader } from '../../content/loaders/content-loader';
import { LocaleService } from '../../core/i18n/locale.service';
import { SeoService } from '../../core/seo/seo.service';
import { FlashcardsPage } from './flashcards';
import { initialCardState, scheduleReview } from './scheduler';
import { packCard, unpackCard } from './tuple-codec';

const cards = {
  schemaVersion: 1,
  entries: [
    {
      id: 'hola',
      kind: 'vocabulary',
      level: 'A1',
      term: 'hola',
      translation: 'здравей',
      partOfSpeech: 'interjection',
      irregularForms: {},
      examples: [{ es: 'Hola.' }],
      categories: [],
      related: [],
    },
  ],
};

describe('FlashcardsPage', () => {
  beforeEach(() => {
    localStorage.removeItem('hola.flashcards.v1');
    TestBed.configureTestingModule({
      imports: [FlashcardsPage],
      providers: [
        { provide: ContentLoader, useValue: { loadVocabulary: () => of(cards) } },
        { provide: SeoService, useValue: { update: vi.fn() } },
        {
          provide: LocaleService,
          useValue: {
            language: signal('bg'),
            text: (key: string) =>
              key === 'page.flashcards.title'
                ? 'Флашкарти'
                : key === 'learning.empty'
                  ? 'Няма публикувано съдържание.'
                  : 'Грешка',
          },
        },
      ],
    });
  });

  it('reveals a card, grades it, and persists the packed review tuple', async () => {
    const fixture = TestBed.createComponent(FlashcardsPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.textContent).toContain('hola');
    page.querySelector<HTMLButtonElement>('button')!.click();
    fixture.detectChanges();
    expect(page.textContent).toContain('здравей');

    page.querySelector<HTMLButtonElement>('.grades button:nth-child(2)')!.click();
    fixture.detectChanges();
    const saved = JSON.parse(localStorage.getItem('hola.flashcards.v1')!) as Record<
      string,
      number[]
    >;
    const state = unpackCard(saved['hola']).state;
    expect(state.lastGrade).toBe(3);
    expect(state.repetitions).toBe(1);
    expect(page.querySelector('.grades')).toBeNull();
  });

  it('restores a saved tuple and advances its schedule on the next review', async () => {
    const prior = scheduleReview(initialCardState(20_000), 3, 20_000 * 86_400_000);
    localStorage.setItem('hola.flashcards.v1', JSON.stringify({ hola: packCard(prior) }));
    const fixture = TestBed.createComponent(FlashcardsPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    page.querySelector<HTMLButtonElement>('button')!.click();
    fixture.detectChanges();
    page.querySelector<HTMLButtonElement>('.grades button:last-child')!.click();
    fixture.detectChanges();

    const saved = JSON.parse(localStorage.getItem('hola.flashcards.v1')!) as Record<
      string,
      number[]
    >;
    const state = unpackCard(saved['hola']).state;
    expect(state.lastGrade).toBe(5);
    expect(state.repetitions).toBe(2);
    expect(state.intervalDays).toBe(6);
  });
});

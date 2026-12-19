import { firstValueFrom } from 'rxjs';
import { TestBed } from '@angular/core/testing';
import { ContentLoader } from './content-loader';

describe('ContentLoader', () => {
  let loader: ContentLoader;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    loader = TestBed.inject(ContentLoader);
  });

  it('loads published lessons from a generated module', async () => {
    const catalog = await firstValueFrom(loader.loadLessonEntries());
    expect(catalog.map((entry) => entry.id)).toEqual(['presentarse', 'saludos']);
  });

  it('loads the dictionary search index as a JavaScript module', async () => {
    const index = await firstValueFrom(loader.loadDictionarySearchIndex());
    expect(index).toEqual([
      { id: 'hola', text: 'hola здравей Hola, Ana.' },
      { id: 'llamarse', text: 'llamarse казвам се Me llamo Ana.' },
    ]);
  });

  it('validates generated content against its runtime contract', async () => {
    await expect(firstValueFrom(loader.loadVocabulary())).resolves.toMatchObject({
      entries: [
        { id: 'hola', term: 'hola' },
        { id: 'llamarse', term: 'llamarse' },
      ],
    });
  });
});

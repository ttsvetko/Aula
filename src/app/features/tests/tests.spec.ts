import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { ContentLoader } from '../../content/loaders/content-loader';
import { SeoService } from '../../core/seo/seo.service';
import { TestsPage } from './tests';

const testEntries = [
  {
    id: 'repaso-a1',
    kind: 'test',
    level: 'A1',
    spiceLevel: 2,
    title: { es: 'Repaso inicial', bg: 'Първи преговор' },
    exerciseIds: ['exercise-a1'],
    lessonIds: ['presentarse'],
    passPercent: 70,
  },
  {
    id: 'repaso-b1',
    kind: 'test',
    level: 'B1',
    spiceLevel: 5,
    title: { es: 'Repaso avanzado' },
    exerciseIds: ['exercise-b1'],
    lessonIds: [],
    passPercent: 75,
  },
];

describe('TestsPage', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TestsPage],
      providers: [
        provideRouter([]),
        {
          provide: ContentLoader,
          useValue: { loadTests: () => of({ schemaVersion: 1, entries: testEntries }) },
        },
        { provide: SeoService, useValue: { update: () => undefined } },
      ],
    });
  });

  it('lists tests with CEFR level and accessible pimiento difficulty', async () => {
    const fixture = TestBed.createComponent(TestsPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.textContent).toContain('Първи преговор');
    expect(page.textContent).toContain('Repaso avanzado');
    expect(page.querySelector('.test-card .level')?.textContent).toBe('A1');
    expect(page.querySelector('.test-card .chili-rating')?.getAttribute('aria-label')).toBe(
      'Пикантност 2 от 5',
    );
    expect(page.querySelector('.test-card .chili-rating span')?.textContent).toBe('🌶️🌶️');
  });

  it('filters the catalog by selected CEFR level', async () => {
    const fixture = TestBed.createComponent(TestsPage);
    fixture.detectChanges();
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const select = page.querySelector('select')!;
    select.value = 'B1';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(page.textContent).toContain('Repaso avanzado');
    expect(page.textContent).not.toContain('Repaso inicial');
  });
});

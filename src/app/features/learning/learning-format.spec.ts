import { formatBlocks, visibleGlosses } from './learning-format';
import { TestBed } from '@angular/core/testing';
import { LocaleService } from '../../core/i18n/locale.service';
import { LearningView } from './learning-view';

describe('learning content visibility', () => {
  it('marks Bulgarian directive blocks so renderers can hide them in Spanish-only mode', () => {
    const lines = formatBlocks([{ type: 'bg', language: 'bg', content: [{ type: 'paragraph', children: [{ type: 'text', value: 'Обяснение' }] }] }]);
    expect(lines[0]).toMatchObject({ text: 'Обяснение', language: 'bg' });
  });
  it('removes inline Bulgarian glosses in Spanish-only mode and displays them bilingually', () => {
    expect(visibleGlosses('casa {{bg:дом}}', 'es-only')).toBe('casa');
    expect(visibleGlosses('casa {{bg:дом}}', 'es-bg')).toBe('casa (дом)');
  });

  it('renders no Bulgarian block, example, or inline gloss in Spanish-only mode', async () => {
    TestBed.configureTestingModule({ imports: [LearningView] });
    const fixture = TestBed.createComponent(LearningView);
    fixture.componentRef.setInput('lines', [
      { kind: 'paragraph', text: 'casa {{bg:дом}}' },
      { kind: 'paragraph', text: 'Български блок', language: 'bg' },
      { kind: 'example', text: 'La casa', bg: 'Къщата' },
    ]);
    TestBed.inject(LocaleService).setContentMode('es-only');
    fixture.detectChanges();
    await fixture.whenStable();
    const rendered = fixture.nativeElement.textContent as string;
    expect(rendered).toContain('casa');
    expect(rendered).toContain('La casa');
    expect(rendered).not.toContain('дом');
    expect(rendered).not.toContain('Български блок');
    expect(rendered).not.toContain('Къщата');
  });
});

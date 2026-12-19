import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { LocaleService } from './core/i18n/locale.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('renders the localized application shell and independent preference controls', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.brand')?.textContent).toContain('¡Hola! Испански');
    expect(compiled.querySelectorAll('.preferences select').length).toBe(2);
  });

  it('shows the four primary learning destinations', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const navigation = (fixture.nativeElement as HTMLElement).querySelector('.primary-nav');
    expect(navigation?.querySelectorAll('a').length).toBe(4);
    expect(navigation?.textContent).toContain('Тестове');
  });

  it('keeps interface language and content mode as independent preferences', () => {
    const locale = TestBed.inject(LocaleService);
    locale.setLanguage('es');
    expect(locale.language()).toBe('es');
    expect(locale.contentMode()).toBe('es-bg');
    locale.setContentMode('es-only');
    expect(locale.language()).toBe('es');
    expect(locale.contentMode()).toBe('es-only');
  });
});

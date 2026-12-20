import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { LucideBookOpen, LucideLanguages } from '@lucide/angular';
import { LocaleService } from './core/i18n/locale.service';

@Component({
  imports: [RouterLink, RouterOutlet, MatButtonModule, MatSidenavModule, LucideBookOpen, LucideLanguages],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly locale = inject(LocaleService);

  protected onLanguageChange(event: Event): void {
    this.locale.setLanguage((event.target as HTMLSelectElement).value);
  }

  protected onContentModeChange(event: Event): void {
    this.locale.setContentMode((event.target as HTMLSelectElement).value);
  }
}

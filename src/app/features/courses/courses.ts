import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { ContentLoader } from '../../content/loaders/content-loader';
import type { ContentEntry, CourseCatalog } from '../../content/models/content.models';
import { LocaleService } from '../../core/i18n/locale.service';
import { SeoService } from '../../core/seo/seo.service';

@Component({ selector: 'app-courses', standalone: true, imports: [RouterLink, MatButtonModule], template: `
<section class="page"><p class="eyebrow">A1</p><h1>{{ locale.text('page.courses.title') }}</h1><p>{{ locale.text('page.courses.description') }}</p>
@if (error()) { <p role="alert">{{ locale.text('learning.error') }}</p> }
@for (course of courses()?.entries ?? []; track course.id) { <article class="card"><p class="eyebrow">{{ locale.text('learning.level') }} {{ course.level }}</p><h2><a [routerLink]="['/courses', course.level.toLowerCase()]">{{ localized(course.title.es, course.title.bg) }}</a></h2>
@for (module of course.modules; track module.id) { <h3>{{ localized(module.title.es, module.title.bg) }}</h3><ul>@for (lessonId of module.lessons; track lessonId) { <li><a matButton [routerLink]="['/lessons', lessonId]">{{ lessonTitle(lessonId) }}</a></li> }</ul> }</article> }
</section>`, styles: `.page{max-width:62rem;margin:2.5rem auto;padding:1rem}.card{margin-block:1.5rem;padding:1.5rem;border:1px solid #d5e0dc;border-radius:1rem;background:#fff}.eyebrow{color:#405750;font-size:.85rem;font-weight:700}h1{font-size:clamp(2rem,4vw,3rem)}li{margin-block:.4rem}a:focus-visible{outline:3px solid #8a4c00;outline-offset:3px}` })
export class CoursesPage implements OnInit {
  protected readonly locale = inject(LocaleService); private readonly loader = inject(ContentLoader); private readonly seo = inject(SeoService);
  protected readonly courses = signal<CourseCatalog | null>(null); protected readonly lessons = signal<ContentEntry[]>([]); protected readonly error = signal(false);
  ngOnInit(): void { this.seo.update(this.locale.text('page.courses.title'), this.locale.text('page.courses.description'), '/courses'); this.loader.loadCourses().subscribe({ next: value => this.courses.set(value), error: () => this.error.set(true) }); this.loader.loadLessonEntries().subscribe({ next: value => this.lessons.set(value), error: () => this.error.set(true) }); }
  protected lessonTitle(id: string): string { const lesson = this.lessons().find(item => item.id === id); return lesson ? this.localized(lesson.title.es, lesson.title.bg) : id; }
  protected localized(es: string, bg?: string): string { return this.locale.contentMode() === 'es-only' ? es : (this.locale.language() === 'bg' ? bg || es : es); }
}

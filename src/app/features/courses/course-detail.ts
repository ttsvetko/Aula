import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { ContentLoader } from '../../content/loaders/content-loader';
import { LocaleService } from '../../core/i18n/locale.service';
import { SeoService } from '../../core/seo/seo.service';
import type { ContentEntry, CourseCatalog } from '../../content/models/content.models';

@Component({ selector: 'app-course-detail', standalone: true, imports: [RouterLink, MatButtonModule], template: `<section class="page"><a routerLink="/courses">{{ locale.text('learning.back') }}</a>@if (course(); as current) {<p class="eyebrow">{{ locale.text('learning.level') }} {{ current.level }}</p><h1>{{ title(current) }}</h1>@for (module of current.modules; track module.id) {<article><h2>{{ locale.contentMode() === 'es-only' ? module.title.es : (module.title[locale.language()] || module.title.es) }}</h2>@for (lesson of module.lessons; track lesson) {<a matButton [routerLink]="['/lessons', lesson]">{{lessonTitle(lesson)}}</a>}</article>}}@else if(error()){<p role="alert">{{ locale.text('learning.error') }}</p>}</section>`, styles: `.page{max-width:58rem;margin:2rem auto;padding:1rem}.eyebrow{color:#405750;font-weight:700}article{margin-block:2rem;padding:1.5rem;border:1px solid #d5e0dc;border-radius:1rem}a:focus-visible{outline:3px solid #8a4c00;outline-offset:3px}` })
export class CourseDetailPage implements OnInit {
 protected readonly locale=inject(LocaleService); private readonly route=inject(ActivatedRoute); private readonly loader=inject(ContentLoader); private readonly seo=inject(SeoService);
 protected readonly course=signal<CourseCatalog['entries'][number]|null>(null); protected readonly lessons=signal<ContentEntry[]>([]); protected readonly error=signal(false);
 protected title(course: CourseCatalog['entries'][number]): string { return this.locale.contentMode() === 'es-only' ? course.title.es : course.title[this.locale.language()] || course.title.es; }
 protected lessonTitle(id: string): string { const lesson = this.lessons().find(item => item.id === id); return lesson ? (this.locale.contentMode() === 'es-only' ? lesson.title.es : lesson.title[this.locale.language()] || lesson.title.es) : id; }
 ngOnInit():void { this.loader.loadCourses().subscribe({next: catalog=>{const id=this.route.snapshot.paramMap.get('courseId');const item=catalog.entries.find(course=>course.id===id||course.level.toLowerCase()===id);if(!item){this.error.set(true);return;}this.course.set(item);this.seo.update(item.title[this.locale.language()]||item.title.es,item.title.es,`/courses/${id}`);},error:()=>this.error.set(true)});this.loader.loadLessonEntries().subscribe({next: value=>this.lessons.set(value),error:()=>this.error.set(true)}); }
}

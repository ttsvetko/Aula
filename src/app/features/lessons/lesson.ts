import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentLoader } from '../../content/loaders/content-loader';
import type { ContentEntry } from '../../content/models/content.models';
import { LocaleService } from '../../core/i18n/locale.service';
import { SeoService } from '../../core/seo/seo.service';
import { formatBlocks } from '../learning/learning-format';
import { LearningView } from '../learning/learning-view';

@Component({ selector:'app-lesson', standalone:true, imports:[RouterLink,LearningView], template:`<article class="page">@if(lesson();as item){<a routerLink="/courses">{{locale.text('learning.back')}}</a><p class="eyebrow">{{locale.text('learning.lesson')}} · {{item.level}}</p><h1>{{title(item)}}</h1><app-learning-view [lines]="lines()"/>}@else if(error()){<p role="alert">{{locale.text('learning.error')}}</p>}</article>`, styles:`.page{max-width:60rem;margin:2rem auto;padding:1rem}.eyebrow{color:#405750;font-weight:700}h1{font-size:clamp(2rem,4vw,3rem)}a:focus-visible{outline:3px solid #8a4c00;outline-offset:3px}`})
export class LessonPage implements OnInit {
 protected readonly locale=inject(LocaleService);private readonly route=inject(ActivatedRoute);private readonly loader=inject(ContentLoader);private readonly seo=inject(SeoService);
 protected readonly lesson=signal<ContentEntry|null>(null);protected readonly lines=signal<ReturnType<typeof formatBlocks>>([]);protected readonly error=signal(false);
 protected title(item: ContentEntry): string { return this.locale.contentMode() === 'es-only' ? item.title.es : item.title[this.locale.language()] || item.title.es; }
 ngOnInit():void{const id=this.route.snapshot.paramMap.get('lessonId');this.loader.loadLessonEntries().subscribe({next:entries=>{const item=entries.find(entry=>entry.id===id);if(!item){this.error.set(true);return;}this.lesson.set(item);this.lines.set(formatBlocks(item.blocks));this.seo.update(item.title[this.locale.language()]||item.title.es,item.title.es,`/lessons/${id}`);},error:()=>this.error.set(true)});}
}

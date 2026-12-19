import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentLoader } from '../../content/loaders/content-loader';
import type { ExerciseEntry } from '../learning/exercise-engine';
import { LocaleService } from '../../core/i18n/locale.service';
import { SeoService } from '../../core/seo/seo.service';
import { evaluateExercise } from '../learning/exercise-engine';

@Component({ selector: 'app-exercises', standalone: true, imports: [RouterLink], template: `
<main class="page"><a routerLink="/dashboard">← {{ locale.text('learning.back') }}</a><h1>{{ locale.text('page.exercises.title') }}</h1>
@if(error()){<p role="alert">{{ locale.text('learning.error') }}</p>}
@if(!current()){<p>{{ locale.text('learning.empty') }}</p>} @else {<article class="card"><p>{{ instruction() }}</p><h2>{{ current()!.prompt }}</h2>
<label for="response">{{ locale.language() === 'bg' ? 'Вашият отговор' : 'Tu respuesta' }}</label><input id="response" [value]="response()" (input)="response.set($any($event.target).value)" (keydown.enter)="submit()">
<button type="button" (click)="submit()" [disabled]="!response().trim()">{{ locale.language() === 'bg' ? 'Провери' : 'Comprobar' }}</button>
@if(result()){<p role="status">{{ result()!.correct ? (locale.language() === 'bg' ? 'Вярно!' : '¡Correcto!') : current()!.explanation }}</p><button type="button" (click)="next()">{{ locale.language() === 'bg' ? 'Следващо' : 'Siguiente' }}</button>}</article>}</main>`, styles: `.page{max-width:48rem;margin:2.5rem auto;padding:1rem}.card{margin-top:1.5rem;padding:1.5rem;border:1px solid #d5e0dc;border-radius:1rem}input{display:block;width:100%;max-width:28rem;padding:.7rem;margin:.5rem 0 1rem}button{padding:.65rem 1rem;margin-inline-end:.5rem}a:focus-visible,button:focus-visible,input:focus-visible{outline:3px solid #8a4c00;outline-offset:3px}` })
export class ExercisesPage implements OnInit {
 protected readonly locale=inject(LocaleService); private readonly loader=inject(ContentLoader); private readonly seo=inject(SeoService); private readonly route=inject(ActivatedRoute);
 protected readonly items=signal<ExerciseEntry[]>([]); protected readonly index=signal(0); protected readonly response=signal(''); protected readonly result=signal<ReturnType<typeof evaluateExercise>|null>(null); protected readonly error=signal(false);
 protected current(){const id=this.route.snapshot.paramMap.get('exerciseId'); return this.items().find(item=>item.id===id) ?? this.items()[this.index()];}
 protected instruction(){const value=this.current()?.instructions;return value ? (this.locale.language()==='bg' ? value.bg ?? value.es : value.es) : '';}
 ngOnInit(){this.seo.update(this.locale.text('page.exercises.title'),this.locale.text('page.exercises.description'),'/exercises');this.loader.loadExercises().subscribe({next:data=>this.items.set(data.entries),error:()=>this.error.set(true)});}
 protected submit(){const item=this.current();if(item)this.result.set(evaluateExercise(item,this.response()));}
 protected next(){this.index.update(i=>(i+1)%Math.max(1,this.items().length));this.response.set('');this.result.set(null);}
}

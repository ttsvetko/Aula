import { Component, OnInit, inject, signal } from '@angular/core';
import { ContentLoader } from '../../content/loaders/content-loader';
import type { VocabularyCatalog } from '../../content/models/content.models';
import { LocaleService } from '../../core/i18n/locale.service';
import { SeoService } from '../../core/seo/seo.service';
import { initialCardState, scheduleReview, type CardState, type ReviewGrade } from './scheduler';
import { packCard, unpackCard } from './tuple-codec';

@Component({ selector:'app-flashcards',standalone:true,template:`<main class="page"><h1>{{ locale.text('page.flashcards.title') }}</h1>
@if(error()){<p role="alert">{{ locale.text('learning.error') }}</p>} @if(card()){<article class="card"><p>{{ card()!.term }}</p>@if(revealed()){<h2>{{ card()!.translation }}</h2><p>{{ card()!.examples[0]?.es }}</p>}<button type="button" (click)="revealed.set(true)">{{ revealed() ? (locale.language()==='bg'?'Оценка':'Calificar') : (locale.language()==='bg'?'Покажи отговора':'Mostrar respuesta') }}</button>
@if(revealed()){<div class="grades"><button type="button" (click)="grade(1)">{{ locale.language()==='bg'?'Трудно':'Difícil' }}</button><button type="button" (click)="grade(3)">{{ locale.language()==='bg'?'Добре':'Bien' }}</button><button type="button" (click)="grade(5)">{{ locale.language()==='bg'?'Лесно':'Fácil' }}</button></div>}</article>} @else {<p>{{ locale.text('learning.empty') }}</p>}</main>`,styles:`.page{max-width:42rem;margin:2.5rem auto;padding:1rem}.card{padding:2rem;border:1px solid #d5e0dc;border-radius:1rem;background:#fff}.card>p:first-child{font-size:1.5rem}.grades{display:flex;gap:.5rem;margin-top:1rem}button{padding:.7rem 1rem}button:focus-visible{outline:3px solid #8a4c00;outline-offset:3px}`})
export class FlashcardsPage implements OnInit {
 protected readonly locale=inject(LocaleService);private readonly loader=inject(ContentLoader);private readonly seo=inject(SeoService);private readonly cards=signal<VocabularyCatalog['entries']>([]);protected readonly index=signal(0);protected readonly revealed=signal(false);protected readonly error=signal(false);private readonly states=new Map<string,CardState>();
 protected card(){return this.cards()[this.index()];}
 ngOnInit(){this.seo.update(this.locale.text('page.flashcards.title'),this.locale.text('page.flashcards.description'),'/flashcards');try{const saved=JSON.parse(localStorage.getItem('hola.flashcards.v1')||'{}') as Record<string,number[]>;for(const [id,tuple] of Object.entries(saved))this.states.set(id,unpackCard(tuple).state);}catch{/* Ignore invalid or unavailable local storage and start fresh. */}this.loader.loadVocabulary().subscribe({next:data=>this.cards.set(data.entries),error:()=>this.error.set(true)});}
 protected grade(grade:ReviewGrade){const item=this.card();if(!item)return;const state=scheduleReview(this.states.get(item.id)??initialCardState(),grade);this.states.set(item.id,state);try{const all=JSON.parse(localStorage.getItem('hola.flashcards.v1')||'{}') as Record<string,number[]>;all[item.id]=packCard(state);localStorage.setItem('hola.flashcards.v1',JSON.stringify(all));}catch{/* Storage is optional; the current review still completes. */}this.index.update(value=>(value+1)%Math.max(1,this.cards().length));this.revealed.set(false);}
}

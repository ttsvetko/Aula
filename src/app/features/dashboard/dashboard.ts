import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { LocaleService } from '../../core/i18n/locale.service';
import { SeoService } from '../../core/seo/seo.service';

@Component({selector:'app-dashboard',standalone:true,imports:[RouterLink,MatButtonModule],template:`<section class="page"><p class="eyebrow">{{locale.text('nav.dashboard')}}</p><h1>{{locale.text('page.dashboard.title')}}</h1><p>{{locale.text('learning.dashboardIntro')}}</p><nav aria-label="{{locale.text('a11y.primaryNavigation')}}"><a matButton routerLink="/courses">{{locale.text('nav.courses')}}</a><a matButton routerLink="/dictionary">{{locale.text('nav.dictionary')}}</a><a matButton routerLink="/grammar">{{locale.text('nav.grammar')}}</a></nav></section>`,styles:`.page{max-width:56rem;margin:3rem auto;padding:1rem}.eyebrow{color:#405750;font-weight:700}h1{font-size:clamp(2rem,4vw,3rem)}nav{display:flex;flex-wrap:wrap;gap:.5rem;margin-block:2rem}a:focus-visible{outline:3px solid #8a4c00;outline-offset:3px}`})
export class DashboardPage implements OnInit {protected readonly locale=inject(LocaleService);private readonly seo=inject(SeoService);ngOnInit():void{this.seo.update(this.locale.text('page.dashboard.title'),this.locale.text('page.dashboard.description'),'/dashboard');}}

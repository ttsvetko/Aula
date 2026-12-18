import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'courses', renderMode: RenderMode.Prerender },
  { path: 'dashboard', renderMode: RenderMode.Client },
  { path: 'progress', renderMode: RenderMode.Client },
  { path: 'settings', renderMode: RenderMode.Client },
  { path: 'flashcards', renderMode: RenderMode.Client },
  { path: 'exercises', renderMode: RenderMode.Client },
  { path: 'exercises/:exerciseId', renderMode: RenderMode.Client },
  { path: 'tests', renderMode: RenderMode.Client },
  { path: 'tests/:testId', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Client },
];

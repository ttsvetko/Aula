import { RenderMode, ServerRoute } from '@angular/ssr';
import { publishedPublicRoutes } from './generated/public-routes';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'courses', renderMode: RenderMode.Prerender },
  { path: 'courses/:courseId', renderMode: RenderMode.Prerender, getPrerenderParams: async () => publishedPublicRoutes.filter(path => path.startsWith('/courses/')).map(path => ({ courseId: path.split('/').at(-1)! })) },
  { path: 'lessons/:lessonId', renderMode: RenderMode.Prerender, getPrerenderParams: async () => publishedPublicRoutes.filter(path => path.startsWith('/lessons/')).map(path => ({ lessonId: path.split('/').at(-1)! })) },
  { path: 'dictionary', renderMode: RenderMode.Prerender },
  { path: 'dictionary/:wordId', renderMode: RenderMode.Prerender, getPrerenderParams: async () => publishedPublicRoutes.filter(path => path.startsWith('/dictionary/')).map(path => ({ wordId: path.split('/').at(-1)! })) },
  { path: 'grammar', renderMode: RenderMode.Prerender },
  { path: 'grammar/:topicId', renderMode: RenderMode.Prerender, getPrerenderParams: async () => publishedPublicRoutes.filter(path => path.startsWith('/grammar/')).map(path => ({ topicId: path.split('/').at(-1)! })) },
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

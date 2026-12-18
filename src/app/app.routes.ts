import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((module) => module.HomePage),
  },
  {
    path: 'courses',
    loadComponent: () =>
      import('./features/placeholder/feature-placeholder').then(
        (module) => module.FeaturePlaceholder,
      ),
    data: { titleKey: 'page.courses.title', descriptionKey: 'page.courses.description' },
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/placeholder/feature-placeholder').then(
        (module) => module.FeaturePlaceholder,
      ),
    data: { titleKey: 'page.dashboard.title', descriptionKey: 'page.dashboard.description' },
  },
  {
    path: 'progress',
    loadComponent: () =>
      import('./features/placeholder/feature-placeholder').then(
        (module) => module.FeaturePlaceholder,
      ),
    data: { titleKey: 'page.progress.title', descriptionKey: 'page.progress.description' },
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./features/placeholder/feature-placeholder').then(
        (module) => module.FeaturePlaceholder,
      ),
    data: { titleKey: 'page.settings.title', descriptionKey: 'page.settings.description' },
  },
  {
    path: 'flashcards',
    loadComponent: () =>
      import('./features/placeholder/feature-placeholder').then(
        (module) => module.FeaturePlaceholder,
      ),
    data: { titleKey: 'page.flashcards.title', descriptionKey: 'page.flashcards.description' },
  },
  {
    path: 'exercises',
    loadComponent: () =>
      import('./features/placeholder/feature-placeholder').then(
        (module) => module.FeaturePlaceholder,
      ),
    data: { titleKey: 'page.exercises.title', descriptionKey: 'page.exercises.description' },
  },
  {
    path: 'exercises/:exerciseId',
    loadComponent: () =>
      import('./features/placeholder/feature-placeholder').then(
        (module) => module.FeaturePlaceholder,
      ),
    data: { titleKey: 'page.exercises.title', descriptionKey: 'page.exercises.description' },
  },
  {
    path: 'tests',
    loadComponent: () =>
      import('./features/placeholder/feature-placeholder').then(
        (module) => module.FeaturePlaceholder,
      ),
    data: { titleKey: 'page.tests.title', descriptionKey: 'page.tests.description' },
  },
  {
    path: 'tests/:testId',
    loadComponent: () =>
      import('./features/placeholder/feature-placeholder').then(
        (module) => module.FeaturePlaceholder,
      ),
    data: { titleKey: 'page.tests.title', descriptionKey: 'page.tests.description' },
  },
  {
    path: '**',
    loadComponent: () => import('./core/routing/not-found').then((module) => module.NotFoundPage),
  },
];

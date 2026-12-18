import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((module) => module.HomePage),
  },
  {
    path: 'courses',
    loadComponent: () => import('./features/courses/courses').then(module => module.CoursesPage),
  },
  {
    path: 'courses/:courseId',
    loadComponent: () => import('./features/courses/course-detail').then(module => module.CourseDetailPage),
  },
  {
    path: 'lessons/:lessonId',
    loadComponent: () => import('./features/lessons/lesson').then(module => module.LessonPage),
  },
  {
    path: 'dictionary',
    loadComponent: () => import('./features/dictionary/dictionary').then(module => module.DictionaryPage),
  },
  {
    path: 'dictionary/:wordId',
    loadComponent: () => import('./features/dictionary/dictionary').then(module => module.DictionaryPage),
  },
  {
    path: 'grammar',
    loadComponent: () => import('./features/grammar/grammar').then(module => module.GrammarPage),
  },
  {
    path: 'grammar/:topicId',
    loadComponent: () => import('./features/grammar/grammar').then(module => module.GrammarPage),
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard').then(module => module.DashboardPage),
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

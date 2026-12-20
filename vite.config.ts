import analog from '@analogjs/platform';
import angular from '@analogjs/vite-plugin-angular';
import nitro from '@analogjs/vite-plugin-nitro';
import { defineConfig } from 'vite';
import { publishedPublicRoutes } from './src/app/generated/public-routes.ts';

const clientOnlyRoutes = [
  '/dashboard',
  '/progress',
  '/settings',
  '/flashcards',
  '/exercises',
  '/tests',
];

export default defineConfig({
  plugins: [
    analog({
      ssr: true,
      static: true,
      prerender: {
        routes: async () => [
          '/',
          '/courses',
          '/dictionary',
          '/index.csr.html',
          ...publishedPublicRoutes,
        ],
      },
    }),
    angular({
      inlineStylesExtension: 'scss',
    }),
    nitro({
      static: true,
      preset: 'cloudflare-pages-static',
      output: {
        serverDir: '{{ output.dir }}/server',
      },
      prerender: {
        autoSubfolderIndex: false,
      },
      routeRules: Object.fromEntries([
        ['/index.csr.html', { ssr: false }],
        ...clientOnlyRoutes.flatMap((route) => [
          [route, { ssr: false }],
          [`${route}/**`, { ssr: false }],
        ]),
      ]),
    }),
  ],
  build: {
    target: 'es2022',
  },
});

# AnalogJS 3 migration report

**Date:** 2026-12-20  
**Initial branch/status:** `master`, clean before migration  
**Scope:** Move the existing application from Angular CLI's application builder to AnalogJS 3 and Vite while preserving application code, content, routes, and the static Cloudflare Pages deployment model.

## Architecture before migration

- Angular 22.3.4 / Angular CLI and `@angular/build` 22.3.2, TypeScript 6.0.2, Node 24.15.0, npm 11.12.1.
- npm with `package-lock.json`; no pnpm, yarn, or Bun lockfile.
- Standalone Angular components and lazy Angular Router entries in `src/app/app.routes.ts`; route render modes in `src/app/app.routes.server.ts`.
- Strict TypeScript and strict Angular template checking; SCSS global and component styles; Angular Material 22.3.4.
- A YAML/Markdown compiler creates route-scoped TypeScript modules and `src/app/generated/public-routes.ts` before the application build. Public lesson, course, and dictionary content is prerendered; published content is not fetched from runtime JSON.
- Angular's application builder emitted static files to `dist/hola-espanol/browser`. `_redirects`, `_headers`, `404.html`, and the Cloudflare Pages deployment rules were already present.
- Angular's unit-test builder/Vitest-backed runner, Node test runner for compiler tests, Firebase emulator tests, ESLint, and a GitHub Actions validation workflow were present. Existing OpenSpec capabilities cover the application shell, content pipeline, static delivery, and user-data security.

## Migration decisions and changes

- Confirmed current AnalogJS 3.2.0 package peers accept the installed Angular 22 line. Angular, TypeScript, Node, npm, and Angular Material were not upgraded.
- Ran the official `@analogjs/platform:migrate` schematic. It introduced the Vite config and Analog build/serve targets and moved the app HTML entry to the workspace root. The schematic required `@nx/devkit` to execute; that migration-only dependency was removed after the schematic completed.
- Installed AnalogJS platform, Angular, Nitro, router, Vite, and Wrangler packages. Removed scaffold-only content/Markdown/Vitest integration dependencies that the application does not use; kept the existing Angular test builder and test commands.
- Registered the existing Angular routes through Analog's `provideFileRouter(withExtraRoutes(routes))` adapter. This preserves current URLs, route parameters, lazy components, redirects, catch-all handling, and feature boundaries without rewriting the existing pages.
- Configured Vite to compile SCSS, prerender `/`, `/courses`, `/dictionary`, and the compiler-generated published route list. The static output is `dist/analog/public`; client-only page routes use the existing exact Cloudflare rewrites to `index.csr.html`.
- Configured the Cloudflare Pages static preset and placed generated Nitro server output outside the public directory. The deployable tree contains static assets only; no Worker or Pages Function is required.
- Removed the disconnected Angular CLI Express server and its unused `express`, `@types/express`, and `@angular/ssr` dependencies. The Node static preview helper remains local-only.
- Updated deployment documentation and build validation for Analog's output layout. Build validation checks authored lesson and dictionary HTML, no JSON content artifacts, lazy dictionary indexing, and no Worker output.

## Verification

- `npm run build` — passed. The production artifact validator checked 8 public content routes, found no runtime learning-content JSON, confirmed the lazy dictionary search module is outside the initial bundle, and rejected Worker output. Output: 2,252,062 bytes total (869,158 gzip); prerendered HTML 353,213 bytes (49,871 gzip); initial JavaScript 423,482 bytes (115,483 gzip); dictionary search module 143 bytes.
- `npm run typecheck` — passed, including strict tools TypeScript checking and an Analog development build.
- `npm run lint` — passed after converting the ESLint config to ESM for the package's Analog/Vite module mode.
- `npm test` — passed: 8 files, 21 tests. Angular's unit-test builder warns that its `@angular/build:unit-test` integration targets the Angular application builder rather than Analog's Vite builder; it completed successfully and was retained as requested.
- `npm run test:content` — passed: 9 tests. `npm run content:validate` — passed.
- `npm run test:rules` — blocked because `java -version` could not run; Java is not available in this environment. The GitHub Actions workflow already installs Java 21.
- `npm run format:check` — reports 23 repository files with style differences, including existing generated modules and the authored v2.11 plan. Migration-touched files were checked and formatted individually; no broad formatting sweep was made.
- Wrangler Pages preview — passed. Direct GET requests returned 200 for `/`, `/courses`, `/lessons/presentarse`, `/dictionary/hola`, `/flashcards`, and `/index.csr`; `/grammar` returned its intended 301 to `/courses`; an unknown path returned 404. Lesson and dictionary responses contained authored content, the flashcards rewrite served a client shell, and these URLs had no 308 redirects. Wrangler reported no Functions in the output.
- `npm audit` — reports one high-severity development-tree advisory for nested `tar@7.5.24` under `@vercel/nft` → `@mapbox/node-pre-gyp`, introduced in the Analog Nitro dependency tree. No dependency override was added because that nested package pins the older tar major; production dependency audit could not be completed because the registry was unavailable on the follow-up audit request.

## Limits

- No production Cloudflare account or deployed-site configuration was changed.
- Production edge behavior (headers, redirects, and 404 responses) still requires a deployed Cloudflare preview to verify. Wrangler local Pages preview is used for generated output checks.
- Stage 5 persistence and synchronization remain out of scope and were not started.

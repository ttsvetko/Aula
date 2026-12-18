# Project Bootstrap and Phase 0 report

**Date:** 2026-12-18  
**Status:** Phase 0 exit gate met. Stage 1 has not started.

## Repository state before changes

- The Git repository was initialized on branch `master` with no commits.
- The repository contained only `Hola_Espanol_Master_Prompt_v2.10.md` as an untracked file.
- There was no `package.json`, lockfile, `angular.json`, or Angular source tree.
- The existing plan document was preserved.

## Bootstrap result

- **Implemented:** Created the root Angular project with Angular CLI 22.3.2. The scaffold uses standalone components, routing, SCSS, strict TypeScript, and Angular SSR/static prerender support.
- **Implemented:** Created root `package.json` for `hola-espanol` and one npm lockfile, `package-lock.json`. The generated test runner is Vitest.
- **Implemented:** Recorded the tested toolchain in `.nvmrc`, `package.json`, and `docs/development/setup.md`.
- **Implemented:** Added setup instructions and this execution report.
- **Configured:** `.gitignore` excludes dependencies, generated builds, local environment files, and Firebase Emulator data/logs. `.env.example` is allowed if a future phase needs a non-secret template; none is currently required.
- **Configured:** OpenSpec 2.4.1 initialized `openspec/config.yaml` with the `spec-driven` schema using `--tools none`. No AI-tool integration files were written to the project.
- **Documented:** The OpenSpec CLI is not a project dependency. The pinned invocation for installing it when needed is in `docs/development/setup.md`.

## Versions and commands

| Item                           | Result                           |
| ------------------------------ | -------------------------------- |
| Node.js                        | 24.15.0                          |
| npm                            | 11.12.1                          |
| Angular CLI                    | 22.3.2                           |
| Angular framework packages     | 22.3.4                           |
| Angular build and SSR packages | 22.3.2                           |
| Package manager and lockfile   | npm 11.12.1; `package-lock.json` |
| OpenSpec initializer           | 2.4.1                            |

Use the following commands:

```bash
nvm use
npm ci
npm start
npm test
npm run build
```

## Exit gate results

- **Implemented — reproducible install:** `npm ci` completed successfully from `package-lock.json` (367 packages added; audit reported 0 vulnerabilities).
- **Implemented — application startup:** `npm start -- --host 127.0.0.1` started the Angular development server. A local request returned HTTP 200 with `text/html`.
- **Implemented — test command:** `npm test` passed: 1 test file, 2 tests.
- **Implemented — production build:** `npm run build` succeeded and reported 1 prerendered static route.
- **Configured — OpenSpec:** Project workspace is initialized. No feature specification/change was created in Phase 0.
- **Configured — generated artifacts:** `dist/` and local dependencies are ignored by Git.

## Deviations, limitations, and blockers

- The environment initially supplied Node.js `27.0.0-alpha.0.4.0`, which is not an Angular-supported LTS runtime. Node.js 24.15.0 was installed through the existing nvm installation and used for project generation and verification.
- Angular CLI 22.3.2 selected Vitest by default; that scaffold test runner was retained and verified.
- A transitive package emitted an npm deprecation warning during install. Installation and audit completed successfully; no Phase 0 blocker resulted.
- **Deferred:** ESLint/formatting policy, product architecture, application features, content pipeline, Firebase, Cloudflare deployment configuration, and all Stage 1 acceptance criteria.
- **Blocked:** None for the Phase 0 exit gate.
- **Approval gate:** Stage 1 requires explicit user approval after this report. It has not been started.

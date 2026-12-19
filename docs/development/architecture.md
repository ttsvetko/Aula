# Architecture overview

The app is a standalone Angular application. `core/` contains app-wide localization and synchronization utilities, `features/` contains lazy route components, and `content/` contains runtime-safe schemas and content visibility helpers. Build-only YAML and Markdown compilation lives under `scripts/content-compilation` and is not imported by the browser app.

The interface language (`bg` or `es`) is independent from the content mode (`es-only` or `es-bg`). Preferences are persisted in local storage only in the browser; prerendering uses safe defaults.

Authored learning content is validated and compiled into route-scoped JavaScript modules under `src/app/generated/content/`. The Angular prerender process loads the needed modules to render lessons, the course catalog, and dictionary pages into static HTML. Feature boundaries lazy-load those modules. A separate generated dictionary search index is loaded only by dictionary routes. The browser does not request JSON files for learning content.

The four primary learning destinations are Lessons (`/courses`), Dictionary, Flashcards, and Tests. Grammar and exercises appear in lesson context; Tests is a catalog filterable by CEFR level, with chili pepper icons showing difficulty from 1 to 5. Relevant tests are also linked from lessons. Settings and progress are in the secondary menu. Published course, lesson, and dictionary routes are prerendered; personal interaction routes use the client-rendered entry page. `dist/hola-espanol/browser` is the Cloudflare Pages deployment artifact.

Firebase is configured for a local emulator foundation; the app does not yet authenticate users or synchronize data. Stage 5 remains future work.

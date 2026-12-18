# Architecture overview

The app is a standalone Angular application. `core/` contains app-wide localization and synchronization utilities, `features/` contains lazy route components, and `content/` contains runtime schemas, visibility filtering, and the HTTP loader. Build-only content authoring code lives under `scripts/content-compilation` and is not imported by the browser app.

The interface language (`bg` or `es`) is stored independently from the content mode (`es-only` or `es-bg`). Preferences are persisted in local storage only in the browser; server rendering uses safe defaults. Content is compiled into a manifest and independently loadable JSON partitions under `public/data/`.

Routes for `/` and `/courses` are prerendered. Account and interaction routes are client rendered. `dist/hola-espanol/browser` is the Cloudflare Pages deployment artifact. Firebase is configured for a local emulator foundation; the app does not yet authenticate users or synchronize data.

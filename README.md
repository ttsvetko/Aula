# ¡Hola! Испански

An Angular application foundation for learning Spanish in Bulgarian. Stage 1 establishes the app shell, localization preferences, validated content pipeline, static hosting configuration, and Firebase security-rule foundation. Product curriculum and learning interactions are planned for later stages.

## Prerequisites

- Node.js 24.15.0 (`nvm use` reads `.nvmrc`)
- npm 11.12.1
- Java 21 for local Firestore emulator tests

## Install and run

```bash
nvm use
npm ci
npm start
```

## Validation

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run test:content
npm run test:rules
npm run content:validate
npm run build
```

The production static site is emitted to `dist/analog/public`; deploy that directory to Cloudflare Pages. Run `npm run preview:pages` to serve the generated output with Wrangler locally. See [development setup](docs/development/setup.md), [architecture](docs/development/architecture.md), and the [AnalogJS 3 migration report](docs/development/analogjs-3-migration-report.md) for architecture and verification details.

## OpenSpec

OpenSpec 2.4.1 is initialized in `openspec/` with the `spec-driven` schema. The completed Stage 1 change is archived under `openspec/changes/archive/` and its capabilities are in `openspec/specs/`.

The overarching product plan is kept as [architecture documentation](docs/architecture/MASTER_IMPLEMENTATION_PLAN_v2.9.md); OpenSpec contains the capability specs and implementation changes.

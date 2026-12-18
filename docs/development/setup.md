# Development setup

## Requirements

Use Node.js 24.15.0 and npm 11.12.1 as recorded in `.nvmrc` and `package.json`. Run `npm ci` to install the lockfile exactly. Java 21 is required to run the local Firestore emulator tests; GitHub Actions installs it automatically.

## Validation commands

```sh
npm run format:check
npm run lint
npm run typecheck
npm test
npm run test:content
npm run test:rules
npm run content:validate
npm run build
```

Run the app locally with `npm start`. The Firestore rules test uses only the `demo-hola-espanol` emulator project and does not connect to production Firebase.

## OpenSpec

The OpenSpec CLI is not a project dependency. The workspace uses the `spec-driven` schema. The Stage 1 foundation change and capability specifications are under `openspec/changes/stage-1-foundation`.

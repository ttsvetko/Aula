# Stage 1 foundation report

## Delivered

- Angular application shell with separate interface-language and learning-content preferences, localized navigation, lazy routes, and accessible not-found handling.
- Strict TypeScript and ESLint/Prettier tooling, reproducible npm lockfile, Node/npm version pins, and one GitHub Actions validation workflow.
- YAML and constrained Markdown content compiler with schema checks, safe media/link validation, deterministic partition output, manifest generation, and validate-only mode.
- Runtime content schemas, locale filtering, and lazy partition loader.
- Firestore owner-scoped rules, indexes configuration, explicit dynamic `FieldPath` helpers, and emulator security tests.
- Static Angular build configuration, Cloudflare Pages routing/headers, a custom 404 document, and generated-artifact validation.
- OpenSpec change `stage-1-foundation` with capability specifications.

## Validation status

Verified locally with Node.js 24.15.0 and npm 11.12.1:

- Formatting, lint, tools TypeScript check, Angular development build, production static build, content validation, and build-artifact invariants passed.
- Angular unit tests passed: 4 files, 11 tests. Content compiler tests passed.
- `npm audit` reported zero vulnerabilities after updating TypeScript-ESLint and applying scoped patched `glob`/`minimatch` overrides for Firebase CLI tooling.
- OpenSpec strict validation passed for all four archived Stage 1 capability specifications.
- Firestore emulator tests are configured in CI; local execution is blocked because Java is not installed in the current environment.

A live Cloudflare Pages preview, Firebase project, and Lumi account were not available for external verification. The local build is not evidence of deployed edge behavior. Cloudflare preview behavior, production Firebase rules/indexes and plan quotas, and Lumi free-plan/embed behavior remain blocked pending account access.

At the time of this report, the interactive shell, sample content pipeline, and deployment foundation are in place. Full A1 curriculum, production Firebase project configuration, authentication UX, offline sync, and learning features remain for later stages.

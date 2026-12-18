# Tasks

## Repository and application foundation

- [x] Confirm Angular 22.3.x APIs and package peers; add Material and Lucide only where used.
- [x] Organize core/shared/features/content modules and add lazy route families.
- [x] Add independent runtime interface-language and content-mode preferences, translation dictionaries, and Bulgarian visibility helpers.
- [x] Add accessible 404/application shell semantics and verify SSR-safe browser API boundaries.

## Content foundation

- [x] Add YAML 1.2 parser, schema validation, duplicate key/ID checks, canonical IDs, references, and source diagnostics.
- [x] Add AST-based Markdown directive parsing, grammar docs, typed blocks, raw HTML/URL validation, and Bulgarian visibility contract.
- [x] Add deterministic content compiler and generated public JSON layout.
- [x] Add lazy runtime manifest/partition loader with status, content-type, schema/version, and stale-content handling.
- [x] Add compiler/content unit tests and production bundle exclusion invariant.

## Static delivery

- [x] Configure static output and explicit public/client route rendering with the verified Angular 22.3.x SSR APIs.
- [x] Inspect generated output; document index entry points and supported prerender format.
- [x] Add standalone bilingual `404.html`, `_headers`, and explicit `_redirects` rules.
- [x] Add executable build artifact and route-family invariant checks.
- [x] Document Cloudflare Pages preview checks and external-account blockers.

## Firebase foundation

- [x] Add Firebase Emulator Suite configuration, Firestore rules, index overrides, and non-secret setup documentation.
- [x] Add owner isolation, field allowlists, canonical content ID validation, immutable test attempts, and exact attempt creation validation.
- [x] Add emulator rule tests and record execution as Blocked (missing Java); distinguish local emulator verification from live-project checks.

## CI, documentation, and review

- [x] Configure ESLint, Prettier checks, type checking, content checks, unit tests, production build, and invariant checks.
- [x] Add one GitHub Actions validation workflow with least-privilege permissions and no production secrets on untrusted PRs.
- [x] Write architecture, content-authoring, hosting/routing, Firebase, testing, and environment setup docs.
- [x] Review installed versions, dependency graph, generated artifacts, and OpenSpec spec alignment.
- [x] Run the local acceptance suite and record external verification status and deviations.

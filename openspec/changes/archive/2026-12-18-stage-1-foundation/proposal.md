# Proposal

## Why

The repository is a clean Angular scaffold without the boundaries, runtime localization, secure content pipeline, static delivery configuration, or backend rule foundations required by the approved product plan. Establishing and verifying these foundations now gives later learning and synchronization stages stable contracts without implementing their full features.

## What Changes

- Organize the application into core, shared, feature, and content boundaries, with a small accessible application shell and lazy client-only routes.
- Add runtime Bulgarian/Spanish interface strings and an independent Spanish-only/bilingual content visibility model.
- Add build-time YAML 1.2 schema validation and an AST-based Markdown compiler foundation, rejecting duplicate keys/IDs, unknown directives, raw HTML, and unsafe links.
- Add deterministic generated JSON output and a lazy, schema-validated runtime loader outside Angular feature bundles.
- Configure static Angular prerendering, Cloudflare Pages routing and headers, a standalone bilingual 404 page, and artifact invariant checks.
- Establish Firestore rules/index and Emulator Suite foundations without connecting a production project or adding paid services.
- Add one CI validation workflow, lint/type/content/test/build checks, and architecture/setup/security documentation.

## Capabilities

### New Capabilities

- `application-shell`: modular standalone Angular shell, lazy routes, and runtime localization/content-mode foundations.
- `content-pipeline`: validated source content compilation, typed blocks, deterministic public JSON, and safe lazy loading.
- `static-delivery`: static prerender behavior, Cloudflare route/security metadata, and build artifact invariants.
- `user-data-security`: Firebase configuration foundations and owner-scoped Firestore security rules.

### Modified Capabilities

None. The existing OpenSpec workspace contains no capability specs.

## Impact

Affected areas include Angular routes/configuration and styles, TypeScript tooling, `content/`, `public/data/`, build scripts, Firebase and Cloudflare configuration files, GitHub Actions, tests, OpenSpec, and project documentation. Add only Angular-compatible Material/Lucide UI packages and build/test tooling needed for these foundations. No production account, secret, paid service, Worker, Pages Function, or application feature is introduced.

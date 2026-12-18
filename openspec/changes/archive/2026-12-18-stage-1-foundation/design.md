# Design

## Scope and boundaries

Stage 1 establishes foundations only. Keep UI, learning-domain types, authoring/compiler code, local persistence, remote persistence, authentication, and external integrations in separate modules. Do not implement IndexedDB, sign-in flows, full content sets, a full lesson experience, sync, flashcard scheduling, H5P, or production deployment.

## Application and localization

- Use standalone Angular route components and lazy route imports. Public `/` is prerendered; explicit learner routes (`dashboard`, `progress`, `settings`, `flashcards`, `exercises`, `tests`) are client-rendered and get explicit Pages rewrites.
- Keep interface language (`bg` or `es`) separate from learning content mode (`es-only` or `es-bg`). Store them as independent preferences and expose a signal-based localization service and typed translation dictionaries.
- Model Bulgarian-bearing content with explicit metadata and central visibility helpers. Apply the same rule to nested Bulgarian blocks, `example.bg`, inline-gloss nodes, and transcripts/subtitles. Do not derive visibility from interface language.
- Use Angular Material components where they improve keyboard behavior and accessibility. Use tree-shakable `@lucide/angular` icons. Keep strings out of feature templates except translation keys.

## Content pipeline

- Keep authoring input under `content/`; compiler code and schemas are Node-only under `scripts/` and `src/app/content/models`. Generated JSON is written deterministically under `public/data/` and ignored from source control if generated during build; a small checked-in manifest may describe the empty published set.
- Parse with `yaml` in YAML 1.2 core mode and `uniqueKeys: true`; reject ambiguous YAML 1.1-like booleans (`yes`, `no`, `on`, `off`) when used as unquoted plain scalars by validating source tokens/AST nodes, not by changing valid quoted strings. Report file, line, column, identifier when known.
- Validate data with explicit Zod schemas and one canonical content-ID validator (`^[a-z0-9-]+$`). Track IDs across files to reject duplicates and validate references.
- Parse Markdown with Unified/remark AST plus remark-directive. Custom directives are AST nodes, never regex-extracted. Accept only documented leaf directives (`bg`, `example`, `vocabulary`, `grammar`, `note`, `warning`, `audio`) and explicitly supported ordinary Markdown. Reject unknown/nested/unclosed directives, raw HTML nodes, unsafe URL schemes, and unapproved embedded resources. Compile to typed JSON-safe nodes; no runtime HTML string generation.
- Runtime loading uses Angular `HttpClient` only when requested, validates status, JSON content type, schema version, and payload shape, and requests one partition at a time. No YAML/remark/compiler package is imported from browser code.

## Static delivery

- Convert the CLI scaffold to `outputMode: static`; use the installed Angular `ServerRoute`, `RenderMode`, and `PrerenderFallback` APIs. Prerender only manifest-published public routes. Keep all client-only routes explicit.
- Set prerender output format to `file` only if a production build confirms clean route files under the installed Angular 22.3.x builder. Document the generated `index.html`/`index.csr.html` behavior from the actual output.
- Cloudflare `_redirects` contains explicit base and nested client route rewrites to `/index.csr.html`; it contains no catch-all or public-route rewrites. A standalone `/404.html` is bilingual, noindex, and independent of application JavaScript.
- `_headers` applies conservative no-cache behavior to entry points/manifests, immutable caching only to fingerprinted assets, security headers without unverified external origins, and preview noindex rules. Live preview semantics remain external verification.
- A Node build-invariant script verifies required files, rewrite coverage, public-route precedence, prerender output, and absence of compiler/YAML packages in browser bundles.

## Firebase foundations

- Add `firebase.json`, `firestore.rules`, `firestore.indexes.json`, and emulator test configuration. Rules scope every path to `request.auth.uid == uid`, validate exact allowed fields, deny unknown paths, and deny test attempt updates with an explicit `allow update: if false` rule.
- Test attempt creation validates attempt identity, content version, required/allowed fields, and user ownership. IDs for content references use the canonical content regex; Firebase UIDs remain unrestricted strings.
- Disable indexing for large packed map fields until concrete queries exist. Keep required indexes empty unless a query justifies them.
- Use Emulator Suite tests independent of production credentials. Report emulator execution as blocked only if the local Java requirement is missing. Do not deploy rules or configure live credentials.

## CI and quality

One GitHub Actions workflow runs `npm ci`, formatting check, ESLint, TypeScript check, content validation/compile, Vitest, production build, and artifact checks. Pull requests do not receive production secrets. Do not add a Cloudflare deploy workflow in this foundation change; document GitHub Actions as the future single deployment authority and the requirement to disable Cloudflare Git builds.

## Key risks

- Cloudflare Pages redirect precedence, clean URL behavior, cache headers, and 404 status cannot be established by local artifacts alone; list these as external checks.
- Firebase rules and indexes can be validated locally with emulators, but live project/quota status remains unverified.
- The content compiler is a foundation, not a curriculum. Keep its schema deliberately small and versioned.

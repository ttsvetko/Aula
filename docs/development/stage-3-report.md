# Stage 3 — Learning interface

## Implemented

- Standalone lazy routes for the landing page, courses and course details, lessons, dictionary and vocabulary details, grammar topics, and the dashboard shell.
- Runtime JSON loading for published course, vocabulary, grammar, and lesson data through `public/data/`, with HTTP status, JSON media type, schema, partition version, and content ID checks.
- Runtime Bulgarian/Spanish interface localization, independent Spanish-only/bilingual content mode, local preference persistence, and consistent Bulgarian filtering for authored blocks, examples, inline glosses, translations, audio transcript metadata, and caption metadata.
- Replaceable accent-insensitive search abstraction; canonical terms remain unchanged.
- Build-time public route list generated from published content manifests and consumed by Angular prerender. The current sample prerenders 11 routes.
- Dashboard client rendering and explicit base plus wildcard rewrites for existing client-only route families. Public route families have no rewrite rules.
- Page titles, descriptions, canonical and Open Graph tags, robots directives, a generated sitemap, bundled Noto Sans font files, skip navigation, visible keyboard focus, and reduced-motion support.

## Verification

- `npm test` — 6 files, 15 tests passed.
- `npm run build` — passed; 11 public routes prerendered and build artifact invariants passed.
- Static artifact checks verify a heading and SEO metadata on each published prerendered route, route manifest coverage, sitemap presence, and redirect separation.

## Configuration and limitations

- No Stage 3 OpenSpec change was present in `openspec/changes`; implementation followed the explicit Stage 3 scope supplied in the task.
- The deployment domain is unknown. Canonical hrefs and sitemap URLs use the configurable `PUBLIC_SITE_ORIGIN`; it defaults to `https://hola-espanol.pages.dev` for local builds. Set the actual origin before publishing.
- UI/accessibility checks are static build-artifact assertions and unit coverage; no deployed browser or assistive-technology audit was run.
- Exercises, flashcards, Firebase synchronization, H5P embeds, and Stage 4 work remain deferred.

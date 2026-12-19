# v2.11 lesson-centric navigation and static content

## Why

The current application exposes grammar, exercises, and tests as separate route families and fetches published learning data from JSON files at runtime. The v2.11 plan changes the learning information architecture and requires published content to be delivered as prerendered pages, with a lazy JavaScript dictionary search index.

## Scope

- Limit primary learning navigation to Lessons, Dictionary, and Flashcards; move settings and progress to secondary access.
- Present grammar and practice in lesson context while preserving canonical authored content and learner progress.
- Compile authored content at build time into route-scoped generated JavaScript modules consumed during prerendering.
- Prerender all published public lesson and directly addressable dictionary pages, with content present in their HTML.
- Generate and lazy-load a compact JavaScript dictionary search index.
- Remove browser requests for learning-content JSON while preserving Firebase service traffic and local user data.
- Update route handling, Cloudflare artifacts, documentation, OpenSpec, and verification to match.

## Out of scope

- Stage 5 IndexedDB migration, authentication UX, Firestore synchronization, conflict resolution, or account deletion.
- Reauthoring the curriculum or changing learning content meaning.
- Cloudflare Pages Functions, Workers, or new paid services.

## Compatibility and migration

Retain existing canonical content IDs and local flashcard storage. Old standalone routes may redirect only when an appropriate lesson or canonical content target can be resolved. Do not introduce broad static-host rewrites or delete authored source. Generated JSON learning-content outputs are removed from the deployment artifact after generated modules and prerendered pages replace them.

## Acceptance

- The shell exposes exactly three primary learning destinations.
- Grammar and practice links are reachable in the relevant lesson context.
- Each published public lesson and dictionary item has a static page containing its authored content.
- Browser navigation makes no request for JSON learning content or manifests; Firebase/service requests are unaffected.
- Dictionary search index loads only on dictionary routes and is not included in the initial application bundle.
- Flashcard reviews and previously stored local tuples continue to work.
- Build invariants check route coverage, output artifacts, unknown routes, and the absence of learning-content JSON files.
- Relevant tests, typecheck, lint, production build, and measured bundle/output checks pass.

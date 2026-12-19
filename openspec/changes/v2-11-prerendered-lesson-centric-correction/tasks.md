## Stage 4 closeout

- [x] Fix strict TypeScript index-signature errors in the content compiler.
- [x] Run tools typecheck and Angular development build.
- [x] Run application tests.
- [x] Run production build and existing artifact invariants.

## Information architecture

- [x] Update the application shell to three primary learning destinations and compact secondary settings/progress access.
- [x] Integrate grammar references and explanations into lesson pages.
- [x] Integrate explicitly associated lesson exercises and tests/review entry points into lesson context.
- [x] Retain safe handling for legacy routes without adding broad rewrites.

## Build-time content and prerendering

- [x] Generate route-scoped JavaScript content modules from validated authored source.
- [x] Use generated modules during prerender; include full public content in generated HTML.
- [x] Generate and lazy-load a compact dictionary search-index JavaScript module.
- [x] Remove browser runtime JSON content loader and stop publishing learning-content JSON files.
- [x] Update route generation, sitemap, Cloudflare rules, and build artifact checks.

## Verification and documentation

- [x] Update runtime/content tests, OpenSpec specs, and developer documentation.
- [x] Verify all published lessons and dictionary entries have complete prerendered HTML.
- [x] Verify no learning-content JSON requests or deployed JSON content artifacts remain.
- [x] Verify dictionary index laziness and initial JS bundle boundary in build invariants; verify flashcard reveal, grade persistence, tuple restoration, and scheduling in component tests.
- [x] Measure compressed static output, prerendered HTML, initial bundles, and dictionary index size.
- [x] Run relevant tests, typecheck, lint, and production build; review route and 404 behavior.
- [ ] Record any external deployment checks as blocked until Cloudflare access is available.
- [ ] Stop before Stage 5 and report results for review.

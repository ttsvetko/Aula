# Repository audit for master plan v2.11

**Audit date:** 2026-12-19
**Scope:** Current repository evidence for Project Bootstrap and Stages 1–4, plus work required by the v2.11 pre-Stage 5 correction phase.
**Method:** Read-only inspection of committed documentation, OpenSpec records, source, generated public content, route configuration, and Git history. No tests or builds were run as part of this audit.
**Snapshot status:** The findings below are the initial audit snapshot. The follow-up section records implementation and verification completed afterward.

## Summary

Stages 1–3 have substantial implementation and recorded verification. Stage 4's feature code and report are present, but its OpenSpec task ledger leaves the final typecheck, application tests, and production build unchecked. Therefore Stage 4 is **implemented in scope but not fully verified/closed** by repository evidence.

The v2.11 corrections have not started. The app still has six learning/navigation links (courses, dictionary, grammar, flashcards, exercises, tests), separate grammar and exercise routes, and runtime JSON loading from `/data/`. The build compiler emits JSON manifests, entities, and partitions, and Cloudflare's published static tree contains these files. Existing public prerender routes are generated for lessons, dictionary entries, and grammar topics, but the page components load their content from JSON at runtime.

## Stage status

| Stage                                 | Repository evidence                                                                                                                                                                                                                                                                                                                                                   | Audit status                                                                                                         |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Project Bootstrap / Phase 0           | `docs/development/phase-0-report.md` records reproducible install, app startup, test command, and production build.                                                                                                                                                                                                                                                   | **Reported complete.** Historical report; not rerun in this audit.                                                   |
| Stage 1 — Foundation                  | `docs/development/stage-1-report.md`, archived OpenSpec change and capability specs, CI/configuration, content compiler, Firebase rules/emulator setup, static-delivery configuration. Report records local checks and explicitly identifies Java and external-service verification limits.                                                                           | **Implemented and reported locally verified, with external checks blocked/deferred.**                                |
| Stage 2 — Content foundation          | Content source exists under `content/`; compiler/schema implementation and content tests exist. No standalone Stage 2 report or Stage 2 OpenSpec change was found in the inspected repository. Stage 1 and Stage 3 reports also describe the content foundation.                                                                                                      | **Work evidenced; stage-specific acceptance/closure record missing.**                                                |
| Stage 3 — Learning interface          | `docs/development/stage-3-report.md` records 6 files/15 tests and a build with 11 prerendered routes. Routes/features, localization, search, SEO and content loader are present.                                                                                                                                                                                      | **Reported complete under the prior runtime-JSON architecture.** v2.11 supersedes key UX/content-delivery decisions. |
| Stage 4 — Exercises and flashcards    | `docs/development/stage-4-report.md`, source under `features/exercises`, `features/flashcards`, scheduler/codec, benchmark script, and OpenSpec change/tasks exist. Report records development build and benchmark, but says tests were not run and typecheck is blocked by TS4111 compiler errors. OpenSpec leaves typecheck, tests, and production build unchecked. | **Feature implementation present; acceptance gate incomplete. Do not mark Stage 4 fully closed yet.**                |
| Stage 5 — Persistence/synchronization | v2.11 places IndexedDB migration and sync work in Stage 5; current flashcards use localStorage. Stage 1 report says production authentication/synchronization is not implemented.                                                                                                                                                                                     | **Not started / deferred.**                                                                                          |

## Stage 4 detail

Implemented evidence:

- Exercises load authored entries and use deterministic normalized exact matching for scalar and ordered-array answers with authored explanations.
- Flashcards reveal vocabulary, accept review grades, schedule due dates, and store packed review tuples in localStorage.
- Scheduler and tuple codec have dedicated modules; a synthetic benchmark script and scope notes are present.

Known limits recorded in the Stage 4 report:

- Exercise UI is a text-response flow; choice, matching, ordering, and media-specific controls are absent.
- Local storage is a temporary Stage 4 bridge; IndexedDB migration and cloud sync are deferred to Stage 5.
- No application test result is recorded for Stage 4; typecheck is blocked by existing compiler TS4111 errors; production build remains unchecked in the OpenSpec task list.

**Conclusion:** If “completed Stage 4” means the scoped feature code is in place, yes. If it means acceptance and verification are complete, no: the ledger explicitly leaves those checks open. Resolve the compiler type errors, run the pending checks, and update the Stage 4 report/task status before treating the stage as closed. Specialized controls remain a documented limitation rather than an unmet Stage 4 requirement in its current proposal.

## v2.11 correction audit

| v2.11 requirement                                                                             | Current evidence                                                                                                                                                                                                       | Status                                                                                                                                 |
| --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Exactly three primary learning destinations: Уроци, Речник, Флашкарти                         | `src/app/app.html` still links to courses, dictionary, grammar, flashcards, exercises, and tests.                                                                                                                      | **Not implemented.**                                                                                                                   |
| Grammar integrated into lesson flow                                                           | Separate `/grammar` and `/grammar/:topicId` routes/components remain. Lesson component renders lesson blocks and does not visibly compose grammar topics.                                                              | **Not implemented.**                                                                                                                   |
| Exercises/tests reachable from lesson context                                                 | Exercises have standalone routes; tests are standalone placeholder routes. The lesson component has no visible exercise/test integration.                                                                              | **Not implemented.**                                                                                                                   |
| Secondary settings/profile area                                                               | Settings, dashboard and progress routes exist; inspect/update the shell as part of navigation correction.                                                                                                              | **Partial foundation; required compact secondary access not evidenced.**                                                               |
| Build-time content compilation and static HTML delivery without runtime content JSON requests | `content-loader.ts` uses Angular `HttpClient` for manifest, curriculum, vocabulary, grammar, exercise and lesson JSON. Compiler emits `public/data/*.json`; course/lesson/dictionary/grammar features call the loader. | **Not implemented.**                                                                                                                   |
| Published learning pages prerendered                                                          | `app.routes.server.ts` prerenders public route families and compiler-generated routes include current lessons, dictionary entries and grammar.                                                                         | **Partially implemented.** Prerendering exists, but content is populated via runtime JSON and route set must be reconciled with v2.11. |
| Lazy dictionary search index as JS module                                                     | Search abstraction exists; current dictionary content is loaded from JSON catalog. No generated lazy JS index was found.                                                                                               | **Not implemented / needs design and measurement.**                                                                                    |
| Update docs, tests, OpenSpec, artifact checks and performance measurements                    | Current docs/specs/build invariants codify JSON artifacts and old route families (for example `content-authoring.md`, `architecture.md`, `verify-build.mjs`, loader tests).                                            | **Not implemented.**                                                                                                                   |

## Remaining work, in order

1. **Close Stage 4 verification:** fix the reported TS4111 errors in the content compiler, then run typecheck, application tests, and production build; record exact commands/results and close the OpenSpec tasks only when they pass. Keep the synthetic benchmark claim bounded to its documented scope.
2. **Create a v2.11 OpenSpec change:** specify the navigation/lesson-flow and prerendered-content migration, with route and artifact acceptance criteria. The current Stage 4 OpenSpec change does not cover these changes.
3. **Implement the three-destination shell:** make Lessons encompass course/module selection; keep Dictionary and Flashcards as the other primary destinations; place settings/account/progress in a compact secondary area.
4. **Integrate lesson content:** attach grammar and exercise/test references to lesson flow, retaining canonical authored sources and safe compatibility routing only where needed.
5. **Replace runtime JSON learning-content loading:** compile route-scoped content for prerendering; generate static pages for published lessons and directly addressable dictionary entries; provide a compact lazy JavaScript dictionary search index; remove JSON content loader use from browser routes. Preserve Firebase service traffic and personal data behavior as v2.11 specifies.
6. **Migrate documentation and build verification:** update OpenSpec specs, content authoring and architecture docs, route/redirect rules, generated-artifact assertions, and tests so they enforce the new architecture rather than requiring old JSON outputs.
7. **Measure and verify the correction:** after implementation, run relevant tests/build and inspect generated output/network behavior, route coverage/404 handling, dictionary lazy loading, flashcards, local user state, compressed sizes and bundle budgets. Production Cloudflare/Firebase behavior remains a separate external verification item unless credentials/access are available.
8. **Only then consider Stage 5:** the v2.11 plan requires a separate explicit approval after the correction report.

## Current working-tree note

At audit time, the working tree contained the untracked v2.11 plan and deletion of `MASTER_IMPLEMENTATION_PLAN_v2.9.md`. The deleted file's document title says v2.10, despite its filename. This audit accompanies that plan replacement; no source implementation or user data was changed for this audit.

## Follow-up — v2.11 correction implementation

### Stage 4 closeout

Stage 4 is now verified and closed for its defined scope. The compiler's strict index-signature errors were fixed. `npm run typecheck`, `npm test` (7 files / 18 tests), `npm run test:content`, and `npm run build` all passed. The production build prerendered 8 public routes and passed the updated artifact checks. Specialized choice/matching/media controls remain outside the Stage 4 proposal's text-response scope; Stage 5 IndexedDB and synchronization work remain deferred.

### v2.11 correction result

- At the v2.11 correction closeout, the primary shell contained Lessons, Dictionary, and Flashcards; the user later approved Tests as a fourth primary destination. Settings and progress remain behind the secondary menu.
- Grammar topics referenced by a lesson are rendered in that lesson. Exercises and tests have explicit `lessonIds` source references and are shown in lesson context. The Tests catalog is implemented; formal test execution remains Stage 7 work.
- The compiler now creates separate lazy JavaScript modules for lessons, course data, grammar, exercises, tests, vocabulary, and a dictionary search index. Angular `PendingTasks` keeps SSR prerendering open until these modules resolve.
- Browser learning-content loading no longer uses `HttpClient`. Public manifests, catalogs, and partitions are no longer emitted as JSON. The existing `/data/media/` location is retained for static media.
- All authored lessons and vocabulary entries are represented in the generated route list and checked for prerendered HTML containing their authored titles/content. Legacy grammar redirects are exact; no wildcard route rewrite shadows public pages.
- The v2.11 build invariant check confirmed there were no JSON artifacts in the deployment tree, no content-loader JSON endpoints in JS, three primary destinations, all published lesson/dictionary routes, and no full dictionary search text in the initial JS entry scripts.
- Local static server checks returned 200 for a lesson and dictionary page, 301 for `/grammar/ser-identidad`, 200 for a client-only exercise path, and 404 for an unknown path. Cloudflare preview behavior was not tested.

Latest production artifact measurements for the current two-word sample corpus:

| Measure                           |                              Result |
| --------------------------------- | ----------------------------------: |
| Static deployment output          | 2,560,933 bytes; gzip 939,240 bytes |
| Prerendered HTML                  |    413,892 bytes; gzip 66,448 bytes |
| Total browser JavaScript          |                       863,498 bytes |
| Initial JavaScript                |   360,122 bytes; gzip 105,575 bytes |
| Generated dictionary search index |           143 bytes; gzip 140 bytes |

These index and size figures describe the tiny starter corpus and are not estimates for a complete A1 dictionary. The generated index is imported dynamically by dictionary routes; browser performance should be measured again as content grows.

The flashcard route and localStorage tuple implementation were preserved. New component tests verify reveal, grade, save, restore, and scheduling with the generated vocabulary contract.

### Remaining work and limits

- **Stage 5 remains not started:** IndexedDB migration, authentication UX, Firestore synchronization, conflict handling, and related personal-data flows still require explicit approval after this correction review.
- **Stage 7 remains future work:** formal test attempt/evaluation behavior is not implemented; the current catalog and lesson links provide test discovery only.
- **External hosting verification remains blocked:** no Cloudflare preview credentials or deployed site access were available for checking edge behavior, cache headers, CSP, or production 404/redirect handling.
- `npm run format:check` still reports style issues in numerous untouched baseline files and in the user-authored v2.11 plan. All implementation files changed for this correction were checked with Prettier individually; no repository-wide formatting sweep was performed.

## Follow-up — Tests catalog amendment

The user approved Tests as a fourth top-level destination after the v2.11 correction. The application now has a Tests catalog with CEFR filters (A1, A2, B1, B2, C1, C2), a test detail view, and required `spiceLevel` ratings from 1 to 5. The UI shows one 🌶️ per point and exposes a localized text label for screen readers. Tests stay linked from lessons when associated. Formal test execution, immutable attempts, and progress history remain Stage 7 work.

Verification for this amendment passed: `npm run test:content` (1 test), `npm test` (8 files / 21 tests), `npm run lint`, `npx tsc --noEmit -p tsconfig.tools.json`, and `npm run build`. The production build prerendered 8 static routes, validated all 8 public content routes, checked test difficulty bounds and four primary navigation links, and completed its artifact invariants. Its output was 2,577,518 bytes (943,783 gzip); initial JavaScript was 360,611 bytes (105,778 gzip). The development Angular build was interrupted and is not included in this verification result.

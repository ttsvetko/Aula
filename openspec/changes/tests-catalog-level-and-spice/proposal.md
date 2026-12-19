# Top-level Tests catalog with CEFR level and chili difficulty

## Why

Learners need a direct way to browse available tests, choose a CEFR level, and understand relative difficulty before opening a test.

## Scope

- Add Tests as the fourth primary navigation destination.
- Replace the test placeholder route with a generated-content catalog and test detail view.
- Filter tests by CEFR levels A1, A2, B1, B2, C1, and C2.
- Require a difficulty rating from 1 to 5 and display one 🌶️ per point with an accessible text label.
- Keep relevant test links within associated lessons.
- Update the master plan, application-shell specification, localization, authoring schema, build checks, and tests.

## Out of scope

- Formal test execution, immutable attempt records, scoring history, or progress analytics; those remain Stage 7.
- Changes to exercise evaluation or flashcard persistence.

## Acceptance

- Primary navigation contains Lessons, Dictionary, Flashcards, and Tests.
- The Tests catalog loads generated test content without runtime JSON requests and filters by all six CEFR levels.
- Each catalog/detail entry shows its CEFR level and 1–5 chili difficulty, with a matching accessible name.
- Every authored test validates a required `spiceLevel` integer from 1 through 5.
- Existing lesson test links continue to resolve, and existing tests remain discoverable in the catalog.

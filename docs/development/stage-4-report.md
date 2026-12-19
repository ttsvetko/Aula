# Stage 4 — Exercises and flashcards

## Implemented

- Exercise route renders published exercise entries and supports deterministic answer checking with immediate explanations.
- Evaluation uses normalized exact matching for scalar answers and ordered exact matching for arrays. No remote or paid evaluator is used.
- Flashcard route presents published vocabulary, reveals translations/examples, accepts review grades, and persists review tuples in browser local storage.
- SM-2-inspired scheduler and versioned packed tuple codec are implemented in `src/app/features/flashcards/`.
- `npm run benchmark:flashcards` measures UTF-8 JSON size plus pack/unpack time for verbose and packed synthetic datasets, including registry metadata and tombstones.

## Algorithm and codec

Grades 0–2 are failures: repetitions reset to zero, lapse count increases, and the next interval is one day. Grades 3–5 pass: intervals are 1 day, then 6 days, then rounded prior interval × ease. Ease starts at 2.5 and changes by `0.1 - (5 - grade) × (0.08 + (5 - grade) × 0.02)`, with a floor of 1.3. Mastery is 0 after a failure, 1 after a pass, and 2 after five consecutive passes where the current grade is at least 4. State 3 is reserved and never assigned by reviews. Due dates use UTC epoch days.

Tuple v1 is `[version, cardType, mastery, ease×100, intervalDays, repetitions, lapses, dueEpochDay, lastReviewAtMs, lastGrade]`; null review time and grade are encoded as `0` and `-1`. The codec validates tuple length, version, finite values, and numeric bounds.

## Limits

- Exercise rendering currently accepts a response in a text field. The evaluator supports exact scalar and ordered-array answer keys, but dedicated choice, matching, ordering, and media interaction controls are not yet authored.
- Flashcard state is stored in local storage as a Stage 4 bridge; IndexedDB migration and sync are Stage 5 work.
- The benchmark is synthetic and excludes Firestore indexes/storage overhead. Run it with `npm run benchmark:flashcards`; measurements are environment-dependent and are not a compression or capacity guarantee.

## Verification

- `npx ng build --configuration development` passed; 11 static routes prerendered.
- `npm run benchmark:flashcards` measured 1,000 cards and 20 tombstones: verbose JSON 196,308 UTF-8 bytes; packed JSON 80,908 bytes; average pack 0.074 ms and unpack 0.183 ms per 1,000-card pass in this environment. This is a measured synthetic comparison, not a Firestore document capacity guarantee.
- `npm run typecheck` passed after fixing TS4111 index-signature accesses in `scripts/content-compilation/compiler.ts`.
- `npm test` passed: 7 test files, 18 tests, including flashcard reveal, review persistence, tuple restoration, and scheduling.
- `npm run build` passed; 11 static routes prerendered and build artifact invariants passed.

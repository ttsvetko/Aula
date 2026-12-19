**¡Hola! Испански — MASTER IMPLEMENTATION PLAN v2.11**

**Status:** Architecture update for an existing implementation; Stages 1–4 are reported as completed by the user; perform a focused audit and corrective work before Stage 5

**Version:** 2.11 (simplified navigation, lesson-centric grammar/exercises/tests, and fully prerendered content without runtime JSON files)

**Product:** ¡Hola! Испански

**Initial curriculum:** CEFR A1

**Future curriculum:** A2–C2

**Primary UI languages:** Bulgarian and Spanish

**Hosting:** Cloudflare Pages

**Backend services:** Firebase Authentication and Cloud Firestore

**Development methodology:** OpenSpec

**Execution policy:** Preserve completed Stages 1–4; audit the current repository; implement the v2.11 corrective changes; stop for review before Stage 5

**0. Mission, role and execution constraints**

You are a senior software architect and implementation engineer responsible for building **¡Hola! Испански**, a structured Spanish-learning platform for Bulgarian-speaking learners.

Build a production-quality application with:

- Static-first architecture.
- Local-first learning experience.
- Optional cloud synchronization.
- Low operational costs.
- Strong security and privacy.
- Extensible content architecture.
- Reliable offline behavior.

Prioritize:

1. Correctness and data integrity.
2. Security and privacy.
3. Maintainability.
4. Accessibility and usability.
5. Performance.
6. Cost efficiency.
7. Extensibility.

**Mandatory execution rules**

1. This is a continuation of an existing implementation. The user reports that Stages 1, 2, 3 and 4 have already been executed; Stage 5 has not yet started.
2. Do not restart Project Bootstrap, Phase 0, or Stages 1–4. Inspect the repository and current implementation to establish what is actually complete.
3. Preserve existing work, local changes, user data, content files, tests and configuration. Never overwrite or discard work merely to match this document.
4. Before Stage 5, perform the dedicated **Pre-Stage 5 v2.11 Correction Phase** defined in Section 0.1. It covers the simplified information architecture and the change to fully prerendered learning content without runtime JSON file requests.
5. The user’s report that Stages 1–4 are complete is context, not proof. Verify current implementation and report discrepancies without silently reimplementing completed work.
6. Do not begin Stage 5 until the v2.11 corrective changes pass their acceptance checks and the user explicitly approves proceeding.
7. Verify framework APIs against installed versions and official documentation.
8. Never invent APIs, configuration options, platform guarantees or third-party capabilities.
9. Do not introduce paid services, paid APIs, Cloudflare Workers, Pages Functions or Firebase Cloud Functions without explicit approval.
10. Do not silently change architectural decisions beyond the explicit v2.11 changes in this document.
11. Document unresolved decisions, migration risks and deviations.
12. Do not report a feature as implemented unless its acceptance criteria and relevant tests pass.
13. Distinguish implemented, configured, documented, deferred and blocked work.

If requirements conflict with the current repository, explain the conflict and propose the smallest safe migration before implementation.

After the Pre-Stage 5 v2.11 Correction Phase, stop and provide a detailed report. Do not start Stage 5 until the user explicitly approves it.

**0.1. Current execution order: Audit → v2.11 corrections → verification → stop → Stage 5**

The user has already executed Stages 1–4 and wants the following corrections before continuing to Stage 5.

### Step 1 — Repository and completed-stage audit (read-only)

Inspect the existing repository, current branch and working tree. Identify:
- Actual Angular and dependency versions.
- Existing routes, navigation components and route guards.
- Existing content authoring and compilation pipeline.
- Whether generated JSON files are currently emitted or fetched at runtime.
- Existing prerendered routes and Cloudflare Pages artifacts.
- Existing lesson, grammar, exercise, test, dictionary and flashcard implementations.
- Existing OpenSpec specifications and change history.
- Existing tests, build scripts and performance budgets.
- Any uncommitted changes or user data that must be preserved.

Create a factual mapping of current implementation against Stages 1–4. Do not assume the stages are complete merely because the user reports they were executed; equally, do not redo working functionality.

### Step 2 — Pre-Stage 5 v2.11 Correction Phase

Implement only these approved product and architecture corrections:

1. Use four primary learning destinations: **Уроци (Lessons), Речник (Dictionary), Флашкарти (Flashcards), Тестове (Tests)**. The user later approved Tests as a top-level test catalog; this supersedes the earlier three-destination limit.
2. Integrate grammar topics into lessons. Remove the standalone grammar destination from the primary navigation and do not create a separate grammar learning section.
3. Integrate exercises into the relevant lessons or lesson review sections. Provide a separate Tests catalog as the fourth primary destination, and retain links to associated tests from lessons.
4. Keep settings, account, privacy and optional progress information accessible through a compact secondary/profile/settings area, not as competing primary learning destinations.
5. Replace runtime JSON-file content delivery with build-time content compilation and static prerendering of all published public learning content.
6. Remove runtime fetch/XHR requests for JSON content manifests, lesson data, grammar data, exercises, tests and dictionary records.
7. Preserve IndexedDB, Firebase Authentication, Firestore synchronization and other personal-data functionality. The no-runtime-JSON rule applies to published learning content files, not to the internal network protocol used by Firebase SDKs or other necessary service APIs.
8. Preserve all existing content and user data. Migrate routes and content references safely, including redirects only where appropriate and without broad rewrites that shadow static files.
9. Update tests, documentation, OpenSpec specifications and acceptance criteria to reflect the new architecture.

Do not begin Stage 5 persistence/synchronization work during this correction phase, except for minimal compatibility changes strictly required to keep already completed Stage 4 functionality working.

### Step 3 — Verification

Run the relevant existing and new tests. Verify:
- Primary navigation contains only the three required destinations.
- Grammar is accessible within lessons, not through a standalone primary section.
- Exercises and tests are accessible from their lessons.
- Every published public lesson and dictionary entry intended to be directly accessible has a prerendered static page.
- No published learning-content JSON files are fetched at runtime.
- No runtime JSON manifest or content partition requests remain.
- Dictionary search works with its lazy-loaded JavaScript search index.
- Existing flashcard functionality still works.
- Existing local progress and user data remain intact.
- Build output, compressed transfer sizes and initial JavaScript bundle sizes are measured and reported.
- Cloudflare route behavior remains correct, including 404 handling and no accidental route shadowing.

Do not claim zero network loading: static HTML pages, JavaScript chunks, styles, fonts and media still load as needed. The requirement is that learning content is available through prerendered HTML and that no runtime JSON content files are requested.

### Step 4 — Stop and report

After the v2.11 corrections and their verification, stop. Provide the correction report described in Section 30. Do not start Stage 5 until the user explicitly approves it.

**0.2. Scope boundary**

This v2.11 correction phase is not a re-run of Stages 1–4 and is not Stage 5. It is a targeted architecture and UX correction to the existing implementation. Keep the existing completed functionality wherever possible. Stage 5 remains the next planned phase and requires explicit approval after the correction report.

**1. Product definition**

Build **¡Hola! Испански**, a Spanish-learning platform for Bulgarian-speaking learners.

The initial curriculum targets CEFR A1. The architecture must support future levels A2, B1, B2, C1 and C2 without requiring a redesign.

**Product goals**

- Structured Spanish learning.
- Clear Bulgarian grammar explanations.
- Contextual vocabulary learning.
- Reading, writing, listening and grammar practice.
- Reusable exercises and formal tests.
- Spaced-repetition flashcards.
- Learning progress tracking.
- Responsive desktop and mobile experience.
- Offline learning.
- Optional account and multi-device synchronization.

**Product principles**

- Content quality is more important than content quantity.
- Learning content is version-controlled in Git.
- User progress is stored locally first.
- Cloud synchronization is optional.
- The application remains useful without an account.
- No advertising.
- No unnecessary tracking.
- No artificial gamification, streaks or leaderboards.
- No mandatory AI API or paid service.
- Accessibility is a core requirement.

**2. Technology and architectural baseline**

Use the latest stable versions available at implementation time. Pin dependencies and document the exact versions used.

￼

**Framework requirements**

- TypeScript strict mode.
- Standalone components.
- Lazy-loaded feature routes.
- Angular-supported lifecycle and rendering APIs.
- No unnecessary dependencies.
- No direct DOM manipulation unless necessary.
- Browser-only APIs must not execute during prerendering.
- No mandatory custom application backend.

Use Angular Material where it improves consistency and accessibility. Use Lucide icons consistently.

**Explicit restrictions**

- Do not use @angular/localize for runtime language selection.
- Do not generate separate /bg/ and /es/ application builds.
- Do not use Google Fonts CDN.
- Bundle locally licensed fonts when needed.
- Do not introduce an external runtime translation service.

The interface language must be switchable at runtime without rebuilding the application.

**Development tooling**

Inspect existing tooling before introducing alternatives.

Preserve working repository tools unless there is a concrete technical reason to change them.

If the repository is new, choose and document compatible tools:

- ESLint for linting.
- Prettier for formatting.
- Angular-supported unit testing.
- Vitest only if compatibility with the installed Angular version and project setup is verified.
- Otherwise use the Angular-supported default test runner, such as the configured Jasmine/Karma stack.

Do not install multiple competing test runners or formatters.

**3. Application structure and boundaries**

Use a modular architecture.

Suggested structure:

src/

 app/

   core/

     auth/

     configuration/

     persistence/

     synchronization/

     routing/

     services/



   shared/

     components/

     directives/

     pipes/

     models/



   features/

     dashboard/

     courses/

     lessons/

     dictionary/

     grammar/

     flashcards/

     exercises/

     tests/

     progress/

     settings/



   content/

     loaders/

     models/



 assets/

   images/

   fonts/



public/

 data/

   manifests/

   curriculum/

   dictionary/

   grammar/

   exercises/

   tests/

   h5p/

   media/



content/

 curriculum/

 dictionary/

 grammar/

 exercises/

 tests/

 h5p/

 media/



scripts/

 content-validation/

 content-compilation/

 build-validation/

 performance/



openspec/

 specs/

 changes/



docs/

 architecture/

 development/

 deployment/

 operations/

Adjust the exact structure if the existing repository has a better established convention. Document deviations.

**Architectural boundaries**

Keep these areas independent:

1. Presentation.
2. Learning domain logic.
3. Content authoring and compilation.
4. Local persistence.
5. Remote persistence and synchronization.
6. Authentication.
7. External integrations.

Do not put Firestore logic in UI components.

Do not make content files depend on Angular components.

Do not couple the content compiler to browser runtime code.

**Static learning-content delivery — no runtime JSON files**

All published public learning content must be compiled at build time and prerendered into static HTML pages. The browser must not fetch JSON files to obtain lesson, grammar, exercise, test, course or dictionary content.

The content compiler may use typed intermediate representations internally during the build. These intermediate representations must not be emitted as runtime JSON content files.

Required architecture:

- Authoring source remains YAML 1.2 + Markdown in Git.
- Build-time compiler parses and validates source content.
- The compiler creates typed content models and validated render trees.
- Angular prerender/SSG generates complete HTML for every published public content route.
- The HTML must contain the meaningful learning content before client JavaScript executes.
- Use ordinary static page navigation for public content routes where necessary to avoid runtime content-data requests.
- If client-side navigation is retained, it must use generated, route-scoped JavaScript modules or another verified non-JSON mechanism. Do not place the entire curriculum or dictionary into the initial application bundle.
- No runtime fetch(), HttpClient, XMLHttpRequest or equivalent request may load a JSON content manifest, JSON lesson, JSON grammar topic, JSON exercise, JSON test or JSON dictionary partition.
- Do not emit public/data/ JSON content partitions for browser consumption.
- Keep YAML parsers, Markdown parsers, schemas and content compiler dependencies build-time only.
- Cache generated HTML and fingerprinted assets using appropriate static hosting rules.

A compact dictionary search index may be generated as a separate JavaScript module and lazy-loaded only when the dictionary is opened. It must not be a JSON file. Keep the index compact, measure its compressed size and avoid loading it on the initial page.

Firebase and other service SDKs may still use their own network protocols. The no-runtime-JSON restriction is specifically about learning-content files and content manifests, not a prohibition on all network communication or JSON serialization inside application services.

Do not claim that prerendering eliminates all loading. Static HTML, JavaScript, CSS, fonts, images, audio and other media may still be requested. The requirement is that the learning content itself is already present in generated HTML and no runtime JSON content files are requested.

**4. Languages and localization**

Support two interface languages:

- Bulgarian.
- Spanish.

Spanish is the language being learned. Bulgarian is the primary explanation language.

**Interface language**

The user can change the application interface language at runtime.

Externalize all interface strings.

Do not hardcode user-facing strings in feature components.

**Learning content modes**

Support two independent content modes:

1. Spanish-only.
2. Spanish + Bulgarian explanations.

The interface language and learning content mode must be independent.

Examples:

- Bulgarian interface + Spanish-only lesson.
- Bulgarian interface + bilingual lesson.
- Spanish interface + Spanish-only lesson.
- Spanish interface + bilingual lesson.

**Content visibility**

Use explicit content-language metadata.

Spanish-only mode must hide Bulgarian explanation blocks without hiding Spanish learning material.

Bilingual mode displays both.

Do not infer language visibility from interface language.

Apply the same language-visibility rules to:

- bg blocks.
- [example.bg](https://example.bg/) fields.
- Inline Bulgarian glosses.
- Bulgarian audio transcripts.
- Bulgarian captions and subtitles.
- Any future Bulgarian-specific content block.

A Spanish-only mode must not accidentally expose Bulgarian explanatory text through nested blocks, audio metadata or alternate renderers.

**Language quality**

- Correct Spanish accents and punctuation.
- Natural Bulgarian explanations.
- Consistent grammar terminology.
- Unicode-safe content processing.
- Locale-aware sorting and search.

**5. Curriculum and learning domain**

The initial release focuses on A1.

The domain model must support all CEFR levels from A1 through C2.

**Curriculum hierarchy**

CEFR Level

 └── Course

      └── Module

           └── Lesson

                ├── Objectives

                ├── Vocabulary

                ├── Grammar

                ├── Examples

                ├── Exercises

                ├── Reading

                ├── Listening

                └── Review

Every lesson must have measurable learning objectives.

A lesson may contain different combinations of learning blocks. Do not require every lesson to have the same structure.

**Lesson content**

Support:

- Introduction.
- Learning objectives.
- Explanations.
- Examples.
- Vocabulary.
- Grammar references.
- Guided practice.
- Independent exercises.
- Review.
- Completion metadata.

**6. Content authoring, YAML and Markdown security**

Use YAML 1.2 as the structured authoring format and Markdown for prose. Compile the source at build time into typed render models and prerendered static HTML; do not generate runtime JSON content files.

Content lives in Git, not Firestore.

**YAML requirements**

Use a YAML 1.2-compliant parser and schema validation.

Explicitly require:

- uniqueKeys: true or the parser’s verified equivalent.
- Duplicate mapping-key rejection.
- Duplicate content-ID rejection.
- Explicit schema validation.
- YAML 1.2 scalar behavior.
- Rejection or explicit quoting of ambiguous values.

Do not allow YAML 1.1 implicit boolean behavior to silently convert values such as:

enabled: yes

visible: no

mode: on

Use explicit booleans:

enabled: true

visible: false

If the parser supports configurable schemas, select one that implements the required YAML 1.2 behavior.

Validation errors must include:

- File path.
- Line number.
- Column number.
- Error description.
- Relevant content identifier, when available.

**Content IDs**

Use one canonical content identifier policy:

^[a-z0-9-]+$

Apply it consistently to content IDs and content references.

IDs must be stable and must not be generated randomly during compilation.

This regex applies to content IDs only. Do not force Firebase UIDs, device UUIDs or other external identifiers into this format.

**Content compilation**

YAML + Markdown

      \|

      v

YAML 1.2 parsing

      \|

      v

Schema validation

      \|

      v

Markdown AST parsing

      \|

      v

Directive validation

      \|

      v

HTML/security validation

      \|

      v

Typed ContentBlock[]

      \|

      v

Generated JSON

      \|

      v

public/data/

The build pipeline must be deterministic.

Generated HTML and generated JavaScript search-index artifacts must never be manually edited. Do not emit JSON content files for runtime consumption.

**Markdown AST and custom directives**

Use an AST-based Markdown parser.

Do not parse Markdown directives using regular expressions.

Define a documented grammar for every supported custom directive.

Unknown directives must fail compilation.

Example conceptual syntax:

\# Lesson title



Spanish explanation.



:::bg

Обяснение на български.



\*\*Удебелен текст\*\* и списък:



\- Първа точка.

\- Втора точка.

:::



:::example

es: "Me llamo Ana."

bg: "Казвам се Ана."

:::



:::vocabulary

word: casa

:::



:::grammar

topic: definite-articles

:::



:::audio

src: /media/greetings.mp3

transcript:

 es: "Buenos días."

 bg: "Добро утро."

:::

**Structured directive value rule:** For directives that accept key/value fields (such as :::example and :::audio), parse their body as a strict YAML 1.2 subset. Values containing colons (:), quotes, or inline constructs like {{bg:...}} MUST be quoted (or use block scalars | / >), avoiding ambiguous parsing.

The exact syntax may be adjusted to the chosen parser, but it must be formally documented and unambiguous.

**Directive nesting rules**

Define and enforce the following rules:

1. :::bg may contain ordinary Markdown syntax, including paragraphs, emphasis, lists and links.
2. :::bg may not contain another :::bg block.
3. Custom directive nesting is forbidden by default.
4. A directive may contain structured fields only where its schema explicitly permits them.
5. Unknown nested directives must fail compilation.
6. Unclosed directives must fail compilation with line and column diagnostics.
7. Closing delimiters must match their opening directive.
8. The parser must not silently reinterpret malformed directives as ordinary text.

If a future content requirement needs nested blocks, introduce a separately specified and tested grammar rather than weakening the default rules.

**Inline Bulgarian glosses**

If short Bulgarian glosses are needed inside Spanish examples, define an explicit inline AST construct.

Example conceptual syntax:

Me llamo {{bg:казвам се}} Ana.

Requirements:

- The inline construct must be parsed by the Markdown AST pipeline.
- It must not be implemented through a browser-side regular expression.
- It must compile into a typed inline node.
- It must be rendered only in bilingual content mode.
- It must be completely omitted in Spanish-only mode.
- It must not allow arbitrary HTML.

If inline glosses are not required in the initial content set, keep the parser capability documented but do not implement unnecessary complexity in Stage 1.

**Typed content blocks**

Support typed blocks such as:

- paragraph
- heading
- list
- quote
- example
- vocabulary
- grammar
- note
- warning
- table
- image
- audio
- exercise
- h5p reference
- bg (Bulgarian explanation)

The Bulgarian explanation block must be explicitly identifiable:

interface BulgarianExplanationBlock {

 type: 'bg';

 content: MarkdownNode[];

}

The exact type may use the parser’s AST representation.

The runtime renderer must respect the selected content mode.

For structured examples:

interface ExampleBlock {

 type: 'example';

 es: string;

 bg?: string;

}

For audio transcripts, use explicit language metadata rather than an untyped string.

**Raw HTML prohibition**

Raw HTML inside authored Markdown is forbidden.

Specifically reject:

- \<script>
- \<iframe>
- \<audio>
- \<video>
- arbitrary \<div> or other HTML elements
- inline event handlers such as onclick
- javascript: URLs
- unapproved embedded resources
- arbitrary HTML attributes

Do not rely on browser rendering to make untrusted HTML safe.

If limited HTML support is ever required, it must be separately approved, parsed and sanitized using a strict allowlist. The default policy is no raw HTML.

Generate HTML only through trusted application components and validated content blocks.

**Browser bundle**

The YAML parser, content compiler and authoring-time validation dependencies must remain build-time dependencies.

They must not appear in the browser bundle.

Add a build check that detects accidental inclusion of the YAML parser or content compilation packages in production JavaScript chunks.

**7. Dictionary and vocabulary**

Create a searchable Spanish dictionary.

Each vocabulary entry supports:

- Stable identifier.
- Spanish word or expression.
- Bulgarian translation.
- Optional English translation.
- Part of speech.
- Gender.
- Plural form.
- Pronunciation.
- Example sentences.
- Bulgarian explanations.
- CEFR level.
- Category/topic.
- Related words.
- Synonyms and antonyms where appropriate.
- Irregular forms.
- Optional audio reference.

**Features**

- Search by Spanish.
- Search by Bulgarian.
- Accent-insensitive matching.
- CEFR filtering.
- Category filtering.
- Part-of-speech filtering.
- Word detail view.
- Related words.
- Add to flashcards.
- Mark as known.
- View learning status.

Accent-insensitive search must not modify the canonical stored word.

For example, corazon should be able to find corazón.

**Custom vocabulary and cards**

The data model must distinguish:

- Built-in curriculum vocabulary.
- User-created vocabulary.
- User-created flashcards.
- User notes attached to vocabulary.

Custom content must have stable identifiers and explicit ownership.

Deleting a custom card or note must create a synchronization tombstone, not merely remove the local record.

See Sections 14 and 15.

**Known-word behavior**

Marking a word as known is different from mastering it through flashcard reviews.

Manual known status must:

- Be stored separately.
- Be visible in the UI.
- Preserve previous review history.
- Not silently erase scheduling data.
- Support returning the word to active study.

Define exactly how known words affect statistics.

**8. Grammar knowledge embedded in lessons**

Grammar is part of the lesson learning experience, not a separate primary navigation destination or independent grammar course.

Create structured grammar topic data as reusable authoring/build-time content. Each grammar topic must be attached to one or more relevant lessons and rendered inside those lessons. A topic may be referenced by multiple lessons without duplicating its canonical source.

Each grammar topic supports:

Each grammar topic supports:

- Stable identifier.
- Spanish title.
- Bulgarian title.
- CEFR level.
- Explanation.
- Rules.
- Examples.
- Exceptions.
- Common mistakes.
- Related vocabulary.
- Related lessons.
- Related exercises.
- Related grammar topics.

Grammar topic detail pages may exist only when they materially improve learning or SEO and are linked from lessons. They must not create a separate top-level grammar section or primary navigation item.

Categories include:

- Nouns.
- Articles.
- Gender and number.
- Adjectives.
- Pronouns.
- Verbs.
- Verb tenses.
- Prepositions.
- Adverbs.
- Sentence structure.
- Questions.
- Negation.
- Conjunctions.

Allow a grammar topic to belong to multiple categories.

**9. Exercises, lesson reviews and immutable test attempts**

Exercises are part of the lesson flow and must be reachable from relevant lessons or review sections. Tests must be reachable both from the primary Tests catalog and from relevant lessons.

Support reusable exercise types:

- Single choice.
- Multiple choice.
- True/false.
- Fill in the blank.
- Matching.
- Sentence ordering.
- Translation.
- Text input.
- Error correction.
- Reading comprehension.
- Listening comprehension.

Every exercise must have:

- Stable identifier.
- Exercise type.
- CEFR level.
- Instructions.
- Content.
- Expected answer or evaluation criteria.
- Explanation.
- Optional hints.
- Related vocabulary and grammar references.

Use deterministic evaluation wherever possible.

Do not require a paid AI API for exercise evaluation.

**Formal tests**

Support:

- Test identifier.
- CEFR level.
- Difficulty rating from 1 to 5, represented by that many chili pepper (🌶️) icons and an accessible text label.
- Questions.
- Scoring rules.
- Pass threshold.
- Optional time limit.
- Attempt history.
- Result summary.

Each test attempt must preserve the content version used when the attempt was created.

Use an immutable attempt model.

Once a test attempt is created, it must not be editable through normal client updates.

**Firestore testAttempts contract**

Firestore Security Rules must explicitly reject updates to immutable attempts:

allow update: if false;

The exact rule must be scoped correctly to testAttempts.

The create rule must validate:

- The authenticated user owns the parent account.
- The document ID matches request.resource.data.attemptId.
- attemptId is a non-empty valid string.
- contentVersion is present and non-empty.
- contentVersion follows the application’s documented version format.
- Required attempt fields are present.
- The document contains no unexpected fields.
- The attempt’s ownership and identity cannot be spoofed.

Conceptual example:

allow create: if request.auth != null

 && request.auth.uid == uid

 && request.resource.data.attemptId == attemptId

 && request.resource.data.contentVersion is string

 && request.resource.data.contentVersion.size() > 0;

This is only a minimum conceptual example. Implement the complete field validation against the actual attempt schema.

Allow owner-authorized deletion only if required by the documented GDPR deletion process.

Do not allow client updates.

Test the actual rules with the Firebase Emulator Suite.

**10. Flashcards and spaced repetition**

Implement a transparent SM-2-inspired scheduling algorithm.

Do not claim strict equivalence to original SM-2 unless verified against its specification.

**Internal review grades**

￼

Document the exact scheduling algorithm.

**Card state**

Each card supports:

- Card type.
- Mastery state.
- Ease factor.
- Interval.
- Repetition count.
- Lapse count.
- Due epoch day.
- Last review timestamp.
- Last grade (0–5, stored as g in the packed tuple).
- Last update metadata.

**Mastery states**

￼

Define the exact threshold for state 2.

State 3 must not be confused with review mastery.

Document how every review grade changes the state.

Marking a card as known must preserve historical review data unless the user explicitly resets it.

**11. IndexedDB and local-first persistence**

IndexedDB is the authoritative local persistence layer.

The application must remain usable without an account or internet connection.

Persist:

- Learning progress.
- Flashcard scheduling.
- Settings.
- Exercise results.
- Test attempts.
- Custom cards.
- User notes.
- Pending synchronization operations.
- Device metadata.
- Local device identity.

**Requirements**

- Versioned database schema.
- Explicit migrations.
- Atomic transactions for related changes.
- Durable local writes before reporting success.
- Safe handling of interrupted operations.
- Multi-tab coordination.
- No automatic loss of pending synchronization operations.

**Device identity**

Create a stable device identifier for each browser installation.

The identifier must:

- Be a UUID.
- Be generated locally.
- Be stored in IndexedDB.
- Be shared between tabs.
- Remain stable across browser restarts.
- Not be regenerated on every tab load.

If local storage is cleared, treat the browser as a new device.

Document the recovery behavior.

**Atomic operation creation**

Sequence allocation and queue insertion must happen in one IndexedDB transaction:

1. Read the device sequence.
2. Increment the sequence.
3. Create the operation.
4. Insert the operation into the pending queue.
5. Commit the transaction.

If any step fails, the transaction must roll back.

This prevents duplicate or incorrectly allocated sequence numbers between concurrent tabs.

**12. Firebase Authentication**

Use Firebase Authentication with Google sign-in initially.

Support:

- Anonymous/local use.
- Google sign-in.
- Sign-out.
- Authentication state restoration.
- Account deletion.

Browsing public learning content must not require authentication.

Offline learning must not depend on Firebase availability.

Do not expose tokens or private account data in logs.

Handle expired sessions and authentication failures gracefully.

**13. Firestore data model and security**

Use Cloud Firestore on the Spark free tier initially.

Firestore stores learner data, not source learning content.

**Proposed structure**

users/{uid}

 profile

 preferences



users/{uid}/levels/{levelId}

 aggregate progress



users/{uid}/flashcardBuckets/{bucketId}

 packed card states



users/{uid}/syncMeta/devices

 device registry and synchronization cursors



users/{uid}/testAttempts/{attemptId}

 immutable test attempts



users/{uid}/stats/{periodId}

 aggregated statistics

Additional subcollections may be introduced only with documented requirements and corresponding security rules, indexing decisions and deletion handling.

**Security rules**

Enforce:

- Authenticated ownership.
- User isolation.
- Allowed document structures.
- Field validation.
- Allowed operations.
- Immutable test attempts.
- No access to other users’ data.

Do not rely on UI restrictions for security.

Test rules with Firebase Emulator Suite.

**ID contract**

Use one canonical content ID regex:

^[a-z0-9-]+$

Validate IDs in the content compiler and runtime boundary.

Firebase user IDs and external device UUIDs are separate identifiers and must not be forced into the content-ID format.

**Dynamic map keys**

Use Firestore FieldPath for dynamic map keys.

Never construct dynamic field paths using unsafe dot notation.

Example:

import { FieldPath } from 'firebase/firestore';



transaction.update(

 bucketRef,

 new FieldPath('cards', vocabularyId),

 packedValue

);

Apply the same approach to dynamic device identifiers and other map keys.

**14. Packed flashcard storage, device aliases and tombstones**

Use compact packed card state to reduce Firestore document size and write overhead.

**Tuple format**

Store the encoding version once at bucket/document level.

Use a documented per-card tuple:

t,s,e,i,r,l,d,u,g,a,q

Where:

- t = card type.
- s = mastery state (0–3).
- e = ease factor × 100.
- i = interval in days.
- r = repetition count.
- l = lapse count.
- d = due epoch day.
- u = last update epoch milliseconds.
- g = last review grade (0–5; empty if manually marked known without a review).
- a = short device alias.
- q = per-device sequence number.

Do not store a full UUID in every card tuple.

**Device identity versus device alias**

This distinction is mandatory.

The full device UUID and the short numeric alias serve different purposes.

**Local identity**

The full deviceId UUID:

- Is generated locally.
- Is stored in IndexedDB.
- Is included in LocalSyncOperation.
- Is used for local operation ownership and sequence allocation.
- Is available even when the device is offline.

Never require an online alias before allowing local learning.

**Remote alias**

The short numeric alias:

- Is assigned by Firestore.
- Is unique within a user’s device registry.
- Is stored in the packed tuple.
- Is never independently invented by an offline device.

Example:

Local IndexedDB:

 deviceId = "550e8400-e29b-41d4-a716-446655440000"



Remote registry:

 1 -> "550e8400-e29b-41d4-a716-446655440000"

 2 -> "8d3e2d70-...."

The tuple stores 1, not the UUID.

**Alias allocation procedure**

A completely new device must be able to learn offline before it has an alias.

Required procedure:

1. Generate and persist the full UUID locally.
2. Create local learning operations using that UUID.
3. Queue operations with the full UUID and per-device sequence.
4. When online, start synchronization.
5. In a Firestore transaction, read the device registry.
6. If the UUID already has an alias, reuse it.
7. Otherwise allocate the next unused alias.
8. Persist the alias mapping.
9. Use the assigned alias when writing the corresponding packed card state.
10. Commit registry and card-state changes consistently.

Alias allocation and the associated bucket update must be performed in the same Firestore transaction whenever they belong to the same synchronization unit.

All transaction reads must happen before writes.

If a synchronization unit spans too many documents for a safe bounded transaction, split it into explicit phases:

- First establish the stable device alias.
- Then apply card operations using that alias.
- Keep the local operations pending until their corresponding card-state writes are confirmed.
- Make both phases idempotent.

A retry must reuse the existing alias.

Never allocate a second alias for the same UUID.

Aliases must not be silently reused.

Unknown or inconsistent aliases must produce a recoverable synchronization error.

**Device registry**

Maintain a device registry in synchronization metadata.

Each registered device should include:

- Full UUID.
- Short alias.
- Registration timestamp.
- Last successful synchronization.
- Last acknowledged sequence.
- Device status.
- Optional retirement timestamp.

Alias allocation must be atomic.

A registry update must not overwrite an existing mapping.

**Conflict metadata**

Use:

- lastUpdatedEpochMs.
- Short device alias.
- Per-device sequence.

Define deterministic comparison and tie-breaking rules.

A timestamp is a conflict-resolution hint, not proof of real-world chronological ordering.

Explicitly account for device clock skew.

The system must never claim that timestamps alone establish causal ordering.

Where causality cannot be established, use a documented deterministic last-writer-wins policy and preserve sufficient metadata to make the decision repeatable.

**Tombstones for deleted custom content**

Deleting a custom card or note must not immediately erase its synchronization identity.

Otherwise an offline device may later upload an old copy and resurrect the deleted content.

Use tombstones.

**Tombstone representation**

A deletion record must contain enough information to identify and order the deletion.

Conceptual model:

interface DeletionTombstone {

 entityId: string;

 entityType: 'custom-card' | 'custom-note';

 deletedAtEpochMs: number;

 deviceId: string;

 deviceAlias?: number;

 sequence: number;

 operationId: string;

 contentVersion?: string;

}

The exact persisted representation may be compacted, but the semantic information must remain available.

**Deletion behavior**

1. A local delete action creates a tombstone in IndexedDB.
2. The corresponding delete operation is added to the local synchronization queue.
3. The local item is hidden from normal UI immediately.
4. The tombstone remains available for synchronization.
5. When online, the tombstone is synchronized to Firestore.
6. Remote copies are removed or marked deleted according to the canonical data model.
7. Older updates from offline devices must not override a newer deletion.

**Conflict resolution**

A deletion tombstone must participate in conflict resolution.

If an incoming update is older than or causally superseded by a deletion, reject it.

Do not allow an old offline card update to recreate a deleted card.

If an explicit user restore feature is introduced in the future, restoration must be represented as a new operation with a new version or identity. It must not silently remove the tombstone.

**Tombstone retention and size accounting**

Do not automatically garbage-collect tombstones in the initial implementation.

**Include tombstone bytes** in the serialized UTF-8 document size measurement against the 350 KB warning / 450 KB split thresholds (or store tombstones in a dedicated split-able bucket/subcollection if deleted custom items grow large).

Retain tombstones until a safe cleanup algorithm has been designed and tested.

A future cleanup algorithm must account for:

- Every registered active device.
- Per-device acknowledged sequence.
- Device retirement.
- Devices that have not synchronized for long periods.
- Re-registration after local data loss.
- Full reconciliation for returning devices.

A tombstone may only be removed when the system can prove that no active or recoverable device can reintroduce an older version.

If that proof cannot be established, retain the tombstone.

Never use a simple fixed TTL as the sole deletion-safety mechanism.

**Bucket sizing**

Use conservative application limits:

- Warning at approximately 350 KB.
- Split at approximately 450 KB.
- Stay safely below Firestore’s actual document size limit.

Measure UTF-8 size (including tombstones and bucket metadata):

new TextEncoder().encode(JSON.stringify(document)).byteLength

Do not claim an exact compression ratio without a reproducible benchmark.

Benchmark packed and verbose representations using representative datasets.

Include the encoding version, registry metadata, tombstones and realistic document overhead in the benchmark.

**Firestore indexing**

Disable unnecessary indexing for large packed maps and arrays through firestore.indexes.json field overrides.

Review every indexed field.

Keep only indexes needed by actual queries.

**15. Synchronization contract**

Use an operation-based synchronization queue.

The local queue is authoritative until the server confirms the operation.

**Typed operation model**

Use a discriminated union.

Do not use Record\<string, unknown>.

Each operation must include:

- Stable operation ID.
- Full device UUID.
- Per-device sequence.
- Operation type.
- Typed payload.
- Creation timestamp.
- Optional content version.
- Synchronization status.

contentVersion is required for operations whose meaning depends on a particular content release, such as test attempts. It may be optional for operations such as preference changes.

A delete operation must contain the entity identity and enough metadata to create or reproduce its tombstone.

**Idempotency**

Applying the same operation more than once must not corrupt state or create duplicate effects.

Use stable operation IDs and server-side duplicate detection.

**Synchronization procedure**

1. Persist the learning action locally.
2. Persist its operation in the local queue.
3. Detect connectivity.
4. Submit a bounded batch.
5. Read all required remote state before transaction writes.
6. Resolve conflicts deterministically.
7. Resolve or allocate the device alias when required.
8. Apply card changes or tombstones.
9. Commit the Firestore transaction.
10. Confirm the remote commit.
11. Mark local operations synchronized.

Never remove pending operations before server confirmation.

**Batch management**

- Keep transactions bounded.
- Respect Firestore transaction limits.
- Read before writing.
- Use pagination for large queues.
- Handle retries.
- Handle duplicate delivery.
- Handle missing sequence numbers.
- Do not assume offline Firestore transactions are available.

**Flush policy**

Use:

- Session completion.
- Explicit user sync.
- Idle debounce around 20–30 seconds.
- A configurable dirty-operation threshold.
- Supported application lifecycle events.

Do not depend exclusively on browser unload events.

**Offline behavior**

When offline:

- Continue learning.
- Persist changes locally.
- Queue operations.
- Display sync status.
- Retry when connectivity returns.
- Never discard pending operations automatically.
- Never require a remote device alias for local writes.

**Multi-device reconciliation**

When a device reconnects after a long offline period:

- Retrieve current remote synchronization metadata.
- Compare local operation cursors with remote acknowledged cursors.
- Resolve pending operations deterministically.
- Apply tombstones before allowing stale content to be restored.
- Perform full reconciliation if the device’s previous cursor is no longer available.
- Preserve unresolved operations for explicit recovery.

**16. Firestore quotas and capacity planning**

Design for Spark free-tier constraints, but verify current quotas before deployment.

Reference values to verify against current Firebase documentation and Console:

￼

These figures are not permanent guarantees.

**Capacity benchmark**

Create a reproducible benchmark that measures:

- Serialized document size.
- Number of documents.
- Reads per typical session.
- Writes per typical session.
- Synchronization batch sizes.
- Storage growth per active user.
- Index impact where measurable.

Provide:

- Small-user scenario.
- Expected-user scenario.
- High-growth scenario.

Separate measured values, theoretical estimates, assumptions and platform overhead.

Do not present user capacity estimates as guaranteed.

Handle quota exhaustion without losing local progress.

**Index configuration**

Use field overrides to disable indexing on large maps and arrays that are never queried.

Verify that the actual query set is still supported by the remaining indexes.

Do not create speculative indexes.

**17. Account export, deletion and privacy**

**Export**

Provide a portable export of personal learning data.

Include:

- Profile and preferences where appropriate.
- Flashcard states.
- Learning progress.
- Exercise history.
- Test attempts.
- Custom cards and notes.
- Relevant timestamps.
- Content version references.
- Tombstones where needed to preserve synchronization semantics.

Do not export authentication secrets.

**Account deletion**

Deleting the parent user document does not delete Firestore subcollections.

Explicitly enumerate and delete all known subcollections:

- levels
- flashcardBuckets
- syncMeta
- testAttempts
- stats
- any future subcollections

Delete tombstones and device registry data as part of the account deletion process.

**Deletion order**

1. Confirm the user’s intent.
2. Reauthenticate if required.
3. Offer data export.
4. Delete all subcollection documents.
5. Verify the subcollections are empty.
6. Delete the parent user document.
7. Delete the Firebase Authentication account last.
8. Clear local IndexedDB and pending synchronization operations.

Use pagination and bounded deletion batches.

Support partial failure and retry.

Do not report deletion as complete until every required step succeeds.

Explain what remains if deletion is interrupted.

Owner-authorized delete permissions cannot be limited to a particular UI workflow. Document this accurately.

**18. H5P and Lumi Cloud Free**

Use Lumi Cloud Free as the initial H5P authoring and hosting platform.

Do not introduce paid H5P subscriptions or self-hosted H5P infrastructure without approval.

**Integration model**

Content files must contain a typed H5P reference, not arbitrary HTML.

Example conceptual metadata:

type: h5p

id: a1-greetings-activity

deploymentUrl: null

deploymentUrl: null is a valid unconfigured placeholder.

Do not fabricate deployment URLs.

The content compiler must distinguish configured and unconfigured H5P activities.

Unconfigured activities must render a clear placeholder and must not break the lesson.

**Security requirements**

- No raw \<iframe> in authored content.
- The application owns the embed component.
- Use an explicit allowlist of exact verified Lumi origins.
- Use an appropriate iframe sandbox policy.
- Grant only permissions actually required.
- Do not use wildcard origins.
- Validate postMessage events against the exact expected origin.
- Validate message structure and expected activity identity.
- Do not trust messages from arbitrary frames.
- Do not pass Firebase UID, email, authentication tokens or other personal information to Lumi.
- Do not expose private account data in embed URLs.
- Do not assume that H5P completion events are reliable unless verified.

Do not include .h5p archives or authoring packages in the production application bundle.

Keep H5P source packages outside the public runtime build unless a specific approved distribution requirement exists.

**Verification**

Verify actual Lumi Cloud Free capabilities before implementing integration.

Document:

- Hosting limitations.
- Embed behavior.
- Allowed origins.
- Completion events.
- Accessibility limitations.
- Free-tier restrictions.

**19. Angular static rendering and Cloudflare Pages**

This is a critical architecture boundary.

Use Angular static output and prerendering with explicit handling of client-only routes.

**Angular rendering strategy**

Use Angular static output mode where supported by the installed version.

Verify the exact behavior of:

- outputMode: "static"
- ServerRoutePrerenderWithParams
- RenderMode.Prerender
- RenderMode.Client
- PrerenderFallback.Client

Do not assume APIs or configuration options have identical behavior across Angular versions.

inject() inside getPrerenderParams() must be called synchronously before the first await.

Use afterNextRender() for browser-only initialization where appropriate.

**Public content routes**

All published public content routes must be generated from content manifests at build time.

Examples:

- Lesson and course/module pages within the Уроци area.
- Published dictionary entry pages.
- Policy/info pages (/privacy, /about when introduced).
- Standalone grammar-topic routes only when specifically justified; the canonical learning experience remains embedded in lessons.

The build must enumerate every published route intended to be indexable or directly accessible.

Do not rely on PrerenderFallback.Client as a substitute for generating published public routes.

If a public content item is not present in the build manifest, it is not considered published and must not be expected to resolve dynamically.

This is the chosen strategy.

**Dynamic public content**

A newly added dictionary word or lesson becomes publicly routable after the next successful build and deployment.

Do not introduce a generic runtime fallback for arbitrary public content routes. Public learning content must be present in prerendered HTML; it must not depend on a runtime JSON request.

This prevents conflict with the top-level 404 behavior.

**Route classification**

￼

/ is the public landing page.

/dashboard is a separate authenticated or user-specific application route.

Do not leave a route unclassified.

**Client-only routes and \_redirects**

Use explicit Cloudflare Pages internal 200 rewrites to /index.csr.html only for client-only route families.

The base paths and nested paths must both be handled.

At minimum, include separate rules for:

- /dashboard
- /progress
- /settings
- /flashcards
- /exercises
- /exercises/\*
- /tests
- /tests/\*

Do not assume /exercises/\* automatically matches /exercises.

Do not assume /tests/\* automatically matches /tests.

Verify Cloudflare’s exact redirect pattern semantics.

Never add broad rewrites for:

- /
- /courses/\*
- /lessons/\*
- /dictionary/\*
- /grammar/\*

Cloudflare Pages rewrite behavior can shadow existing static assets.

Test route precedence on an actual preview deployment.

**Prerender format**

Evaluate Angular’s supported prerender output format.

The desired public URLs must be clean paths without mandatory trailing slashes.

prerender.format: "file" is a candidate, not an unconditional assumption.

Before adopting it:

1. Verify support in the installed Angular version.
2. Verify the exact configuration location.
3. Inspect the generated output.
4. Test extensionless URLs on Cloudflare Pages.
5. Verify direct navigation and refresh behavior.

If unsupported or incompatible, document the alternative and its URL consequences before proceeding.

**index.html and index.csr.html**

Do not treat these files as interchangeable.

The static build may generate:

- index.html containing prerendered homepage content.
- index.csr.html containing the client-side application shell.

Verify exact behavior for the installed Angular version.

Do not rely on Cloudflare’s automatic SPA fallback to serve index.html for arbitrary routes.

**Static 404 page**

Include a top-level 404.html.

It must be a lightweight, standalone, bilingual HTML page.

Requirements:

- Bulgarian and Spanish messages.
- Minimal inline or locally available styles.
- No dependency on the Angular application bundle.
- No Firebase initialization.
- No external font or script dependency.
- Useful links back to / and public learning sections.
- Accessible markup.
- A meaningful page title.
- \<meta name="robots" content="noindex">.

The 404 page must work when JavaScript is disabled.

Its purpose is to intentionally disable Cloudflare Pages’ automatic SPA fallback.

All valid public routes must be prerendered.

All valid client-only routes must have explicit CSR rewrites.

Unknown routes must return HTTP 404.

Do not silently serve the homepage for invalid paths.

Do not add a generic Pages Function or Worker fallback without explicit approval.

**Build artifact invariants**

Automatically verify:

- index.html exists.
- index.csr.html exists if generated by the selected Angular strategy.
- 404.html exists.
- 404.html is standalone and contains no Angular bundle dependency.
- \_headers exists.
- \_redirects exists.
- All published public routes have generated files.
- Client-only routes have correct rewrites.
- Base paths and wildcard paths are both covered.
- Public content routes are not shadowed.
- Unknown routes return 404 in deployment tests.

Fail the build if required artifacts or invariants are missing.

**Live preview verification**

Local build success is not sufficient.

Use real Cloudflare preview deployment tests when credentials and access are available.

Verify:

- Direct navigation to prerendered pages.
- Direct navigation to client-only pages.
- Refresh behavior.
- Base route rewrites.
- Nested route rewrites.
- Unknown routes.
- Content types.
- Clean URL behavior.
- Static assets.
- Cache behavior.

Explicitly test whether an internal 200 rewrite to /index.csr.html causes an unexpected HTTP 308 redirect.

If a 308 occurs:

- Identify the exact source of the redirect.
- Inspect Cloudflare URL normalization and .html handling.
- Correct the rewrite or hosting configuration.
- Do not accept the deployment until the intended final URL and HTTP status are verified.

Do not assume that a successful local rewrite test proves Cloudflare Pages behavior.

**20. HTTP caching and security headers**

Use Cloudflare Pages \_headers.

Keep within documented Cloudflare limits:

- Maximum 100 rules.
- Maximum 2,000 characters per line.

**Cache control**

Use conservative caching for entry points and mutable manifests.

Explicitly apply Cache-Control: no-cache to:

- /index.html
- /index.csr.html
- /ngsw\.json, if generated
- Application manifests.
- Mutable content manifests.
- Other deployment entry-point metadata.

Use long-lived immutable caching only for fingerprinted assets whose names change when their content changes.

Do not apply long-lived immutable caching to mutable JSON manifests.

Verify actual response headers in Cloudflare preview and production deployments.

**Content Security Policy**

Create a restrictive CSP based on actual application requirements.

Include only verified origins for:

- Firebase Authentication.
- Firestore.
- Google sign-in.
- Lumi Cloud.
- Required application assets.

Define appropriate directives:

- default-src
- script-src
- style-src
- img-src
- font-src
- connect-src
- frame-src
- object-src
- base-uri
- form-action
- frame-ancestors

Do not use broad wildcards.

Do not weaken the policy to make an integration work without documenting the reason.

**Other headers**

Configure appropriate:

- X-Content-Type-Options
- Referrer-Policy
- Permissions-Policy
- HSTS where appropriate for the production domain.

Test the actual browser policy.

**Preview environments**

Use supported Cloudflare host patterns to apply X-Robots-Tag: noindex to preview deployments.

Verify project preview and branch/version preview URLs.

**21. Cloudflare deployment and CI/CD**

Use GitHub Actions as the single deployment authority.

**Important deployment rule**

Do not run automatic Cloudflare Git integration builds in parallel with GitHub Actions deployments.

Choose one deployment pipeline.

The selected architecture is:

- GitHub repository.
- GitHub Actions validation.
- GitHub Actions deployment to Cloudflare Pages.

Disable or avoid duplicate automatic Cloudflare Git builds.

**Pull request validation**

Run:

- Dependency installation using the lockfile.
- Formatting.
- Linting.
- Type checking.
- Unit tests.
- Content validation.
- Content compilation.
- Production build.
- Artifact invariant checks.
- Security configuration checks.

**Deployment security**

- Deploy production only from the approved production branch.
- Use least-privilege GitHub permissions.
- Protect production secrets.
- Do not expose secrets to untrusted fork pull requests.
- Separate preview and production environments.
- Verify deployment outputs before using them in later workflow steps.

Use cloudflare/wrangler-action\@v4 only after verifying its current interface and permissions.

Never commit secrets.

Document the required Cloudflare and GitHub configuration.

**22. PWA and offline support**

Implement PWA functionality where it provides genuine user value.

Requirements:

- Installable application.
- Offline application shell.
- Cached public content.
- Safe cache versioning.
- Update notifications.
- No accidental loss of unsynchronized progress.

Use IndexedDB for user progress.

Do not use the service worker as the authoritative storage layer.

Do not cache private user data in shared caches.

Test:

- First installation.
- Offline startup.
- Returning online.
- Application updates.
- Cache invalidation.
- Interrupted synchronization.

**23. UX, accessibility and search**

**UX and information architecture**

Design a clean, modern and responsive learning interface. Support mobile, tablet and desktop; prioritize mobile usability.

The primary navigation contains four learning destinations:

1. **Уроци (Lessons)** — the main learning area, including courses, modules, lesson pages, grammar explanations, examples, exercises, tests and review activities.
2. **Речник (Dictionary)** — searchable Spanish vocabulary with Bulgarian translations and word detail pages.
3. **Флашкарти (Flashcards)** — user review and spaced-repetition learning.
4. **Тестове (Tests)** — a catalog of authored tests filterable by CEFR level, with each test's level and chili difficulty rating visible.

Do not show separate primary navigation items for Home, Courses, Grammar, Exercises, Progress or Settings.

The landing page may be the default route; it is not a primary learning destination. Course and module selection belongs inside Уроци. Grammar and exercises belong in lesson context. Tests have their own catalog and may also be linked from relevant lessons.

Account, interface preferences, content language mode, privacy, data export and synchronization controls may be available through a compact secondary settings/profile menu. Progress summaries should be contextual within lessons and flashcards, with any broader progress view placed in the secondary area rather than primary navigation.

Include:

- Clear four-destination navigation.
- Visible but unobtrusive learning progress.
- Consistent lesson layout.
- Grammar explanations in lesson context.
- Exercises and tests in lesson context.
- Minimal cognitive overload.
- Clear exercise feedback.
- Useful empty states.
- Helpful errors.
- Explicit offline and sync status.
- Confirmation for destructive actions.

**Accessibility**

Target WCAG 2.2 AA where practical:

- Keyboard navigation.
- Visible focus indicators.
- Semantic HTML.
- Accessible labels.
- Screen-reader status messages.
- Sufficient contrast.
- Reduced-motion support.
- Accessible validation.

**Search**

Implement client-side search without runtime JSON content files.

Dictionary search must use a compact generated JavaScript search-index module that is lazy-loaded only when the dictionary is opened. Do not load the complete dictionary index on the initial application route.

Support:

- Spanish vocabulary.
- Bulgarian translations.
- Accent-insensitive matching.
- CEFR and category filters.

Lesson and course navigation should use the published static route structure and prerendered pages. Grammar topics are searched or discovered in lesson context; do not create a separate grammar destination.

Do not introduce a paid external search service.

Use a replaceable search abstraction. Measure the generated search-index size and search latency.

**24. SEO and privacy**

**SEO**

Public content must be indexable.

Provide:

- Page titles.
- Meta descriptions.
- Canonical URLs.
- Open Graph metadata.
- Sitemap.
- Robots rules.
- Appropriate structured metadata.

Generate sitemap entries from published content.

Exclude:

- Preview-only routes.
- Private user pages.
- Unpublished content.
- Invalid routes.

Verify that prerendered HTML contains meaningful content before client JavaScript executes.

**Privacy**

Collect only information needed for learning functionality.

Do not introduce third-party analytics by default.

Document:

- Local data.
- Firestore data.
- Firebase authentication data.
- Lumi data.
- Data transfers.
- Retention.
- Export.
- Deletion.

Do not put personal learning data in public content bundles.

Do not expose personal information in URLs or logs.

**25. Testing and quality assurance**

Testing is mandatory.

**Unit tests**

Cover:

- Domain models.
- YAML validation.
- Duplicate mapping keys.
- Markdown AST compilation.
- Directive nesting rules.
- Bulgarian content visibility.
- Security validation.
- Content references.
- Search normalization.
- Flashcard scheduling.
- Packed tuple serialization (including g / lastGrade).
- Packed tuple deserialization.
- Device alias mapping.
- Tombstone serialization & size accounting.
- Tombstone conflict resolution.
- Conflict resolution.
- Sequence allocation.
- Synchronization idempotency.

**Integration tests**

Cover:

- IndexedDB persistence.
- IndexedDB migrations.
- Multiple tabs.
- Offline queue.
- Firestore synchronization.
- Device alias allocation.
- Repeated alias allocation.
- Tombstone synchronization.
- Stale update rejection.
- Authentication restoration.
- Firestore Security Rules.
- Immutable test attempts.
- Account deletion.

**End-to-end tests**

Cover:

- First visit.
- Language selection.
- Content mode selection.
- Course navigation.
- Lesson completion.
- Dictionary search.
- Marking a word known.
- Flashcard review.
- Offline learning.
- Reconnection.
- Synchronization.
- Sign-in.
- Sign-out.
- Data export.
- Account deletion.

**Failure testing**

Simulate:

- Network loss during sync.
- Firestore transaction failure.
- Duplicate operation delivery.
- Missing operation sequence.
- Concurrent tabs.
- Clock skew.
- Unknown device alias.
- Alias allocation retry.
- Partial account deletion.
- Content version changes.
- Invalid or malicious Markdown.
- Invalid H5P messages.
- Deletion on device A while device B remains offline.
- Reconnection of a device with stale local data.
- A stale update attempting to resurrect a tombstoned card.

**Cloudflare tests**

Local build success is not sufficient.

Use real Cloudflare preview deployment tests when credentials and access are available.

Test:

- HTTP status codes.
- Clean URLs.
- Prerendered pages.
- Client-only routes.
- Base paths.
- Nested paths.
- Refresh behavior.
- Unknown routes.
- Content types.
- Cache headers.
- CSP.
- Preview noindex.
- 200 rewrite behavior.
- Unexpected 308 redirects.
- Static assets.

**Firebase Emulator Suite**

The Firebase Emulator Suite is a local testing capability.

It does not require a live production Firebase project or production cloud credentials for ordinary local rule and integration testing.

It does require the appropriate local tooling, including a compatible Java runtime where required.

If the execution environment lacks a compatible Java runtime, mark the Emulator **configuration** as Configured and **execution** as Blocked (missing Java) rather than failing the entire Stage 1 gate.

Do not classify emulator tests as blocked merely because production Firebase credentials are unavailable.

Distinguish:

- Local emulator verification.
- Live Firebase project verification.

**26. Performance and capacity**

Measure rather than guess.

Track:

- Initial JavaScript bundle size.
- Lazy-loaded feature bundles.
- Prerendered HTML page size and generated dictionary search-index size.
- First meaningful render.
- Search latency.
- IndexedDB operation latency.
- Synchronization latency.
- Offline startup.

Do not load the complete dictionary search index or curriculum JavaScript unnecessarily. Public lesson content is delivered as prerendered HTML, not runtime JSON partitions.

Define performance budgets and enforce them in CI where practical.

Benchmark packed Firestore representations using reproducible scripts.

Separate actual measurements from theoretical estimates.

**27. OpenSpec and documentation**

Use OpenSpec for substantial features and architectural changes.

Before implementation:

1. Inspect existing specifications.
2. Identify affected capabilities.
3. Create or update the relevant change.
4. Document assumptions.
5. Define acceptance criteria.
6. Review the change.
7. Implement only after the specification is coherent.

After implementation:

1. Run relevant tests.
2. Update specifications.
3. Record deviations.
4. Document decisions.
5. Complete or archive the change using the installed OpenSpec workflow.

Maintain:

docs/

 architecture/

   overview\.md

   application-architecture.md

   content-pipeline.md

   data-model.md

   synchronization.md

   hosting-and-routing.md

   security.md

   adr/



 development/

   setup.md

   local-development.md

   testing.md

   content-authoring.md



 deployment/

   cloudflare-pages.md

   firebase-setup.md

   github-actions.md

   environment-variables.md



 operations/

   firestore-capacity.md

   account-deletion.md

   backup-and-recovery.md

   troubleshooting.md

Use Architecture Decision Records for significant long-term decisions.

**28. Roadmap**

The user reports that Stages 1–4 have already been executed. Treat them as existing implementation to audit and preserve, not as work to restart. The next authorized work is the **Pre-Stage 5 v2.11 Correction Phase**. Stage 5 must not begin until the corrections are verified and the user explicitly approves proceeding.

**Project Bootstrap and Phase 0**

These were the initial setup activities in earlier versions. Do not rerun them unless the audit proves a concrete missing or broken prerequisite. Preserve the existing project and package manager.

**Stage 1 — Foundation**

Previously executed according to the user. Audit existing architecture, dependencies, routing, localization, content schemas, security foundations, Angular rendering and deployment configuration. Do not reimplement working features.

**Stage 2 — Content foundation**

Previously executed according to the user. Audit existing content schemas, compiler, curriculum, vocabulary, grammar source and content validation. Preserve authored content. Update the compiler only as required by the v2.11 static HTML output strategy.

**Stage 3 — Learning interface**

Previously executed according to the user. Audit existing lessons, dictionary, navigation and localization. Apply the v2.11 simplified navigation and lesson-centric information architecture. Remove standalone grammar from primary navigation and integrate grammar explanations into lessons.

**Stage 4 — Exercises and flashcards**

Previously executed according to the user. Audit the exercise engine, evaluation, flashcard interface, scheduling algorithm, packed tuple codec and benchmarks. Keep exercises inside the lesson flow. Keep Flashcards as a primary destination. Do not redo working Stage 4 functionality.

**Pre-Stage 5 v2.11 Correction Phase — Mandatory before Stage 5**

- Inspect current repository and map existing implementation to Stages 1–4.
- Preserve user work and existing data.
- Use primary navigation for Уроци, Речник, Флашкарти and Тестове.
- Move grammar access into relevant lessons.
- Move exercises into relevant lessons and lesson review flows; link relevant tests from those lessons while retaining a Tests catalog.
- Move account, preferences, privacy and broad progress views to a compact secondary area.
- Replace runtime JSON content delivery with build-time compilation and prerendered HTML for every published public learning route.
- Remove runtime JSON content fetches and JSON content manifests.
- Generate a compact dictionary search index as a lazy-loaded JavaScript module, not a JSON file.
- Ensure no full dictionary or curriculum is included in the initial JavaScript bundle.
- Update route handling, Cloudflare configuration and sitemap generation without broad rewrites that shadow prerendered content.
- Update OpenSpec, architecture documentation, tests and performance budgets.
- Measure total static output, prerendered HTML, initial JavaScript, lazy dictionary index and compressed transfer sizes.
- Run the correction acceptance tests.
- Stop and provide a report. Wait for explicit user approval before Stage 5.

**Stage 5 — Persistence and synchronization**

IndexedDB, Firebase Authentication, Firestore data model, operation queue, idempotent synchronization, multi-device conflict resolution, device alias registry, tombstone handling, data export, account deletion and emulator-based tests.

Do not begin Stage 5 until the v2.11 correction phase has passed and the user explicitly approves it.

**Stage 6 — H5P**

Verify Lumi Cloud Free, create representative activities, integrate embeds, verify CSP and sandboxing, verify completion events.

**Stage 7 — Formal test execution and progress**

Test execution engine, immutable attempt history, statistics and contextual progress summaries. The top-level Tests destination is a catalog; formal attempt persistence and evaluation remain Stage 7 work.

**Stage 8 — PWA and offline**

Service worker, offline shell, caching of prerendered public HTML and static assets, update management and offline integration tests.

**Stage 9 — Content expansion**

Complete A1, add A2, prepare future B1–C2 content, improve accessibility and UX.

**Stage 10 — Production readiness**

Security, performance, GDPR and Firestore capacity reviews; Cloudflare deployment verification; backup and recovery review; documentation review; final acceptance tests.

**29. Stage 1 acceptance criteria (reference for audit only; do not rerun completed work)**

Separate repository-verifiable requirements from external account-dependent checks.

**A. Local and automated acceptance criteria**

These must be verifiable without production Cloudflare or Firebase credentials.

**Repository and framework**

- Repository inspected.
- Framework versions documented.
- Project builds successfully.
- TypeScript strict mode enabled.
- Standalone architecture configured.
- Angular routing works.
- No unnecessary dependencies introduced.
- Linting and formatting tools documented.
- Existing test runner preserved or a compatible choice documented.

**Localization**

- Spanish and Bulgarian runtime localization foundations exist.
- Interface language is independent of learning content mode.
- No @angular/localize build-based localization architecture.
- No Google Fonts CDN dependency.

**Content**

- YAML 1.2 parser configured.
- Duplicate YAML mapping keys rejected.
- Duplicate IDs rejected.
- YAML 1.1 implicit boolean behavior prevented.
- Line and column diagnostics available.
- Content schemas created.
- Markdown AST compiler foundation exists.
- Unknown directives rejected.
- Directive nesting rules enforced.
- Raw HTML rejected.
- Bulgarian explanation blocks supported.
- Spanish-only visibility behavior defined and tested at the model/rendering boundary.
- Content compilation is deterministic.
- Published public learning content is prerendered into static HTML.
- No runtime JSON content files or JSON content manifests are emitted.
- No runtime JSON content fetches are made for lessons, grammar, exercises, tests or dictionary records.
- The dictionary search index is generated as a separate lazy-loaded JavaScript module.
- The initial JavaScript bundle does not contain the full dictionary or curriculum.
- YAML parser is absent from production browser bundles.

**Rendering**

- Angular static rendering configured.
- Actual generated output inspected.
- index.html behavior documented.
- index.csr.html behavior documented where generated.
- Prerendered route strategy documented.
- Prerender format verified against installed Angular.
- 404.html exists.
- 404.html is standalone, bilingual and has noindex.
- \_headers exists.
- \_redirects exists.
- Public and client-only route families are separated.
- Base paths and wildcard paths are both covered.
- No broad rewrites shadow public content.
- Build artifact invariant checks pass.

**Firebase foundations**

- Firebase configuration documented.
- Firestore rules created.
- Firestore indexes configuration created.
- Immutable test attempt rule included.
- Test attempt creation validation included.
- Dynamic map key policy uses FieldPath.
- Canonical content ID validation exists.
- No secrets committed.
- No unapproved paid infrastructure introduced.

**Local Firebase verification**

- Firebase Emulator Suite configuration exists.
- Required local Java/runtime prerequisites documented.
- Firestore rules can be tested locally when Java is available (otherwise mark config as Configured and execution as Blocked (missing Java)).
- Emulator tests are not dependent on production credentials.
- Emulator results are reported separately from live Firebase project verification.

**CI and quality**

- Formatting passes.
- Lint passes.
- Type checking passes.
- Unit tests pass.
- Content validation passes.
- Production build passes.
- Artifact invariant checks pass.
- GitHub Actions executes required checks.
- Duplicate deployment pipelines are prevented by documented configuration.

**Documentation**

- Architecture overview exists.
- Hosting and routing decisions documented.
- Content authoring documented.
- Firebase setup documented.
- OpenSpec specifications align with implementation.

**B. External verification requiring connected accounts**

These checks must be attempted only when the required account access and credentials are available.

**Cloudflare**

- Preview deployment created.
- Prerendered URLs tested.
- Client-only routes tested.
- Base paths tested.
- Unknown route returns HTTP 404.
- 200 rewrites tested.
- Unexpected 308 redirects ruled out or resolved.
- Cache headers verified.
- CSP verified.
- Preview noindex verified.
- Deployment pipeline verified as the only active pipeline.

**Firebase**

- Actual project configuration verified.
- Security rules deployed and tested where authorized.
- Required indexes verified.
- Spark plan availability and quotas verified in the Console.

**Lumi**

- Free-plan capabilities verified.
- Actual embed origin verified.
- Sandbox and messaging behavior tested.
- Limitations documented.

**C. If external credentials are unavailable**

Do not fabricate successful external tests.

Instead:

- Complete local and automated acceptance criteria.
- Configure deployment and verification workflows.
- Document exact manual steps.
- Mark external checks as Blocked.
- Identify the missing account access or credential.
- Provide commands or workflows required to complete the checks later.

Stage 1 may be reported as locally complete while external deployment verification remains blocked.

Do not misrepresent a local build as proof of production deployment behavior.

**30. Pre-Stage 5 v2.11 correction completion report**

After the repository audit and v2.11 correction phase, stop and provide:

1. Initial repository state, current branch and working-tree status.
2. Evidence-based status of Stages 1–4, distinguishing verified existing work from missing or incomplete work.
3. Existing user data and content preserved.
4. Primary navigation before and after the correction.
5. Final route map and explanation of where grammar, exercises and tests are accessed.
6. Content authoring and build-time compilation pipeline.
7. Exact static prerender strategy for lessons and dictionary pages.
8. Confirmation that no runtime JSON learning-content files or manifests are fetched.
9. Network-test evidence showing requests made when opening the home/lesson/dictionary/flashcards areas.
10. Dictionary search-index implementation, loading behavior and compressed size.
11. Total static output size, HTML size distribution, initial JavaScript size and lazy chunk sizes.
12. Build, lint, type-check, unit, integration and end-to-end commands executed and actual results.
13. Cloudflare Pages route and 404 verification, including any external checks that remain blocked.
14. OpenSpec changes and documentation updated.
15. Files changed and migration details.
16. Deviations, risks and blockers.
17. Confirmation that Stage 5 has not been started.

Use the statuses **Implemented**, **Configured**, **Documented**, **Deferred** and **Blocked**. Do not claim a test passed unless it was actually executed. Clearly distinguish local verification from external Cloudflare/Firebase verification.

After the report, stop and wait for explicit user approval before Stage 5.

**31. Stage 1 final report (historical template; use only if Stage 1 is explicitly reopened)**

After Stage 1, stop and provide:

1. Summary.
2. Repository changes.
3. Final project structure.
4. Angular and dependency versions.
5. Architecture decisions.
6. Content pipeline implementation.
7. YAML and Markdown security controls.
8. Static content generation and runtime delivery strategy.
9. Angular rendering and route strategy.
10. Cloudflare configuration.
11. Firebase configuration.
12. Emulator configuration and test results.
13. Tests executed and results.
14. Build artifact verification.
15. External verification status.
16. Known limitations.
17. Deferred work.
18. Deviations from this plan.
19. Risks requiring a decision.
20. Exact local development commands.
21. Exact validation and build commands.

For each deliverable, use one of these statuses:

- **Implemented** — code exists and relevant tests pass.
- **Configured** — configuration exists but integration is not fully exercised.
- **Documented** — documented but not implemented.
- **Deferred** — intentionally scheduled for a later stage.
- **Blocked** — cannot be completed because of an external dependency or missing access.

Do not report unverified functionality as complete.

**Final instruction**

For this v2.11 execution, follow this exact order:

1. Inspect the existing repository and working tree without changing anything.
2. Audit the implementation of Stages 1–4. The user reports these stages are complete; preserve working implementation and do not restart them.
3. Implement the Pre-Stage 5 v2.11 Correction Phase: simplify navigation to Уроци, Речник and Флашкарти; integrate grammar, exercises and tests into lessons; replace runtime JSON learning-content delivery with prerendered static HTML and a lazy-loaded JavaScript dictionary search index.
4. Preserve all existing user data, content, flashcard behavior and local persistence.
5. Update OpenSpec specifications, architecture documentation, tests and acceptance criteria.
6. Run the correction verification suite and measure actual build and transfer sizes.
7. Provide the Pre-Stage 5 v2.11 correction completion report.
8. Stop and wait for explicit user approval.

Do not start Stage 5 during this execution.

Do not rerun Project Bootstrap, Phase 0 or Stages 1–4 unless a verified defect or missing prerequisite makes a narrowly scoped repair necessary. Do not silently rebuild or replace existing work.

Do not invent missing information.

Do not introduce unapproved infrastructure or recurring costs.

If an architectural decision is unresolved, document it and request approval.

The next implementation phase after the correction report is Stage 5 — Persistence and synchronization — and it requires explicit user approval.

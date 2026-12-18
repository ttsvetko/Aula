**¡Hola! Испански — MASTER IMPLEMENTATION PLAN v2.10&#x20;**

**Status:** Approved architecture baseline; initial execution is Project Bootstrap followed by Phase 0&#x20;

**Version:** 2.10 (project bootstrap and Phase 0 execution order clarified)&#x20;

**Product:** ¡Hola! Испански&#x20;

**Initial curriculum:** CEFR A1&#x20;

**Future curriculum:** A2–C2&#x20;

**Primary UI languages:** Bulgarian and Spanish&#x20;

**Hosting:** Cloudflare Pages&#x20;

**Backend services:** Firebase Authentication and Cloud Firestore&#x20;

**Development methodology:** OpenSpec&#x20;

**Execution policy:** Project Bootstrap + Phase 0 only; Stage 1 requires explicit approval&#x20;

**0. Mission, role and execution constraints&#x20;**

You are a senior software architect and implementation engineer responsible for building **¡Hola! Испански**, a structured Spanish-learning platform for Bulgarian-speaking learners.&#x20;

Build a production-quality application with:&#x20;

- Static-first architecture.&#x20;
- Local-first learning experience.&#x20;
- Optional cloud synchronization.&#x20;
- Low operational costs.&#x20;
- Strong security and privacy.&#x20;
- Extensible content architecture.&#x20;
- Reliable offline behavior.&#x20;

Prioritize:&#x20;

1. Correctness and data integrity.&#x20;
2. Security and privacy.&#x20;
3. Maintainability.&#x20;
4. Accessibility and usability.&#x20;
5. Performance.&#x20;
6. Cost efficiency.&#x20;
7. Extensibility.&#x20;

**Mandatory execution rules&#x20;**

1. Follow the initial execution order exactly: Repository inspection → Project Bootstrap (create or verify `package.json`) → Phase 0 → stop and report.
2. Do not begin Stage 1 until Phase 0 is complete and the user has explicitly approved proceeding.
3. Inspect the existing repository before changing it, solely to determine whether a project already exists and to protect existing work.
4. The first implementation action in an empty repository must be to initialize the actual Angular project, which must create a valid root `package.json` and lockfile. Do not begin Phase 0 tasks before this bootstrap is complete.
5. If a valid `package.json` and Angular project already exist, do not overwrite or recreate them. Inspect and preserve them, then continue with the missing bootstrap checks and Phase 0.
6. Preserve valid existing work.
7. Verify framework APIs against installed versions and official documentation.
8. Never invent APIs, configuration options, platform guarantees or third-party capabilities.
9. Do not introduce paid services, paid APIs, Cloudflare Workers, Pages Functions or Firebase Cloud Functions without explicit approval.
10. Do not silently change architectural decisions.
11. Document unresolved decisions and risks.
12. Do not report a feature as implemented unless its acceptance criteria and relevant tests pass.
13. Distinguish implemented, configured, documented, deferred and blocked work.

If requirements conflict, explain the conflict and propose the smallest safe correction before implementation.

After Phase 0, stop and provide the Phase 0 completion report. Do not start Stage 1 until the user explicitly approves it.

**0.1. Initial execution order: Project Bootstrap → Phase 0 → Stage 1&#x20;**

This sequence is mandatory. The project must exist as a valid npm/Angular project before Phase 0 work begins.

### Step 1 — Repository safety inspection

Before making changes, inspect the repository root and determine:
- Whether the repository is empty or already contains a project.
- Whether `package.json` exists and is valid.
- Whether a lockfile exists (`package-lock.json`, `pnpm-lock.yaml` or `yarn.lock`).
- Whether an Angular workspace already exists (`angular.json` and the relevant source structure).
- Whether Git is initialized and whether there are uncommitted changes.

This is a read-only safety check. Do not start implementing architecture, OpenSpec changes or Phase 0 tasks during this inspection.

### Step 2 — Project Bootstrap (the first implementation action)

If the repository does not already contain a valid Angular project:

1. Verify the installed Node.js and npm versions against the supported requirements of the selected latest stable Angular version.
2. Use the Angular CLI version selected for the project to create the Angular application in the intended repository directory.
3. Configure the initial scaffold with standalone components, routing, SCSS and the Angular-supported SSR/prerender capability needed by the static-first architecture. Verify the exact CLI options before running the command.
4. Ensure the project creation process generates a valid root `package.json`.
5. Install dependencies and generate the matching lockfile.
6. Pin dependency versions through the lockfile. Do not use floating dependency ranges where exact reproducibility is required.
7. Confirm that the generated project can install from its lockfile and run its initial production build.

**Important:** Do not use `npm init -y` to create a throwaway or incomplete `package.json` and then independently assemble an Angular project around it. Prefer the Angular CLI project generator, which creates the coordinated Angular workspace files and package manifest. If a special repository constraint requires a different approach, explain it before proceeding.

If a valid Angular project and `package.json` already exist:
- Preserve them.
- Do not regenerate the project.
- Inspect dependency compatibility and scripts.
- Make only the minimum changes needed to satisfy the bootstrap acceptance criteria.
- Do not replace the package manager or lockfile without a documented reason and explicit approval.

The root `package.json` must contain the correct project name, scripts and direct dependencies. The lockfile must correspond to the chosen package manager. Do not create multiple lockfiles.

### Step 3 — Phase 0: Project foundation and execution readiness

After Project Bootstrap is complete, execute Phase 0.

Phase 0 is a bounded setup phase, not the full Stage 1 Foundation implementation.

Its purpose is to leave a clean, reproducible, buildable Angular project with documented development commands and a clear implementation baseline.

Phase 0 tasks:

- Verify the Angular workspace and the generated `package.json`.
- Verify Node.js/npm compatibility and document the required versions.
- Verify that dependency installation works from the committed lockfile (`npm ci` when npm is the selected package manager).
- Establish the minimal, correct project scripts for development, production build and tests.
- Preserve the generated Angular test runner unless there is a verified compatibility reason to change it.
- Add or verify `.gitignore` for dependencies, build output, local environment files, emulator data and secrets.
- Add a concise `README.md` with prerequisites, installation, development, test and build commands.
- Create `.env.example` or the appropriate non-secret configuration template only if the selected tooling requires it. Never add real secrets.
- Verify that the initial Angular application starts and produces a successful production build.
- Verify that the initial test command runs; if the scaffold has no tests yet, document that accurately rather than claiming tests passed.
- Inspect the installed OpenSpec tooling and documentation. Initialize or prepare the OpenSpec workspace using the currently supported command, without inventing CLI syntax.
- Create the minimum repository documentation needed to explain the bootstrap result and how to continue with Stage 1.
- Record the actual versions of Node.js, npm, Angular CLI, Angular packages and the selected package manager.
- Record any deviations from the prescribed technology baseline.

Do not implement the full content pipeline, Firebase rules, Cloudflare routing, application features or other Stage 1 deliverables during Phase 0 unless they are strictly required to make the initial project scaffold build.

### Phase 0 exit gate

Phase 0 is complete only when:
- A valid root `package.json` exists.
- Exactly one package manager and corresponding lockfile are established.
- Dependencies install reproducibly from the lockfile.
- The Angular workspace is valid.
- The application starts.
- The production build succeeds.
- The available initial test command has been executed and its result is reported.
- Basic setup instructions are documented.
- OpenSpec readiness and any required initialization are documented.
- No secrets or generated build artifacts are committed.
- All deviations and blockers are listed.

After meeting this gate, stop. Provide the Phase 0 report and wait for explicit user approval before starting Stage 1.

**0.2. Scope boundary&#x20;**

Project Bootstrap and Phase 0 do not replace Stage 1. Stage 1 remains the Foundation phase described in Section 28 and must be started only after Phase 0 approval. Do not silently merge the two phases or mark Stage 1 requirements complete merely because the initial Angular scaffold builds.

**1. Product definition&#x20;**

Build **¡Hola! Испански**, a Spanish-learning platform for Bulgarian-speaking learners.&#x20;

The initial curriculum targets CEFR A1. The architecture must support future levels A2, B1, B2, C1 and C2 without requiring a redesign.&#x20;

**Product goals&#x20;**

- Structured Spanish learning.&#x20;
- Clear Bulgarian grammar explanations.&#x20;
- Contextual vocabulary learning.&#x20;
- Reading, writing, listening and grammar practice.&#x20;
- Reusable exercises and formal tests.&#x20;
- Spaced-repetition flashcards.&#x20;
- Learning progress tracking.&#x20;
- Responsive desktop and mobile experience.&#x20;
- Offline learning.&#x20;
- Optional account and multi-device synchronization.&#x20;

**Product principles&#x20;**

- Content quality is more important than content quantity.&#x20;
- Learning content is version-controlled in Git.&#x20;
- User progress is stored locally first.&#x20;
- Cloud synchronization is optional.&#x20;
- The application remains useful without an account.&#x20;
- No advertising.&#x20;
- No unnecessary tracking.&#x20;
- No artificial gamification, streaks or leaderboards.&#x20;
- No mandatory AI API or paid service.&#x20;
- Accessibility is a core requirement.&#x20;

**2. Technology and architectural baseline&#x20;**

Use the latest stable versions available at implementation time. Pin dependencies and document the exact versions used.&#x20;

￼&#x20;

**Framework requirements&#x20;**

- TypeScript strict mode.&#x20;
- Standalone components.&#x20;
- Lazy-loaded feature routes.&#x20;
- Angular-supported lifecycle and rendering APIs.&#x20;
- No unnecessary dependencies.&#x20;
- No direct DOM manipulation unless necessary.&#x20;
- Browser-only APIs must not execute during prerendering.&#x20;
- No mandatory custom application backend.&#x20;

Use Angular Material where it improves consistency and accessibility. Use Lucide icons consistently.&#x20;

**Explicit restrictions&#x20;**

- Do not use @angular/localize for runtime language selection.&#x20;
- Do not generate separate /bg/ and /es/ application builds.&#x20;
- Do not use Google Fonts CDN.&#x20;
- Bundle locally licensed fonts when needed.&#x20;
- Do not introduce an external runtime translation service.&#x20;

The interface language must be switchable at runtime without rebuilding the application.&#x20;

**Development tooling&#x20;**

Inspect existing tooling before introducing alternatives.&#x20;

Preserve working repository tools unless there is a concrete technical reason to change them.&#x20;

If the repository is new, choose and document compatible tools:&#x20;

- ESLint for linting.&#x20;
- Prettier for formatting.&#x20;
- Angular-supported unit testing.&#x20;
- Vitest only if compatibility with the installed Angular version and project setup is verified.&#x20;
- Otherwise use the Angular-supported default test runner, such as the configured Jasmine/Karma stack.&#x20;

Do not install multiple competing test runners or formatters.&#x20;

**3. Application structure and boundaries&#x20;**

Use a modular architecture.&#x20;

Suggested structure:&#x20;

src/&#x20;

&#x20; app/&#x20;

&#x20;   core/&#x20;

&#x20;     auth/&#x20;

&#x20;     configuration/&#x20;

&#x20;     persistence/&#x20;

&#x20;     synchronization/&#x20;

&#x20;     routing/&#x20;

&#x20;     services/&#x20;



&#x20;   shared/&#x20;

&#x20;     components/&#x20;

&#x20;     directives/&#x20;

&#x20;     pipes/&#x20;

&#x20;     models/&#x20;



&#x20;   features/&#x20;

&#x20;     dashboard/&#x20;

&#x20;     courses/&#x20;

&#x20;     lessons/&#x20;

&#x20;     dictionary/&#x20;

&#x20;     grammar/&#x20;

&#x20;     flashcards/&#x20;

&#x20;     exercises/&#x20;

&#x20;     tests/&#x20;

&#x20;     progress/&#x20;

&#x20;     settings/&#x20;



&#x20;   content/&#x20;

&#x20;     loaders/&#x20;

&#x20;     models/&#x20;



&#x20; assets/&#x20;

&#x20;   images/&#x20;

&#x20;   fonts/&#x20;



public/&#x20;

&#x20; data/&#x20;

&#x20;   manifests/&#x20;

&#x20;   curriculum/&#x20;

&#x20;   dictionary/&#x20;

&#x20;   grammar/&#x20;

&#x20;   exercises/&#x20;

&#x20;   tests/&#x20;

&#x20;   h5p/&#x20;

&#x20;   media/&#x20;



content/&#x20;

&#x20; curriculum/&#x20;

&#x20; dictionary/&#x20;

&#x20; grammar/&#x20;

&#x20; exercises/&#x20;

&#x20; tests/&#x20;

&#x20; h5p/&#x20;

&#x20; media/&#x20;



scripts/&#x20;

&#x20; content-validation/&#x20;

&#x20; content-compilation/&#x20;

&#x20; build-validation/&#x20;

&#x20; performance/&#x20;



openspec/&#x20;

&#x20; specs/&#x20;

&#x20; changes/&#x20;



docs/&#x20;

&#x20; architecture/&#x20;

&#x20; development/&#x20;

&#x20; deployment/&#x20;

&#x20; operations/&#x20;

Adjust the exact structure if the existing repository has a better established convention. Document deviations.&#x20;

**Architectural boundaries&#x20;**

Keep these areas independent:&#x20;

1. Presentation.&#x20;
2. Learning domain logic.&#x20;
3. Content authoring and compilation.&#x20;
4. Local persistence.&#x20;
5. Remote persistence and synchronization.&#x20;
6. Authentication.&#x20;
7. External integrations.&#x20;

Do not put Firestore logic in UI components.&#x20;

Do not make content files depend on Angular components.&#x20;

Do not couple the content compiler to browser runtime code.&#x20;

**Runtime content loading&#x20;**

Generated learning content must not be statically imported into application feature bundles.&#x20;

Use public/data/ as the initial runtime content distribution strategy.&#x20;

Load manifests and content partitions through lazy HTTP fetch requests.&#x20;

Requirements:&#x20;

- Load only the required content partition.&#x20;
- Use separate files for appropriate levels, topics or dictionary partitions.&#x20;
- Verify successful HTTP responses.&#x20;
- Verify expected Content-Type.&#x20;
- Validate response shape against runtime-safe schemas.&#x20;
- Handle missing or outdated content.&#x20;
- Cache appropriate public content safely.&#x20;
- Do not bundle the YAML parser into browser JavaScript.&#x20;
- Do not statically import the entire dictionary or curriculum.&#x20;

A future dynamic import() strategy may be evaluated only if it provides measurable benefits and preserves the same loading boundaries.&#x20;

**4. Languages and localization&#x20;**

Support two interface languages:&#x20;

- Bulgarian.&#x20;
- Spanish.&#x20;

Spanish is the language being learned. Bulgarian is the primary explanation language.&#x20;

**Interface language&#x20;**

The user can change the application interface language at runtime.&#x20;

Externalize all interface strings.&#x20;

Do not hardcode user-facing strings in feature components.&#x20;

**Learning content modes&#x20;**

Support two independent content modes:&#x20;

1. Spanish-only.&#x20;
2. Spanish + Bulgarian explanations.&#x20;

The interface language and learning content mode must be independent.&#x20;

Examples:&#x20;

- Bulgarian interface + Spanish-only lesson.&#x20;
- Bulgarian interface + bilingual lesson.&#x20;
- Spanish interface + Spanish-only lesson.&#x20;
- Spanish interface + bilingual lesson.&#x20;

**Content visibility&#x20;**

Use explicit content-language metadata.&#x20;

Spanish-only mode must hide Bulgarian explanation blocks without hiding Spanish learning material.&#x20;

Bilingual mode displays both.&#x20;

Do not infer language visibility from interface language.&#x20;

Apply the same language-visibility rules to:&#x20;

- bg blocks.&#x20;
- [example.bg](https://example.bg/) fields.&#x20;
- Inline Bulgarian glosses.&#x20;
- Bulgarian audio transcripts.&#x20;
- Bulgarian captions and subtitles.&#x20;
- Any future Bulgarian-specific content block.&#x20;

A Spanish-only mode must not accidentally expose Bulgarian explanatory text through nested blocks, audio metadata or alternate renderers.&#x20;

**Language quality&#x20;**

- Correct Spanish accents and punctuation.&#x20;
- Natural Bulgarian explanations.&#x20;
- Consistent grammar terminology.&#x20;
- Unicode-safe content processing.&#x20;
- Locale-aware sorting and search.&#x20;

**5. Curriculum and learning domain&#x20;**

The initial release focuses on A1.&#x20;

The domain model must support all CEFR levels from A1 through C2.&#x20;

**Curriculum hierarchy&#x20;**

CEFR Level&#x20;

&#x20; └── Course&#x20;

&#x20;      └── Module&#x20;

&#x20;           └── Lesson&#x20;

&#x20;                ├── Objectives&#x20;

&#x20;                ├── Vocabulary&#x20;

&#x20;                ├── Grammar&#x20;

&#x20;                ├── Examples&#x20;

&#x20;                ├── Exercises&#x20;

&#x20;                ├── Reading&#x20;

&#x20;                ├── Listening&#x20;

&#x20;                └── Review&#x20;

Every lesson must have measurable learning objectives.&#x20;

A lesson may contain different combinations of learning blocks. Do not require every lesson to have the same structure.&#x20;

**Lesson content&#x20;**

Support:&#x20;

- Introduction.&#x20;
- Learning objectives.&#x20;
- Explanations.&#x20;
- Examples.&#x20;
- Vocabulary.&#x20;
- Grammar references.&#x20;
- Guided practice.&#x20;
- Independent exercises.&#x20;
- Review.&#x20;
- Completion metadata.&#x20;

**6. Content authoring, YAML and Markdown security&#x20;**

Use YAML 1.2 as the structured authoring format, Markdown for prose and generated JSON for runtime consumption.&#x20;

Content lives in Git, not Firestore.&#x20;

**YAML requirements&#x20;**

Use a YAML 1.2-compliant parser and schema validation.&#x20;

Explicitly require:&#x20;

- uniqueKeys: true or the parser’s verified equivalent.&#x20;
- Duplicate mapping-key rejection.&#x20;
- Duplicate content-ID rejection.&#x20;
- Explicit schema validation.&#x20;
- YAML 1.2 scalar behavior.&#x20;
- Rejection or explicit quoting of ambiguous values.&#x20;

Do not allow YAML 1.1 implicit boolean behavior to silently convert values such as:&#x20;

enabled: yes&#x20;

visible: no&#x20;

mode: on&#x20;

Use explicit booleans:&#x20;

enabled: true&#x20;

visible: false&#x20;

If the parser supports configurable schemas, select one that implements the required YAML 1.2 behavior.&#x20;

Validation errors must include:&#x20;

- File path.&#x20;
- Line number.&#x20;
- Column number.&#x20;
- Error description.&#x20;
- Relevant content identifier, when available.&#x20;

**Content IDs&#x20;**

Use one canonical content identifier policy:&#x20;

^[a-z0-9-]+$&#x20;

Apply it consistently to content IDs and content references.&#x20;

IDs must be stable and must not be generated randomly during compilation.&#x20;

This regex applies to content IDs only. Do not force Firebase UIDs, device UUIDs or other external identifiers into this format.&#x20;

**Content compilation&#x20;**

YAML + Markdown&#x20;

&#x20;      \|&#x20;

&#x20;      v&#x20;

YAML 1.2 parsing&#x20;

&#x20;      \|&#x20;

&#x20;      v&#x20;

Schema validation&#x20;

&#x20;      \|&#x20;

&#x20;      v&#x20;

Markdown AST parsing&#x20;

&#x20;      \|&#x20;

&#x20;      v&#x20;

Directive validation&#x20;

&#x20;      \|&#x20;

&#x20;      v&#x20;

HTML/security validation&#x20;

&#x20;      \|&#x20;

&#x20;      v&#x20;

Typed ContentBlock[]&#x20;

&#x20;      \|&#x20;

&#x20;      v&#x20;

Generated JSON&#x20;

&#x20;      \|&#x20;

&#x20;      v&#x20;

public/data/&#x20;

The build pipeline must be deterministic.&#x20;

Generated JSON must never be manually edited.&#x20;

**Markdown AST and custom directives&#x20;**

Use an AST-based Markdown parser.&#x20;

Do not parse Markdown directives using regular expressions.&#x20;

Define a documented grammar for every supported custom directive.&#x20;

Unknown directives must fail compilation.&#x20;

Example conceptual syntax:&#x20;

\# Lesson title&#x20;



Spanish explanation.&#x20;



:::bg&#x20;

Обяснение на български.&#x20;



\*\*Удебелен текст\*\* и списък:&#x20;



\- Първа точка.&#x20;

\- Втора точка.&#x20;

:::&#x20;



:::example&#x20;

es: "Me llamo Ana."&#x20;

bg: "Казвам се Ана."&#x20;

:::&#x20;



:::vocabulary&#x20;

word: casa&#x20;

:::&#x20;



:::grammar&#x20;

topic: definite-articles&#x20;

:::&#x20;



:::audio&#x20;

src: /media/greetings.mp3&#x20;

transcript:&#x20;

&#x20; es: "Buenos días."&#x20;

&#x20; bg: "Добро утро."&#x20;

:::&#x20;

**Structured directive value rule:** For directives that accept key/value fields (such as :::example and :::audio), parse their body as a strict YAML 1.2 subset. Values containing colons (:), quotes, or inline constructs like {{bg:...}} MUST be quoted (or use block scalars | / >), avoiding ambiguous parsing.&#x20;

The exact syntax may be adjusted to the chosen parser, but it must be formally documented and unambiguous.&#x20;

**Directive nesting rules&#x20;**

Define and enforce the following rules:&#x20;

1. :::bg may contain ordinary Markdown syntax, including paragraphs, emphasis, lists and links.&#x20;
2. :::bg may not contain another :::bg block.&#x20;
3. Custom directive nesting is forbidden by default.&#x20;
4. A directive may contain structured fields only where its schema explicitly permits them.&#x20;
5. Unknown nested directives must fail compilation.&#x20;
6. Unclosed directives must fail compilation with line and column diagnostics.&#x20;
7. Closing delimiters must match their opening directive.&#x20;
8. The parser must not silently reinterpret malformed directives as ordinary text.&#x20;

If a future content requirement needs nested blocks, introduce a separately specified and tested grammar rather than weakening the default rules.&#x20;

**Inline Bulgarian glosses&#x20;**

If short Bulgarian glosses are needed inside Spanish examples, define an explicit inline AST construct.&#x20;

Example conceptual syntax:&#x20;

Me llamo {{bg:казвам се}} Ana.&#x20;

Requirements:&#x20;

- The inline construct must be parsed by the Markdown AST pipeline.&#x20;
- It must not be implemented through a browser-side regular expression.&#x20;
- It must compile into a typed inline node.&#x20;
- It must be rendered only in bilingual content mode.&#x20;
- It must be completely omitted in Spanish-only mode.&#x20;
- It must not allow arbitrary HTML.&#x20;

If inline glosses are not required in the initial content set, keep the parser capability documented but do not implement unnecessary complexity in Stage 1.&#x20;

**Typed content blocks&#x20;**

Support typed blocks such as:&#x20;

- paragraph&#x20;
- heading&#x20;
- list&#x20;
- quote&#x20;
- example&#x20;
- vocabulary&#x20;
- grammar&#x20;
- note&#x20;
- warning&#x20;
- table&#x20;
- image&#x20;
- audio&#x20;
- exercise&#x20;
- h5p reference&#x20;
- bg (Bulgarian explanation)&#x20;

The Bulgarian explanation block must be explicitly identifiable:&#x20;

interface BulgarianExplanationBlock {&#x20;

&#x20; type: 'bg';&#x20;

&#x20; content: MarkdownNode[];&#x20;

}&#x20;

The exact type may use the parser’s AST representation.&#x20;

The runtime renderer must respect the selected content mode.&#x20;

For structured examples:&#x20;

interface ExampleBlock {&#x20;

&#x20; type: 'example';&#x20;

&#x20; es: string;&#x20;

&#x20; bg?: string;&#x20;

}&#x20;

For audio transcripts, use explicit language metadata rather than an untyped string.&#x20;

**Raw HTML prohibition&#x20;**

Raw HTML inside authored Markdown is forbidden.&#x20;

Specifically reject:&#x20;

- \<script>&#x20;
- \<iframe>&#x20;
- \<audio>&#x20;
- \<video>&#x20;
- arbitrary \<div> or other HTML elements&#x20;
- inline event handlers such as onclick&#x20;
- javascript: URLs&#x20;
- unapproved embedded resources&#x20;
- arbitrary HTML attributes&#x20;

Do not rely on browser rendering to make untrusted HTML safe.&#x20;

If limited HTML support is ever required, it must be separately approved, parsed and sanitized using a strict allowlist. The default policy is no raw HTML.&#x20;

Generate HTML only through trusted application components and validated content blocks.&#x20;

**Browser bundle&#x20;**

The YAML parser, content compiler and authoring-time validation dependencies must remain build-time dependencies.&#x20;

They must not appear in the browser bundle.&#x20;

Add a build check that detects accidental inclusion of the YAML parser or content compilation packages in production JavaScript chunks.&#x20;

**7. Dictionary and vocabulary&#x20;**

Create a searchable Spanish dictionary.&#x20;

Each vocabulary entry supports:&#x20;

- Stable identifier.&#x20;
- Spanish word or expression.&#x20;
- Bulgarian translation.&#x20;
- Optional English translation.&#x20;
- Part of speech.&#x20;
- Gender.&#x20;
- Plural form.&#x20;
- Pronunciation.&#x20;
- Example sentences.&#x20;
- Bulgarian explanations.&#x20;
- CEFR level.&#x20;
- Category/topic.&#x20;
- Related words.&#x20;
- Synonyms and antonyms where appropriate.&#x20;
- Irregular forms.&#x20;
- Optional audio reference.&#x20;

**Features&#x20;**

- Search by Spanish.&#x20;
- Search by Bulgarian.&#x20;
- Accent-insensitive matching.&#x20;
- CEFR filtering.&#x20;
- Category filtering.&#x20;
- Part-of-speech filtering.&#x20;
- Word detail view.&#x20;
- Related words.&#x20;
- Add to flashcards.&#x20;
- Mark as known.&#x20;
- View learning status.&#x20;

Accent-insensitive search must not modify the canonical stored word.&#x20;

For example, corazon should be able to find corazón.&#x20;

**Custom vocabulary and cards&#x20;**

The data model must distinguish:&#x20;

- Built-in curriculum vocabulary.&#x20;
- User-created vocabulary.&#x20;
- User-created flashcards.&#x20;
- User notes attached to vocabulary.&#x20;

Custom content must have stable identifiers and explicit ownership.&#x20;

Deleting a custom card or note must create a synchronization tombstone, not merely remove the local record.&#x20;

See Sections 14 and 15.&#x20;

**Known-word behavior&#x20;**

Marking a word as known is different from mastering it through flashcard reviews.&#x20;

Manual known status must:&#x20;

- Be stored separately.&#x20;
- Be visible in the UI.&#x20;
- Preserve previous review history.&#x20;
- Not silently erase scheduling data.&#x20;
- Support returning the word to active study.&#x20;

Define exactly how known words affect statistics.&#x20;

**8. Grammar knowledge base&#x20;**

Create a structured grammar reference.&#x20;

Each grammar topic supports:&#x20;

- Stable identifier.&#x20;
- Spanish title.&#x20;
- Bulgarian title.&#x20;
- CEFR level.&#x20;
- Explanation.&#x20;
- Rules.&#x20;
- Examples.&#x20;
- Exceptions.&#x20;
- Common mistakes.&#x20;
- Related vocabulary.&#x20;
- Related lessons.&#x20;
- Related exercises.&#x20;
- Related grammar topics.&#x20;

Categories include:&#x20;

- Nouns.&#x20;
- Articles.&#x20;
- Gender and number.&#x20;
- Adjectives.&#x20;
- Pronouns.&#x20;
- Verbs.&#x20;
- Verb tenses.&#x20;
- Prepositions.&#x20;
- Adverbs.&#x20;
- Sentence structure.&#x20;
- Questions.&#x20;
- Negation.&#x20;
- Conjunctions.&#x20;

Allow a grammar topic to belong to multiple categories.&#x20;

**9. Exercises, tests and immutable attempts&#x20;**

Support reusable exercise types:&#x20;

- Single choice.&#x20;
- Multiple choice.&#x20;
- True/false.&#x20;
- Fill in the blank.&#x20;
- Matching.&#x20;
- Sentence ordering.&#x20;
- Translation.&#x20;
- Text input.&#x20;
- Error correction.&#x20;
- Reading comprehension.&#x20;
- Listening comprehension.&#x20;

Every exercise must have:&#x20;

- Stable identifier.&#x20;
- Exercise type.&#x20;
- CEFR level.&#x20;
- Instructions.&#x20;
- Content.&#x20;
- Expected answer or evaluation criteria.&#x20;
- Explanation.&#x20;
- Optional hints.&#x20;
- Related vocabulary and grammar references.&#x20;

Use deterministic evaluation wherever possible.&#x20;

Do not require a paid AI API for exercise evaluation.&#x20;

**Formal tests&#x20;**

Support:&#x20;

- Test identifier.&#x20;
- CEFR level.&#x20;
- Questions.&#x20;
- Scoring rules.&#x20;
- Pass threshold.&#x20;
- Optional time limit.&#x20;
- Attempt history.&#x20;
- Result summary.&#x20;

Each test attempt must preserve the content version used when the attempt was created.&#x20;

Use an immutable attempt model.&#x20;

Once a test attempt is created, it must not be editable through normal client updates.&#x20;

**Firestore testAttempts contract&#x20;**

Firestore Security Rules must explicitly reject updates to immutable attempts:&#x20;

allow update: if false;&#x20;

The exact rule must be scoped correctly to testAttempts.&#x20;

The create rule must validate:&#x20;

- The authenticated user owns the parent account.&#x20;
- The document ID matches request.resource.data.attemptId.&#x20;
- attemptId is a non-empty valid string.&#x20;
- contentVersion is present and non-empty.&#x20;
- contentVersion follows the application’s documented version format.&#x20;
- Required attempt fields are present.&#x20;
- The document contains no unexpected fields.&#x20;
- The attempt’s ownership and identity cannot be spoofed.&#x20;

Conceptual example:&#x20;

allow create: if request.auth != null&#x20;

&#x20; && request.auth.uid == uid&#x20;

&#x20; && request.resource.data.attemptId == attemptId&#x20;

&#x20; && request.resource.data.contentVersion is string&#x20;

&#x20; && request.resource.data.contentVersion.size() > 0;&#x20;

This is only a minimum conceptual example. Implement the complete field validation against the actual attempt schema.&#x20;

Allow owner-authorized deletion only if required by the documented GDPR deletion process.&#x20;

Do not allow client updates.&#x20;

Test the actual rules with the Firebase Emulator Suite.&#x20;

**10. Flashcards and spaced repetition&#x20;**

Implement a transparent SM-2-inspired scheduling algorithm.&#x20;

Do not claim strict equivalence to original SM-2 unless verified against its specification.&#x20;

**Internal review grades&#x20;**

￼&#x20;

Document the exact scheduling algorithm.&#x20;

**Card state&#x20;**

Each card supports:&#x20;

- Card type.&#x20;
- Mastery state.&#x20;
- Ease factor.&#x20;
- Interval.&#x20;
- Repetition count.&#x20;
- Lapse count.&#x20;
- Due epoch day.&#x20;
- Last review timestamp.&#x20;
- Last grade (0–5, stored as g in the packed tuple).&#x20;
- Last update metadata.&#x20;

**Mastery states&#x20;**

￼&#x20;

Define the exact threshold for state 2.&#x20;

State 3 must not be confused with review mastery.&#x20;

Document how every review grade changes the state.&#x20;

Marking a card as known must preserve historical review data unless the user explicitly resets it.&#x20;

**11. IndexedDB and local-first persistence&#x20;**

IndexedDB is the authoritative local persistence layer.&#x20;

The application must remain usable without an account or internet connection.&#x20;

Persist:&#x20;

- Learning progress.&#x20;
- Flashcard scheduling.&#x20;
- Settings.&#x20;
- Exercise results.&#x20;
- Test attempts.&#x20;
- Custom cards.&#x20;
- User notes.&#x20;
- Pending synchronization operations.&#x20;
- Device metadata.&#x20;
- Local device identity.&#x20;

**Requirements&#x20;**

- Versioned database schema.&#x20;
- Explicit migrations.&#x20;
- Atomic transactions for related changes.&#x20;
- Durable local writes before reporting success.&#x20;
- Safe handling of interrupted operations.&#x20;
- Multi-tab coordination.&#x20;
- No automatic loss of pending synchronization operations.&#x20;

**Device identity&#x20;**

Create a stable device identifier for each browser installation.&#x20;

The identifier must:&#x20;

- Be a UUID.&#x20;
- Be generated locally.&#x20;
- Be stored in IndexedDB.&#x20;
- Be shared between tabs.&#x20;
- Remain stable across browser restarts.&#x20;
- Not be regenerated on every tab load.&#x20;

If local storage is cleared, treat the browser as a new device.&#x20;

Document the recovery behavior.&#x20;

**Atomic operation creation&#x20;**

Sequence allocation and queue insertion must happen in one IndexedDB transaction:&#x20;

1. Read the device sequence.&#x20;
2. Increment the sequence.&#x20;
3. Create the operation.&#x20;
4. Insert the operation into the pending queue.&#x20;
5. Commit the transaction.&#x20;

If any step fails, the transaction must roll back.&#x20;

This prevents duplicate or incorrectly allocated sequence numbers between concurrent tabs.&#x20;

**12. Firebase Authentication&#x20;**

Use Firebase Authentication with Google sign-in initially.&#x20;

Support:&#x20;

- Anonymous/local use.&#x20;
- Google sign-in.&#x20;
- Sign-out.&#x20;
- Authentication state restoration.&#x20;
- Account deletion.&#x20;

Browsing public learning content must not require authentication.&#x20;

Offline learning must not depend on Firebase availability.&#x20;

Do not expose tokens or private account data in logs.&#x20;

Handle expired sessions and authentication failures gracefully.&#x20;

**13. Firestore data model and security&#x20;**

Use Cloud Firestore on the Spark free tier initially.&#x20;

Firestore stores learner data, not source learning content.&#x20;

**Proposed structure&#x20;**

users/{uid}&#x20;

&#x20; profile&#x20;

&#x20; preferences&#x20;



users/{uid}/levels/{levelId}&#x20;

&#x20; aggregate progress&#x20;



users/{uid}/flashcardBuckets/{bucketId}&#x20;

&#x20; packed card states&#x20;



users/{uid}/syncMeta/devices&#x20;

&#x20; device registry and synchronization cursors&#x20;



users/{uid}/testAttempts/{attemptId}&#x20;

&#x20; immutable test attempts&#x20;



users/{uid}/stats/{periodId}&#x20;

&#x20; aggregated statistics&#x20;

Additional subcollections may be introduced only with documented requirements and corresponding security rules, indexing decisions and deletion handling.&#x20;

**Security rules&#x20;**

Enforce:&#x20;

- Authenticated ownership.&#x20;
- User isolation.&#x20;
- Allowed document structures.&#x20;
- Field validation.&#x20;
- Allowed operations.&#x20;
- Immutable test attempts.&#x20;
- No access to other users’ data.&#x20;

Do not rely on UI restrictions for security.&#x20;

Test rules with Firebase Emulator Suite.&#x20;

**ID contract&#x20;**

Use one canonical content ID regex:&#x20;

^[a-z0-9-]+$&#x20;

Validate IDs in the content compiler and runtime boundary.&#x20;

Firebase user IDs and external device UUIDs are separate identifiers and must not be forced into the content-ID format.&#x20;

**Dynamic map keys&#x20;**

Use Firestore FieldPath for dynamic map keys.&#x20;

Never construct dynamic field paths using unsafe dot notation.&#x20;

Example:&#x20;

import { FieldPath } from 'firebase/firestore';&#x20;



transaction.update(&#x20;

&#x20; bucketRef,&#x20;

&#x20; new FieldPath('cards', vocabularyId),&#x20;

&#x20; packedValue&#x20;

);&#x20;

Apply the same approach to dynamic device identifiers and other map keys.&#x20;

**14. Packed flashcard storage, device aliases and tombstones&#x20;**

Use compact packed card state to reduce Firestore document size and write overhead.&#x20;

**Tuple format&#x20;**

Store the encoding version once at bucket/document level.&#x20;

Use a documented per-card tuple:&#x20;

t,s,e,i,r,l,d,u,g,a,q&#x20;

Where:&#x20;

- t = card type.&#x20;
- s = mastery state (0–3).&#x20;
- e = ease factor × 100.&#x20;
- i = interval in days.&#x20;
- r = repetition count.&#x20;
- l = lapse count.&#x20;
- d = due epoch day.&#x20;
- u = last update epoch milliseconds.&#x20;
- g = last review grade (0–5; empty if manually marked known without a review).&#x20;
- a = short device alias.&#x20;
- q = per-device sequence number.&#x20;

Do not store a full UUID in every card tuple.&#x20;

**Device identity versus device alias&#x20;**

This distinction is mandatory.&#x20;

The full device UUID and the short numeric alias serve different purposes.&#x20;

**Local identity&#x20;**

The full deviceId UUID:&#x20;

- Is generated locally.&#x20;
- Is stored in IndexedDB.&#x20;
- Is included in LocalSyncOperation.&#x20;
- Is used for local operation ownership and sequence allocation.&#x20;
- Is available even when the device is offline.&#x20;

Never require an online alias before allowing local learning.&#x20;

**Remote alias&#x20;**

The short numeric alias:&#x20;

- Is assigned by Firestore.&#x20;
- Is unique within a user’s device registry.&#x20;
- Is stored in the packed tuple.&#x20;
- Is never independently invented by an offline device.&#x20;

Example:&#x20;

Local IndexedDB:&#x20;

&#x20; deviceId = "550e8400-e29b-41d4-a716-446655440000"&#x20;



Remote registry:&#x20;

&#x20; 1 -> "550e8400-e29b-41d4-a716-446655440000"&#x20;

&#x20; 2 -> "8d3e2d70-...."&#x20;

The tuple stores 1, not the UUID.&#x20;

**Alias allocation procedure&#x20;**

A completely new device must be able to learn offline before it has an alias.&#x20;

Required procedure:&#x20;

1. Generate and persist the full UUID locally.&#x20;
2. Create local learning operations using that UUID.&#x20;
3. Queue operations with the full UUID and per-device sequence.&#x20;
4. When online, start synchronization.&#x20;
5. In a Firestore transaction, read the device registry.&#x20;
6. If the UUID already has an alias, reuse it.&#x20;
7. Otherwise allocate the next unused alias.&#x20;
8. Persist the alias mapping.&#x20;
9. Use the assigned alias when writing the corresponding packed card state.&#x20;
10. Commit registry and card-state changes consistently.&#x20;

Alias allocation and the associated bucket update must be performed in the same Firestore transaction whenever they belong to the same synchronization unit.&#x20;

All transaction reads must happen before writes.&#x20;

If a synchronization unit spans too many documents for a safe bounded transaction, split it into explicit phases:&#x20;

- First establish the stable device alias.&#x20;
- Then apply card operations using that alias.&#x20;
- Keep the local operations pending until their corresponding card-state writes are confirmed.&#x20;
- Make both phases idempotent.&#x20;

A retry must reuse the existing alias.&#x20;

Never allocate a second alias for the same UUID.&#x20;

Aliases must not be silently reused.&#x20;

Unknown or inconsistent aliases must produce a recoverable synchronization error.&#x20;

**Device registry&#x20;**

Maintain a device registry in synchronization metadata.&#x20;

Each registered device should include:&#x20;

- Full UUID.&#x20;
- Short alias.&#x20;
- Registration timestamp.&#x20;
- Last successful synchronization.&#x20;
- Last acknowledged sequence.&#x20;
- Device status.&#x20;
- Optional retirement timestamp.&#x20;

Alias allocation must be atomic.&#x20;

A registry update must not overwrite an existing mapping.&#x20;

**Conflict metadata&#x20;**

Use:&#x20;

- lastUpdatedEpochMs.&#x20;
- Short device alias.&#x20;
- Per-device sequence.&#x20;

Define deterministic comparison and tie-breaking rules.&#x20;

A timestamp is a conflict-resolution hint, not proof of real-world chronological ordering.&#x20;

Explicitly account for device clock skew.&#x20;

The system must never claim that timestamps alone establish causal ordering.&#x20;

Where causality cannot be established, use a documented deterministic last-writer-wins policy and preserve sufficient metadata to make the decision repeatable.&#x20;

**Tombstones for deleted custom content&#x20;**

Deleting a custom card or note must not immediately erase its synchronization identity.&#x20;

Otherwise an offline device may later upload an old copy and resurrect the deleted content.&#x20;

Use tombstones.&#x20;

**Tombstone representation&#x20;**

A deletion record must contain enough information to identify and order the deletion.&#x20;

Conceptual model:&#x20;

interface DeletionTombstone {&#x20;

&#x20; entityId: string;&#x20;

&#x20; entityType: 'custom-card' | 'custom-note';&#x20;

&#x20; deletedAtEpochMs: number;&#x20;

&#x20; deviceId: string;&#x20;

&#x20; deviceAlias?: number;&#x20;

&#x20; sequence: number;&#x20;

&#x20; operationId: string;&#x20;

&#x20; contentVersion?: string;&#x20;

}&#x20;

The exact persisted representation may be compacted, but the semantic information must remain available.&#x20;

**Deletion behavior&#x20;**

1. A local delete action creates a tombstone in IndexedDB.&#x20;
2. The corresponding delete operation is added to the local synchronization queue.&#x20;
3. The local item is hidden from normal UI immediately.&#x20;
4. The tombstone remains available for synchronization.&#x20;
5. When online, the tombstone is synchronized to Firestore.&#x20;
6. Remote copies are removed or marked deleted according to the canonical data model.&#x20;
7. Older updates from offline devices must not override a newer deletion.&#x20;

**Conflict resolution&#x20;**

A deletion tombstone must participate in conflict resolution.&#x20;

If an incoming update is older than or causally superseded by a deletion, reject it.&#x20;

Do not allow an old offline card update to recreate a deleted card.&#x20;

If an explicit user restore feature is introduced in the future, restoration must be represented as a new operation with a new version or identity. It must not silently remove the tombstone.&#x20;

**Tombstone retention and size accounting&#x20;**

Do not automatically garbage-collect tombstones in the initial implementation.&#x20;

**Include tombstone bytes** in the serialized UTF-8 document size measurement against the 350 KB warning / 450 KB split thresholds (or store tombstones in a dedicated split-able bucket/subcollection if deleted custom items grow large).&#x20;

Retain tombstones until a safe cleanup algorithm has been designed and tested.&#x20;

A future cleanup algorithm must account for:&#x20;

- Every registered active device.&#x20;
- Per-device acknowledged sequence.&#x20;
- Device retirement.&#x20;
- Devices that have not synchronized for long periods.&#x20;
- Re-registration after local data loss.&#x20;
- Full reconciliation for returning devices.&#x20;

A tombstone may only be removed when the system can prove that no active or recoverable device can reintroduce an older version.&#x20;

If that proof cannot be established, retain the tombstone.&#x20;

Never use a simple fixed TTL as the sole deletion-safety mechanism.&#x20;

**Bucket sizing&#x20;**

Use conservative application limits:&#x20;

- Warning at approximately 350 KB.&#x20;
- Split at approximately 450 KB.&#x20;
- Stay safely below Firestore’s actual document size limit.&#x20;

Measure UTF-8 size (including tombstones and bucket metadata):&#x20;

new TextEncoder().encode(JSON.stringify(document)).byteLength&#x20;

Do not claim an exact compression ratio without a reproducible benchmark.&#x20;

Benchmark packed and verbose representations using representative datasets.&#x20;

Include the encoding version, registry metadata, tombstones and realistic document overhead in the benchmark.&#x20;

**Firestore indexing&#x20;**

Disable unnecessary indexing for large packed maps and arrays through firestore.indexes.json field overrides.&#x20;

Review every indexed field.&#x20;

Keep only indexes needed by actual queries.&#x20;

**15. Synchronization contract&#x20;**

Use an operation-based synchronization queue.&#x20;

The local queue is authoritative until the server confirms the operation.&#x20;

**Typed operation model&#x20;**

Use a discriminated union.&#x20;

Do not use Record\<string, unknown>.&#x20;

Each operation must include:&#x20;

- Stable operation ID.&#x20;
- Full device UUID.&#x20;
- Per-device sequence.&#x20;
- Operation type.&#x20;
- Typed payload.&#x20;
- Creation timestamp.&#x20;
- Optional content version.&#x20;
- Synchronization status.&#x20;

contentVersion is required for operations whose meaning depends on a particular content release, such as test attempts. It may be optional for operations such as preference changes.&#x20;

A delete operation must contain the entity identity and enough metadata to create or reproduce its tombstone.&#x20;

**Idempotency&#x20;**

Applying the same operation more than once must not corrupt state or create duplicate effects.&#x20;

Use stable operation IDs and server-side duplicate detection.&#x20;

**Synchronization procedure&#x20;**

1. Persist the learning action locally.&#x20;
2. Persist its operation in the local queue.&#x20;
3. Detect connectivity.&#x20;
4. Submit a bounded batch.&#x20;
5. Read all required remote state before transaction writes.&#x20;
6. Resolve conflicts deterministically.&#x20;
7. Resolve or allocate the device alias when required.&#x20;
8. Apply card changes or tombstones.&#x20;
9. Commit the Firestore transaction.&#x20;
10. Confirm the remote commit.&#x20;
11. Mark local operations synchronized.&#x20;

Never remove pending operations before server confirmation.&#x20;

**Batch management&#x20;**

- Keep transactions bounded.&#x20;
- Respect Firestore transaction limits.&#x20;
- Read before writing.&#x20;
- Use pagination for large queues.&#x20;
- Handle retries.&#x20;
- Handle duplicate delivery.&#x20;
- Handle missing sequence numbers.&#x20;
- Do not assume offline Firestore transactions are available.&#x20;

**Flush policy&#x20;**

Use:&#x20;

- Session completion.&#x20;
- Explicit user sync.&#x20;
- Idle debounce around 20–30 seconds.&#x20;
- A configurable dirty-operation threshold.&#x20;
- Supported application lifecycle events.&#x20;

Do not depend exclusively on browser unload events.&#x20;

**Offline behavior&#x20;**

When offline:&#x20;

- Continue learning.&#x20;
- Persist changes locally.&#x20;
- Queue operations.&#x20;
- Display sync status.&#x20;
- Retry when connectivity returns.&#x20;
- Never discard pending operations automatically.&#x20;
- Never require a remote device alias for local writes.&#x20;

**Multi-device reconciliation&#x20;**

When a device reconnects after a long offline period:&#x20;

- Retrieve current remote synchronization metadata.&#x20;
- Compare local operation cursors with remote acknowledged cursors.&#x20;
- Resolve pending operations deterministically.&#x20;
- Apply tombstones before allowing stale content to be restored.&#x20;
- Perform full reconciliation if the device’s previous cursor is no longer available.&#x20;
- Preserve unresolved operations for explicit recovery.&#x20;

**16. Firestore quotas and capacity planning&#x20;**

Design for Spark free-tier constraints, but verify current quotas before deployment.&#x20;

Reference values to verify against current Firebase documentation and Console:&#x20;

￼&#x20;

These figures are not permanent guarantees.&#x20;

**Capacity benchmark&#x20;**

Create a reproducible benchmark that measures:&#x20;

- Serialized document size.&#x20;
- Number of documents.&#x20;
- Reads per typical session.&#x20;
- Writes per typical session.&#x20;
- Synchronization batch sizes.&#x20;
- Storage growth per active user.&#x20;
- Index impact where measurable.&#x20;

Provide:&#x20;

- Small-user scenario.&#x20;
- Expected-user scenario.&#x20;
- High-growth scenario.&#x20;

Separate measured values, theoretical estimates, assumptions and platform overhead.&#x20;

Do not present user capacity estimates as guaranteed.&#x20;

Handle quota exhaustion without losing local progress.&#x20;

**Index configuration&#x20;**

Use field overrides to disable indexing on large maps and arrays that are never queried.&#x20;

Verify that the actual query set is still supported by the remaining indexes.&#x20;

Do not create speculative indexes.&#x20;

**17. Account export, deletion and privacy&#x20;**

**Export&#x20;**

Provide a portable export of personal learning data.&#x20;

Include:&#x20;

- Profile and preferences where appropriate.&#x20;
- Flashcard states.&#x20;
- Learning progress.&#x20;
- Exercise history.&#x20;
- Test attempts.&#x20;
- Custom cards and notes.&#x20;
- Relevant timestamps.&#x20;
- Content version references.&#x20;
- Tombstones where needed to preserve synchronization semantics.&#x20;

Do not export authentication secrets.&#x20;

**Account deletion&#x20;**

Deleting the parent user document does not delete Firestore subcollections.&#x20;

Explicitly enumerate and delete all known subcollections:&#x20;

- levels&#x20;
- flashcardBuckets&#x20;
- syncMeta&#x20;
- testAttempts&#x20;
- stats&#x20;
- any future subcollections&#x20;

Delete tombstones and device registry data as part of the account deletion process.&#x20;

**Deletion order&#x20;**

1. Confirm the user’s intent.&#x20;
2. Reauthenticate if required.&#x20;
3. Offer data export.&#x20;
4. Delete all subcollection documents.&#x20;
5. Verify the subcollections are empty.&#x20;
6. Delete the parent user document.&#x20;
7. Delete the Firebase Authentication account last.&#x20;
8. Clear local IndexedDB and pending synchronization operations.&#x20;

Use pagination and bounded deletion batches.&#x20;

Support partial failure and retry.&#x20;

Do not report deletion as complete until every required step succeeds.&#x20;

Explain what remains if deletion is interrupted.&#x20;

Owner-authorized delete permissions cannot be limited to a particular UI workflow. Document this accurately.&#x20;

**18. H5P and Lumi Cloud Free&#x20;**

Use Lumi Cloud Free as the initial H5P authoring and hosting platform.&#x20;

Do not introduce paid H5P subscriptions or self-hosted H5P infrastructure without approval.&#x20;

**Integration model&#x20;**

Content files must contain a typed H5P reference, not arbitrary HTML.&#x20;

Example conceptual metadata:&#x20;

type: h5p&#x20;

id: a1-greetings-activity&#x20;

deploymentUrl: null&#x20;

deploymentUrl: null is a valid unconfigured placeholder.&#x20;

Do not fabricate deployment URLs.&#x20;

The content compiler must distinguish configured and unconfigured H5P activities.&#x20;

Unconfigured activities must render a clear placeholder and must not break the lesson.&#x20;

**Security requirements&#x20;**

- No raw \<iframe> in authored content.&#x20;
- The application owns the embed component.&#x20;
- Use an explicit allowlist of exact verified Lumi origins.&#x20;
- Use an appropriate iframe sandbox policy.&#x20;
- Grant only permissions actually required.&#x20;
- Do not use wildcard origins.&#x20;
- Validate postMessage events against the exact expected origin.&#x20;
- Validate message structure and expected activity identity.&#x20;
- Do not trust messages from arbitrary frames.&#x20;
- Do not pass Firebase UID, email, authentication tokens or other personal information to Lumi.&#x20;
- Do not expose private account data in embed URLs.&#x20;
- Do not assume that H5P completion events are reliable unless verified.&#x20;

Do not include .h5p archives or authoring packages in the production application bundle.&#x20;

Keep H5P source packages outside the public runtime build unless a specific approved distribution requirement exists.&#x20;

**Verification&#x20;**

Verify actual Lumi Cloud Free capabilities before implementing integration.&#x20;

Document:&#x20;

- Hosting limitations.&#x20;
- Embed behavior.&#x20;
- Allowed origins.&#x20;
- Completion events.&#x20;
- Accessibility limitations.&#x20;
- Free-tier restrictions.&#x20;

**19. Angular static rendering and Cloudflare Pages&#x20;**

This is a critical architecture boundary.&#x20;

Use Angular static output and prerendering with explicit handling of client-only routes.&#x20;

**Angular rendering strategy&#x20;**

Use Angular static output mode where supported by the installed version.&#x20;

Verify the exact behavior of:&#x20;

- outputMode: "static"&#x20;
- ServerRoutePrerenderWithParams&#x20;
- RenderMode.Prerender&#x20;
- RenderMode.Client&#x20;
- PrerenderFallback.Client&#x20;

Do not assume APIs or configuration options have identical behavior across Angular versions.&#x20;

inject() inside getPrerenderParams() must be called synchronously before the first await.&#x20;

Use afterNextRender() for browser-only initialization where appropriate.&#x20;

**Public content routes&#x20;**

All published public content routes must be generated from content manifests at build time.&#x20;

Examples:&#x20;

- Courses.&#x20;
- Lessons.&#x20;
- Dictionary entries.&#x20;
- Grammar topics.&#x20;
- Policy/info pages (/privacy, /about when introduced).&#x20;

The build must enumerate every published route intended to be indexable or directly accessible.&#x20;

Do not rely on PrerenderFallback.Client as a substitute for generating published public routes.&#x20;

If a public content item is not present in the build manifest, it is not considered published and must not be expected to resolve dynamically.&#x20;

This is the chosen strategy.&#x20;

**Dynamic public content&#x20;**

A newly added dictionary word or lesson becomes publicly routable after the next successful build and deployment.&#x20;

Do not introduce a generic runtime fallback for arbitrary public content routes.&#x20;

This prevents conflict with the top-level 404 behavior.&#x20;

**Route classification&#x20;**

￼&#x20;

/ is the public landing page.&#x20;

/dashboard is a separate authenticated or user-specific application route.&#x20;

Do not leave a route unclassified.&#x20;

**Client-only routes and \_redirects&#x20;**

Use explicit Cloudflare Pages internal 200 rewrites to /index.csr.html only for client-only route families.&#x20;

The base paths and nested paths must both be handled.&#x20;

At minimum, include separate rules for:&#x20;

- /dashboard&#x20;
- /progress&#x20;
- /settings&#x20;
- /flashcards&#x20;
- /exercises&#x20;
- /exercises/\*&#x20;
- /tests&#x20;
- /tests/\*&#x20;

Do not assume /exercises/\* automatically matches /exercises.&#x20;

Do not assume /tests/\* automatically matches /tests.&#x20;

Verify Cloudflare’s exact redirect pattern semantics.&#x20;

Never add broad rewrites for:&#x20;

- /&#x20;
- /courses/\*&#x20;
- /lessons/\*&#x20;
- /dictionary/\*&#x20;
- /grammar/\*&#x20;

Cloudflare Pages rewrite behavior can shadow existing static assets.&#x20;

Test route precedence on an actual preview deployment.&#x20;

**Prerender format&#x20;**

Evaluate Angular’s supported prerender output format.&#x20;

The desired public URLs must be clean paths without mandatory trailing slashes.&#x20;

prerender.format: "file" is a candidate, not an unconditional assumption.&#x20;

Before adopting it:&#x20;

1. Verify support in the installed Angular version.&#x20;
2. Verify the exact configuration location.&#x20;
3. Inspect the generated output.&#x20;
4. Test extensionless URLs on Cloudflare Pages.&#x20;
5. Verify direct navigation and refresh behavior.&#x20;

If unsupported or incompatible, document the alternative and its URL consequences before proceeding.&#x20;

**index.html and index.csr.html&#x20;**

Do not treat these files as interchangeable.&#x20;

The static build may generate:&#x20;

- index.html containing prerendered homepage content.&#x20;
- index.csr.html containing the client-side application shell.&#x20;

Verify exact behavior for the installed Angular version.&#x20;

Do not rely on Cloudflare’s automatic SPA fallback to serve index.html for arbitrary routes.&#x20;

**Static 404 page&#x20;**

Include a top-level 404.html.&#x20;

It must be a lightweight, standalone, bilingual HTML page.&#x20;

Requirements:&#x20;

- Bulgarian and Spanish messages.&#x20;
- Minimal inline or locally available styles.&#x20;
- No dependency on the Angular application bundle.&#x20;
- No Firebase initialization.&#x20;
- No external font or script dependency.&#x20;
- Useful links back to / and public learning sections.&#x20;
- Accessible markup.&#x20;
- A meaningful page title.&#x20;
- \<meta name="robots" content="noindex">.&#x20;

The 404 page must work when JavaScript is disabled.&#x20;

Its purpose is to intentionally disable Cloudflare Pages’ automatic SPA fallback.&#x20;

All valid public routes must be prerendered.&#x20;

All valid client-only routes must have explicit CSR rewrites.&#x20;

Unknown routes must return HTTP 404.&#x20;

Do not silently serve the homepage for invalid paths.&#x20;

Do not add a generic Pages Function or Worker fallback without explicit approval.&#x20;

**Build artifact invariants&#x20;**

Automatically verify:&#x20;

- index.html exists.&#x20;
- index.csr.html exists if generated by the selected Angular strategy.&#x20;
- 404.html exists.&#x20;
- 404.html is standalone and contains no Angular bundle dependency.&#x20;
- \_headers exists.&#x20;
- \_redirects exists.&#x20;
- All published public routes have generated files.&#x20;
- Client-only routes have correct rewrites.&#x20;
- Base paths and wildcard paths are both covered.&#x20;
- Public content routes are not shadowed.&#x20;
- Unknown routes return 404 in deployment tests.&#x20;

Fail the build if required artifacts or invariants are missing.&#x20;

**Live preview verification&#x20;**

Local build success is not sufficient.&#x20;

Use real Cloudflare preview deployment tests when credentials and access are available.&#x20;

Verify:&#x20;

- Direct navigation to prerendered pages.&#x20;
- Direct navigation to client-only pages.&#x20;
- Refresh behavior.&#x20;
- Base route rewrites.&#x20;
- Nested route rewrites.&#x20;
- Unknown routes.&#x20;
- Content types.&#x20;
- Clean URL behavior.&#x20;
- Static assets.&#x20;
- Cache behavior.&#x20;

Explicitly test whether an internal 200 rewrite to /index.csr.html causes an unexpected HTTP 308 redirect.&#x20;

If a 308 occurs:&#x20;

- Identify the exact source of the redirect.&#x20;
- Inspect Cloudflare URL normalization and .html handling.&#x20;
- Correct the rewrite or hosting configuration.&#x20;
- Do not accept the deployment until the intended final URL and HTTP status are verified.&#x20;

Do not assume that a successful local rewrite test proves Cloudflare Pages behavior.&#x20;

**20. HTTP caching and security headers&#x20;**

Use Cloudflare Pages \_headers.&#x20;

Keep within documented Cloudflare limits:&#x20;

- Maximum 100 rules.&#x20;
- Maximum 2,000 characters per line.&#x20;

**Cache control&#x20;**

Use conservative caching for entry points and mutable manifests.&#x20;

Explicitly apply Cache-Control: no-cache to:&#x20;

- /index.html&#x20;
- /index.csr.html&#x20;
- /ngsw\.json, if generated&#x20;
- Application manifests.&#x20;
- Mutable content manifests.&#x20;
- Other deployment entry-point metadata.&#x20;

Use long-lived immutable caching only for fingerprinted assets whose names change when their content changes.&#x20;

Do not apply long-lived immutable caching to mutable JSON manifests.&#x20;

Verify actual response headers in Cloudflare preview and production deployments.&#x20;

**Content Security Policy&#x20;**

Create a restrictive CSP based on actual application requirements.&#x20;

Include only verified origins for:&#x20;

- Firebase Authentication.&#x20;
- Firestore.&#x20;
- Google sign-in.&#x20;
- Lumi Cloud.&#x20;
- Required application assets.&#x20;

Define appropriate directives:&#x20;

- default-src&#x20;
- script-src&#x20;
- style-src&#x20;
- img-src&#x20;
- font-src&#x20;
- connect-src&#x20;
- frame-src&#x20;
- object-src&#x20;
- base-uri&#x20;
- form-action&#x20;
- frame-ancestors&#x20;

Do not use broad wildcards.&#x20;

Do not weaken the policy to make an integration work without documenting the reason.&#x20;

**Other headers&#x20;**

Configure appropriate:&#x20;

- X-Content-Type-Options&#x20;
- Referrer-Policy&#x20;
- Permissions-Policy&#x20;
- HSTS where appropriate for the production domain.&#x20;

Test the actual browser policy.&#x20;

**Preview environments&#x20;**

Use supported Cloudflare host patterns to apply X-Robots-Tag: noindex to preview deployments.&#x20;

Verify project preview and branch/version preview URLs.&#x20;

**21. Cloudflare deployment and CI/CD&#x20;**

Use GitHub Actions as the single deployment authority.&#x20;

**Important deployment rule&#x20;**

Do not run automatic Cloudflare Git integration builds in parallel with GitHub Actions deployments.&#x20;

Choose one deployment pipeline.&#x20;

The selected architecture is:&#x20;

- GitHub repository.&#x20;
- GitHub Actions validation.&#x20;
- GitHub Actions deployment to Cloudflare Pages.&#x20;

Disable or avoid duplicate automatic Cloudflare Git builds.&#x20;

**Pull request validation&#x20;**

Run:&#x20;

- Dependency installation using the lockfile.&#x20;
- Formatting.&#x20;
- Linting.&#x20;
- Type checking.&#x20;
- Unit tests.&#x20;
- Content validation.&#x20;
- Content compilation.&#x20;
- Production build.&#x20;
- Artifact invariant checks.&#x20;
- Security configuration checks.&#x20;

**Deployment security&#x20;**

- Deploy production only from the approved production branch.&#x20;
- Use least-privilege GitHub permissions.&#x20;
- Protect production secrets.&#x20;
- Do not expose secrets to untrusted fork pull requests.&#x20;
- Separate preview and production environments.&#x20;
- Verify deployment outputs before using them in later workflow steps.&#x20;

Use cloudflare/wrangler-action\@v4 only after verifying its current interface and permissions.&#x20;

Never commit secrets.&#x20;

Document the required Cloudflare and GitHub configuration.&#x20;

**22. PWA and offline support&#x20;**

Implement PWA functionality where it provides genuine user value.&#x20;

Requirements:&#x20;

- Installable application.&#x20;
- Offline application shell.&#x20;
- Cached public content.&#x20;
- Safe cache versioning.&#x20;
- Update notifications.&#x20;
- No accidental loss of unsynchronized progress.&#x20;

Use IndexedDB for user progress.&#x20;

Do not use the service worker as the authoritative storage layer.&#x20;

Do not cache private user data in shared caches.&#x20;

Test:&#x20;

- First installation.&#x20;
- Offline startup.&#x20;
- Returning online.&#x20;
- Application updates.&#x20;
- Cache invalidation.&#x20;
- Interrupted synchronization.&#x20;

**23. UX, accessibility and search&#x20;**

**UX&#x20;**

Design a clean, modern and responsive learning interface.&#x20;

Support mobile, tablet and desktop; prioritize mobile usability.&#x20;

Include:&#x20;

- Clear navigation.&#x20;
- Visible learning progress.&#x20;
- Consistent lesson layout.&#x20;
- Minimal cognitive overload.&#x20;
- Clear exercise feedback.&#x20;
- Useful empty states.&#x20;
- Helpful errors.&#x20;
- Explicit offline and sync status.&#x20;
- Confirmation for destructive actions.&#x20;

Do not communicate state using color alone.&#x20;

**Accessibility&#x20;**

Target WCAG 2.2 AA where practical:&#x20;

- Keyboard navigation.&#x20;
- Visible focus indicators.&#x20;
- Semantic HTML.&#x20;
- Accessible labels.&#x20;
- Screen-reader status messages.&#x20;
- Sufficient contrast.&#x20;
- Reduced-motion support.&#x20;
- Accessible validation.&#x20;

**Search&#x20;**

Implement client-side search over loaded content partitions.&#x20;

Support:&#x20;

- Spanish vocabulary.&#x20;
- Bulgarian translations.&#x20;
- Grammar topics.&#x20;
- Lessons.&#x20;
- Courses.&#x20;

Support accent-insensitive matching where appropriate.&#x20;

Do not introduce a paid external search service.&#x20;

Use a replaceable search abstraction.&#x20;

**24. SEO and privacy&#x20;**

**SEO&#x20;**

Public content must be indexable.&#x20;

Provide:&#x20;

- Page titles.&#x20;
- Meta descriptions.&#x20;
- Canonical URLs.&#x20;
- Open Graph metadata.&#x20;
- Sitemap.&#x20;
- Robots rules.&#x20;
- Appropriate structured metadata.&#x20;

Generate sitemap entries from published content.&#x20;

Exclude:&#x20;

- Preview-only routes.&#x20;
- Private user pages.&#x20;
- Unpublished content.&#x20;
- Invalid routes.&#x20;

Verify that prerendered HTML contains meaningful content before client JavaScript executes.&#x20;

**Privacy&#x20;**

Collect only information needed for learning functionality.&#x20;

Do not introduce third-party analytics by default.&#x20;

Document:&#x20;

- Local data.&#x20;
- Firestore data.&#x20;
- Firebase authentication data.&#x20;
- Lumi data.&#x20;
- Data transfers.&#x20;
- Retention.&#x20;
- Export.&#x20;
- Deletion.&#x20;

Do not put personal learning data in public content bundles.&#x20;

Do not expose personal information in URLs or logs.&#x20;

**25. Testing and quality assurance&#x20;**

Testing is mandatory.&#x20;

**Unit tests&#x20;**

Cover:&#x20;

- Domain models.&#x20;
- YAML validation.&#x20;
- Duplicate mapping keys.&#x20;
- Markdown AST compilation.&#x20;
- Directive nesting rules.&#x20;
- Bulgarian content visibility.&#x20;
- Security validation.&#x20;
- Content references.&#x20;
- Search normalization.&#x20;
- Flashcard scheduling.&#x20;
- Packed tuple serialization (including g / lastGrade).&#x20;
- Packed tuple deserialization.&#x20;
- Device alias mapping.&#x20;
- Tombstone serialization & size accounting.&#x20;
- Tombstone conflict resolution.&#x20;
- Conflict resolution.&#x20;
- Sequence allocation.&#x20;
- Synchronization idempotency.&#x20;

**Integration tests&#x20;**

Cover:&#x20;

- IndexedDB persistence.&#x20;
- IndexedDB migrations.&#x20;
- Multiple tabs.&#x20;
- Offline queue.&#x20;
- Firestore synchronization.&#x20;
- Device alias allocation.&#x20;
- Repeated alias allocation.&#x20;
- Tombstone synchronization.&#x20;
- Stale update rejection.&#x20;
- Authentication restoration.&#x20;
- Firestore Security Rules.&#x20;
- Immutable test attempts.&#x20;
- Account deletion.&#x20;

**End-to-end tests&#x20;**

Cover:&#x20;

- First visit.&#x20;
- Language selection.&#x20;
- Content mode selection.&#x20;
- Course navigation.&#x20;
- Lesson completion.&#x20;
- Dictionary search.&#x20;
- Marking a word known.&#x20;
- Flashcard review.&#x20;
- Offline learning.&#x20;
- Reconnection.&#x20;
- Synchronization.&#x20;
- Sign-in.&#x20;
- Sign-out.&#x20;
- Data export.&#x20;
- Account deletion.&#x20;

**Failure testing&#x20;**

Simulate:&#x20;

- Network loss during sync.&#x20;
- Firestore transaction failure.&#x20;
- Duplicate operation delivery.&#x20;
- Missing operation sequence.&#x20;
- Concurrent tabs.&#x20;
- Clock skew.&#x20;
- Unknown device alias.&#x20;
- Alias allocation retry.&#x20;
- Partial account deletion.&#x20;
- Content version changes.&#x20;
- Invalid or malicious Markdown.&#x20;
- Invalid H5P messages.&#x20;
- Deletion on device A while device B remains offline.&#x20;
- Reconnection of a device with stale local data.&#x20;
- A stale update attempting to resurrect a tombstoned card.&#x20;

**Cloudflare tests&#x20;**

Local build success is not sufficient.&#x20;

Use real Cloudflare preview deployment tests when credentials and access are available.&#x20;

Test:&#x20;

- HTTP status codes.&#x20;
- Clean URLs.&#x20;
- Prerendered pages.&#x20;
- Client-only routes.&#x20;
- Base paths.&#x20;
- Nested paths.&#x20;
- Refresh behavior.&#x20;
- Unknown routes.&#x20;
- Content types.&#x20;
- Cache headers.&#x20;
- CSP.&#x20;
- Preview noindex.&#x20;
- 200 rewrite behavior.&#x20;
- Unexpected 308 redirects.&#x20;
- Static assets.&#x20;

**Firebase Emulator Suite&#x20;**

The Firebase Emulator Suite is a local testing capability.&#x20;

It does not require a live production Firebase project or production cloud credentials for ordinary local rule and integration testing.&#x20;

It does require the appropriate local tooling, including a compatible Java runtime where required.&#x20;

If the execution environment lacks a compatible Java runtime, mark the Emulator **configuration** as Configured and **execution** as Blocked (missing Java) rather than failing the entire Stage 1 gate.&#x20;

Do not classify emulator tests as blocked merely because production Firebase credentials are unavailable.&#x20;

Distinguish:&#x20;

- Local emulator verification.&#x20;
- Live Firebase project verification.&#x20;

**26. Performance and capacity&#x20;**

Measure rather than guess.&#x20;

Track:&#x20;

- Initial JavaScript bundle size.&#x20;
- Lazy-loaded feature bundles.&#x20;
- Content partition size.&#x20;
- First meaningful render.&#x20;
- Search latency.&#x20;
- IndexedDB operation latency.&#x20;
- Synchronization latency.&#x20;
- Offline startup.&#x20;

Do not load the complete dictionary or curriculum unnecessarily.&#x20;

Define performance budgets and enforce them in CI where practical.&#x20;

Benchmark packed Firestore representations using reproducible scripts.&#x20;

Separate actual measurements from theoretical estimates.&#x20;

**27. OpenSpec and documentation&#x20;**

Use OpenSpec for substantial features and architectural changes.&#x20;

Before implementation:&#x20;

1. Inspect existing specifications.&#x20;
2. Identify affected capabilities.&#x20;
3. Create or update the relevant change.&#x20;
4. Document assumptions.&#x20;
5. Define acceptance criteria.&#x20;
6. Review the change.&#x20;
7. Implement only after the specification is coherent.&#x20;

After implementation:&#x20;

1. Run relevant tests.&#x20;
2. Update specifications.&#x20;
3. Record deviations.&#x20;
4. Document decisions.&#x20;
5. Complete or archive the change using the installed OpenSpec workflow.&#x20;

Maintain:&#x20;

docs/&#x20;

&#x20; architecture/&#x20;

&#x20;   overview\.md&#x20;

&#x20;   application-architecture.md&#x20;

&#x20;   content-pipeline.md&#x20;

&#x20;   data-model.md&#x20;

&#x20;   synchronization.md&#x20;

&#x20;   hosting-and-routing.md&#x20;

&#x20;   security.md&#x20;

&#x20;   adr/&#x20;



&#x20; development/&#x20;

&#x20;   setup.md&#x20;

&#x20;   local-development.md&#x20;

&#x20;   testing.md&#x20;

&#x20;   content-authoring.md&#x20;



&#x20; deployment/&#x20;

&#x20;   cloudflare-pages.md&#x20;

&#x20;   firebase-setup.md&#x20;

&#x20;   github-actions.md&#x20;

&#x20;   environment-variables.md&#x20;



&#x20; operations/&#x20;

&#x20;   firestore-capacity.md&#x20;

&#x20;   account-deletion.md&#x20;

&#x20;   backup-and-recovery.md&#x20;

&#x20;   troubleshooting.md&#x20;

Use Architecture Decision Records for significant long-term decisions.&#x20;

**28. Roadmap&#x20;**

The authorized initial execution sequence is **Project Bootstrap → Phase 0**. Stage 1 is the next planned phase, but it requires explicit user approval after the Phase 0 report.

**Project Bootstrap — Create or verify the Angular project&#x20;**

- Inspect the repository read-only to protect existing work.
- If no valid Angular project exists, create it using the verified Angular CLI project generator.
- Generate the root `package.json` as part of the actual Angular project scaffold.
- Install dependencies and generate exactly one corresponding lockfile.
- Do not create a placeholder manifest with `npm init -y` and then assemble the Angular project separately.
- If a valid project already exists, preserve it and verify its manifest and lockfile rather than recreating it.

**Phase 0 — Project foundation and execution readiness&#x20;**

- Verify Node.js, npm and Angular compatibility.
- Verify the Angular workspace and package manifest.
- Verify reproducible dependency installation from the lockfile.
- Establish minimal development, build and test scripts.
- Preserve the scaffold's compatible test runner.
- Add or verify `.gitignore` and setup documentation.
- Add non-secret environment templates only where needed.
- Verify application startup and production build.
- Run the available initial test command and report the actual result.
- Inspect and initialize/prepare OpenSpec using verified tooling.
- Document versions, setup commands, deviations and blockers.
- Stop and wait for explicit approval before Stage 1.

**Stage 1 — Foundation (requires approval after Phase 0)&#x20;

- Inspect repository and existing implementation.&#x20;
- Verify framework and dependency versions.&#x20;
- Establish or correct project structure.&#x20;
- Configure strict TypeScript.&#x20;
- Configure Angular routing.&#x20;
- Configure SCSS, Angular Material and Lucide.&#x20;
- Establish runtime localization foundations.&#x20;
- Establish content schemas.&#x20;
- Configure YAML 1.2 validation.&#x20;
- Implement Markdown AST compiler foundation.&#x20;
- Implement raw HTML rejection and security validation.&#x20;
- Establish generated JSON loading architecture.&#x20;
- Establish OpenSpec structure.&#x20;
- Configure Angular static rendering.&#x20;
- Establish Cloudflare routing and 404 strategy.&#x20;
- Create \_headers and \_redirects.&#x20;
- Establish Firebase configuration foundations.&#x20;
- Create Firestore rules and indexes foundations.&#x20;
- Configure local Firebase Emulator Suite.&#x20;
- Configure GitHub Actions validation.&#x20;
- Add documentation.&#x20;
- Add automated tests and build invariants.&#x20;

Do not implement:&#x20;

- Full A1 curriculum.&#x20;
- Full dictionary.&#x20;
- Complete grammar database.&#x20;
- Flashcard UI.&#x20;
- Complete spaced repetition.&#x20;
- Full Firestore synchronization.&#x20;
- H5P activities.&#x20;
- Full account deletion UI.&#x20;
- Future CEFR curricula.&#x20;

**Stage 2 — Content foundation&#x20;**

Complete content schemas, compiler, A1 curriculum, initial vocabulary, grammar reference, and content quality validation.&#x20;

**Stage 3 — Learning interface&#x20;**

Dashboard, courses, lessons, dictionary, grammar reference, search, localization.&#x20;

**Stage 4 — Exercises and flashcards&#x20;**

Exercise engine, evaluation, flashcard interface, scheduling algorithm, packed tuple codec, benchmarks.&#x20;

**Stage 5 — Persistence and synchronization&#x20;**

IndexedDB, Firebase Authentication, Firestore data model, operation queue, idempotent synchronization, multi-device conflict resolution, device alias registry, tombstone handling, data export, account deletion, emulator-based tests.&#x20;

**Stage 6 — H5P&#x20;**

Verify Lumi Cloud Free, create representative activities, integrate embeds, verify CSP and sandboxing, verify completion events.&#x20;

**Stage 7 — Formal tests and progress&#x20;**

Test engine, attempt history, statistics, progress dashboard.&#x20;

**Stage 8 — PWA and offline&#x20;**

Service worker, offline shell, content caching, update management, offline integration tests.&#x20;

**Stage 9 — Content expansion&#x20;**

Complete A1, add A2, prepare future B1–C2 content, improve accessibility and UX.&#x20;

**Stage 10 — Production readiness&#x20;**

Security, performance, GDPR, and Firestore capacity reviews; Cloudflare deployment verification; backup and recovery review; documentation review; final acceptance tests.&#x20;

**29. Stage 1 acceptance criteria&#x20;**

Separate repository-verifiable requirements from external account-dependent checks.&#x20;

**A. Local and automated acceptance criteria&#x20;**

These must be verifiable without production Cloudflare or Firebase credentials.&#x20;

**Repository and framework**&#x20;

- Repository inspected.&#x20;
- Framework versions documented.&#x20;
- Project builds successfully.&#x20;
- TypeScript strict mode enabled.&#x20;
- Standalone architecture configured.&#x20;
- Angular routing works.&#x20;
- No unnecessary dependencies introduced.&#x20;
- Linting and formatting tools documented.&#x20;
- Existing test runner preserved or a compatible choice documented.&#x20;

**Localization**&#x20;

- Spanish and Bulgarian runtime localization foundations exist.&#x20;
- Interface language is independent of learning content mode.&#x20;
- No @angular/localize build-based localization architecture.&#x20;
- No Google Fonts CDN dependency.&#x20;

**Content**&#x20;

- YAML 1.2 parser configured.&#x20;
- Duplicate YAML mapping keys rejected.&#x20;
- Duplicate IDs rejected.&#x20;
- YAML 1.1 implicit boolean behavior prevented.&#x20;
- Line and column diagnostics available.&#x20;
- Content schemas created.&#x20;
- Markdown AST compiler foundation exists.&#x20;
- Unknown directives rejected.&#x20;
- Directive nesting rules enforced.&#x20;
- Raw HTML rejected.&#x20;
- Bulgarian explanation blocks supported.&#x20;
- Spanish-only visibility behavior defined and tested at the model/rendering boundary.&#x20;
- Generated JSON is deterministic.&#x20;
- Generated content is stored outside application feature bundles.&#x20;
- YAML parser is absent from production browser bundles.&#x20;

**Rendering**&#x20;

- Angular static rendering configured.&#x20;
- Actual generated output inspected.&#x20;
- index.html behavior documented.&#x20;
- index.csr.html behavior documented where generated.&#x20;
- Prerendered route strategy documented.&#x20;
- Prerender format verified against installed Angular.&#x20;
- 404.html exists.&#x20;
- 404.html is standalone, bilingual and has noindex.&#x20;
- \_headers exists.&#x20;
- \_redirects exists.&#x20;
- Public and client-only route families are separated.&#x20;
- Base paths and wildcard paths are both covered.&#x20;
- No broad rewrites shadow public content.&#x20;
- Build artifact invariant checks pass.&#x20;

**Firebase foundations**&#x20;

- Firebase configuration documented.&#x20;
- Firestore rules created.&#x20;
- Firestore indexes configuration created.&#x20;
- Immutable test attempt rule included.&#x20;
- Test attempt creation validation included.&#x20;
- Dynamic map key policy uses FieldPath.&#x20;
- Canonical content ID validation exists.&#x20;
- No secrets committed.&#x20;
- No unapproved paid infrastructure introduced.&#x20;

**Local Firebase verification**&#x20;

- Firebase Emulator Suite configuration exists.&#x20;
- Required local Java/runtime prerequisites documented.&#x20;
- Firestore rules can be tested locally when Java is available (otherwise mark config as Configured and execution as Blocked (missing Java)).&#x20;
- Emulator tests are not dependent on production credentials.&#x20;
- Emulator results are reported separately from live Firebase project verification.&#x20;

**CI and quality**&#x20;

- Formatting passes.&#x20;
- Lint passes.&#x20;
- Type checking passes.&#x20;
- Unit tests pass.&#x20;
- Content validation passes.&#x20;
- Production build passes.&#x20;
- Artifact invariant checks pass.&#x20;
- GitHub Actions executes required checks.&#x20;
- Duplicate deployment pipelines are prevented by documented configuration.&#x20;

**Documentation**&#x20;

- Architecture overview exists.&#x20;
- Hosting and routing decisions documented.&#x20;
- Content authoring documented.&#x20;
- Firebase setup documented.&#x20;
- OpenSpec specifications align with implementation.&#x20;

**B. External verification requiring connected accounts&#x20;**

These checks must be attempted only when the required account access and credentials are available.&#x20;

**Cloudflare**&#x20;

- Preview deployment created.&#x20;
- Prerendered URLs tested.&#x20;
- Client-only routes tested.&#x20;
- Base paths tested.&#x20;
- Unknown route returns HTTP 404.&#x20;
- 200 rewrites tested.&#x20;
- Unexpected 308 redirects ruled out or resolved.&#x20;
- Cache headers verified.&#x20;
- CSP verified.&#x20;
- Preview noindex verified.&#x20;
- Deployment pipeline verified as the only active pipeline.&#x20;

**Firebase**&#x20;

- Actual project configuration verified.&#x20;
- Security rules deployed and tested where authorized.&#x20;
- Required indexes verified.&#x20;
- Spark plan availability and quotas verified in the Console.&#x20;

**Lumi**&#x20;

- Free-plan capabilities verified.&#x20;
- Actual embed origin verified.&#x20;
- Sandbox and messaging behavior tested.&#x20;
- Limitations documented.&#x20;

**C. If external credentials are unavailable&#x20;**

Do not fabricate successful external tests.&#x20;

Instead:&#x20;

- Complete local and automated acceptance criteria.&#x20;
- Configure deployment and verification workflows.&#x20;
- Document exact manual steps.&#x20;
- Mark external checks as Blocked.&#x20;
- Identify the missing account access or credential.&#x20;
- Provide commands or workflows required to complete the checks later.&#x20;

Stage 1 may be reported as locally complete while external deployment verification remains blocked.&#x20;

Do not misrepresent a local build as proof of production deployment behavior.&#x20;

**30. Phase 0 completion report&#x20;**

After Project Bootstrap and Phase 0, stop and provide:

1. Repository state found before changes.
2. Whether the Angular project was newly created or an existing project was preserved.
3. Root `package.json` summary.
4. Package manager and lockfile.
5. Node.js, npm, Angular CLI and Angular package versions.
6. Exact installation command.
7. Exact development command.
8. Exact test command and its result.
9. Exact production build command and its result.
10. OpenSpec initialization/readiness status.
11. Files created or modified.
12. Deviations from the master plan.
13. Known limitations and blockers.
14. Confirmation that Stage 1 has not been started.

Use the statuses **Implemented**, **Configured**, **Documented**, **Deferred** and **Blocked**. Do not claim that a test passed unless it was actually executed.

After the report, wait for explicit user approval before Stage 1.

**31. Stage 1 final report&#x20;**

After Stage 1, stop and provide:&#x20;

1. Summary.&#x20;
2. Repository changes.&#x20;
3. Final project structure.&#x20;
4. Angular and dependency versions.&#x20;
5. Architecture decisions.&#x20;
6. Content pipeline implementation.&#x20;
7. YAML and Markdown security controls.&#x20;
8. Generated content loading strategy.&#x20;
9. Angular rendering and route strategy.&#x20;
10. Cloudflare configuration.&#x20;
11. Firebase configuration.&#x20;
12. Emulator configuration and test results.&#x20;
13. Tests executed and results.&#x20;
14. Build artifact verification.&#x20;
15. External verification status.&#x20;
16. Known limitations.&#x20;
17. Deferred work.&#x20;
18. Deviations from this plan.&#x20;
19. Risks requiring a decision.&#x20;
20. Exact local development commands.&#x20;
21. Exact validation and build commands.&#x20;

For each deliverable, use one of these statuses:&#x20;

- **Implemented** — code exists and relevant tests pass.&#x20;
- **Configured** — configuration exists but integration is not fully exercised.&#x20;
- **Documented** — documented but not implemented.&#x20;
- **Deferred** — intentionally scheduled for a later stage.&#x20;
- **Blocked** — cannot be completed because of an external dependency or missing access.&#x20;

Do not report unverified functionality as complete.&#x20;

**Final instruction&#x20;**

For the initial execution, follow this exact order:

1. Inspect the repository without changing it.
2. Create or verify the actual Angular project and root `package.json`. If the project is missing, use the verified Angular CLI project generator; do not create a placeholder `package.json` with `npm init -y`.
3. Complete Phase 0 only.
4. Run the Phase 0 exit-gate checks.
5. Provide the Phase 0 completion report.
6. Stop and wait for explicit user approval.

Do not start Stage 1 during this initial execution.

Do not start Stage 2.

Do not invent missing information.

Do not introduce unapproved infrastructure or recurring costs.

If an architectural decision is unresolved, document it and request approval.

The full Stage 1 specification remains the next implementation phase after Phase 0 approval. Do not mark Stage 1 requirements as implemented during Project Bootstrap or Phase 0.

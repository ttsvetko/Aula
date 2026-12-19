# application-shell Specification

## Purpose

Defines the accessible Angular application shell, lazy route boundaries, independent runtime localization, and the primary learning destinations.

## Requirements

### Requirement: Independent interface language and content mode

The application MUST provide runtime Bulgarian (`bg`) and Spanish (`es`) interface language selection and an independent learning content mode (`es-only` or `es-bg`). Changing either preference MUST NOT change the other.

#### Scenario: Change interface language independently

- **WHEN** a learner changes the interface language
- **THEN** application labels use the selected language while the learning content mode remains unchanged

#### Scenario: Change content mode independently

- **WHEN** a learner selects Spanish-only content
- **THEN** Bulgarian explanations are hidden while Spanish material remains available, regardless of interface language

### Requirement: Lazy feature route boundaries

The application MUST keep client-only learner route families separate from public prerendered routes and load feature route code lazily. Published lessons and directly addressable dictionary entries MUST be statically prerendered with their content in the HTML. Legacy route handling MUST be explicit and MUST NOT shadow static files.

#### Scenario: Open a client-only route directly

- **WHEN** a learner opens or refreshes a supported client-only route
- **THEN** the static host serves the client application entry point and Angular resolves the matching route

#### Scenario: Open a published lesson directly

- **WHEN** a learner requests a published lesson URL from the static host
- **THEN** the host serves its prerendered HTML containing the lesson content

### Requirement: Four primary learning destinations

The application MUST present exactly four primary learning destinations: Lessons, Dictionary, Flashcards, and Tests. Courses and modules MUST be entered through Lessons. Tests MUST expose a catalog filterable by CEFR level and show each test's level and difficulty. Settings, account, privacy, and broad progress views MUST be available through a compact secondary area and MUST NOT compete as primary learning destinations.

#### Scenario: Navigate the main learning areas

- **WHEN** a learner uses primary navigation
- **THEN** the available destinations are Lessons, Dictionary, Flashcards, and Tests

### Requirement: Lesson-context grammar and practice

Grammar explanations and exercises MUST be discoverable from the relevant lesson or its review flow. Tests MUST be discoverable in the Tests catalog and linked from relevant lessons when associated.

#### Scenario: Open a lesson's grammar and practice

- **WHEN** a learner opens a lesson with associated grammar or practice content
- **THEN** the lesson presents sections or links for its associated grammar, exercises, and tests

### Requirement: Test difficulty indicator

Every authored test MUST define a difficulty rating from 1 to 5. The Tests catalog MUST render one chili pepper icon per difficulty point and provide an equivalent accessible text label.

#### Scenario: Browse test difficulty

- **WHEN** a learner views a test in the catalog or its detail page
- **THEN** the CEFR level and chili difficulty rating are visible and programmatically labeled

### Requirement: Server-safe application initialization

Browser-only APIs MUST NOT execute during prerender or server initialization.

#### Scenario: Render the public landing route during build

- **WHEN** Angular prerenders the public landing route
- **THEN** application initialization completes without requiring `window`, `document`, IndexedDB, or another browser-only global

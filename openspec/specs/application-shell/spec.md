# application-shell Specification

## Purpose

Defines the accessible Angular application shell, lazy route boundaries, independent runtime localization, and the lesson-centered learning navigation.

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

### Requirement: Three primary learning destinations

The application MUST present exactly three primary learning destinations: Lessons, Dictionary, and Flashcards. Courses and modules MUST be entered through Lessons. Settings, account, privacy, and broad progress views MUST be available through a compact secondary area and MUST NOT compete as primary learning destinations.

#### Scenario: Navigate the main learning areas

- **WHEN** a learner uses primary navigation
- **THEN** the available destinations are Lessons, Dictionary, and Flashcards

### Requirement: Lesson-context grammar and practice

Grammar explanations, exercises, and tests MUST be discoverable from the relevant lesson or its review flow. They MUST NOT be presented as standalone primary destinations.

#### Scenario: Open a lesson's grammar and practice

- **WHEN** a learner opens a lesson with associated grammar or practice content
- **THEN** the lesson presents sections or links for that associated content

### Requirement: Server-safe application initialization

Browser-only APIs MUST NOT execute during prerender or server initialization.

#### Scenario: Render the public landing route during build

- **WHEN** Angular prerenders the public landing route
- **THEN** application initialization completes without requiring `window`, `document`, IndexedDB, or another browser-only global

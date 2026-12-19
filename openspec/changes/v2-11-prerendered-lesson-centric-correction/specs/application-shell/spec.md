## ADDED Requirements

### Requirement: Three primary learning destinations

The application MUST present exactly three primary learning destinations: Lessons, Dictionary, and Flashcards. Courses and modules MUST be entered through Lessons. Settings, account, privacy, and broad progress views MUST be available through a compact secondary area and MUST NOT compete as primary learning destinations.

#### Scenario: Navigate the main learning areas

- **WHEN** a learner uses primary navigation
- **THEN** the available destinations are Lessons, Dictionary, and Flashcards

### Requirement: Lesson-context grammar and practice

Grammar explanations, exercises, and tests MUST be discoverable from the relevant lesson or its review flow. They MUST NOT be presented as standalone primary destinations.

#### Scenario: Open a lesson's grammar and practice

- **WHEN** a learner opens a lesson with associated grammar or practice content
- **THEN** the lesson presents links or sections for that associated content

## MODIFIED Requirements

### Requirement: Lazy feature route boundaries

The application MUST keep client-only learner route families separate from public prerendered routes and load feature route code lazily. Published lessons and directly addressable dictionary entries MUST be statically prerendered with their content in the HTML. Legacy route handling MUST be explicit and MUST NOT shadow static files.

#### Scenario: Open a published lesson directly

- **WHEN** a learner requests a published lesson URL from the static host
- **THEN** the host serves its prerendered HTML containing the lesson content

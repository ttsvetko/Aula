## MODIFIED Requirements

### Requirement: Four primary learning destinations

The application MUST present exactly four primary learning destinations: Lessons, Dictionary, Flashcards, and Tests. Courses and modules MUST be entered through Lessons. Tests MUST expose a catalog filterable by CEFR level and show each test's level and difficulty. Settings, account, privacy, and broad progress views MUST be available through a compact secondary area and MUST NOT compete as primary learning destinations.

#### Scenario: Navigate the main learning areas

- **WHEN** a learner uses primary navigation
- **THEN** the available destinations are Lessons, Dictionary, Flashcards, and Tests

### Requirement: Lesson-context grammar and practice

Grammar explanations and exercises MUST be discoverable from the relevant lesson or its review flow. Tests MUST be discoverable in the Tests catalog and linked from relevant lessons when associated.

#### Scenario: Open a lesson's grammar and practice

- **WHEN** a learner opens a lesson with associated grammar, exercises, or tests
- **THEN** the lesson presents sections or links for that associated content

### Requirement: Test difficulty indicator

Every authored test MUST define a difficulty rating from 1 to 5. The Tests catalog MUST render one chili pepper icon per difficulty point and provide an equivalent accessible text label.

#### Scenario: Browse test difficulty

- **WHEN** a learner views a test in the catalog or its detail page
- **THEN** the CEFR level and chili difficulty rating are visible and programmatically labeled

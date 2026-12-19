## ADDED Requirements

### Requirement: Build-time content modules and prerendered pages

The content compiler MUST validate authored YAML and generate route-scoped JavaScript modules usable by Angular prerendering. Every published lesson and directly addressable dictionary entry MUST render its complete public content into a static HTML page. The production deployment MUST NOT publish JSON manifests or JSON files containing learning content.

#### Scenario: Build public content

- **WHEN** a production build compiles valid published content
- **THEN** it generates static lesson and dictionary pages with authored content and no learning-content JSON artifacts

### Requirement: No runtime JSON learning-content requests

Browser code MUST NOT request JSON manifests, lessons, courses, grammar, exercises, tests, or dictionary records. This requirement MUST NOT prohibit Firebase SDK traffic or other explicitly necessary service APIs.

#### Scenario: Navigate between published content routes

- **WHEN** a learner navigates among prerendered learning pages
- **THEN** the browser does not request learning-content JSON files

### Requirement: Lazy JavaScript dictionary search index

The build MUST generate a compact JavaScript dictionary search index that loads only when the dictionary is opened. The complete dictionary MUST NOT be included in the initial application JavaScript bundle.

#### Scenario: Open a dictionary route

- **WHEN** a learner opens Dictionary
- **THEN** its JavaScript search index loads lazily and supports dictionary search

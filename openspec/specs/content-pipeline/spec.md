# content-pipeline Specification

## Purpose

Defines the validated authoring format, deterministic content compilation, generated JavaScript modules for prerendering, and safe static delivery of published learning content.

## Requirements

### Requirement: Deterministic validated content compilation

The content compiler MUST parse YAML using YAML 1.2 behavior, reject duplicate mapping keys and duplicate content IDs, validate explicit schemas and references, and produce deterministic route-scoped JavaScript modules. Content IDs and references MUST match `^[a-z0-9-]+$`.

#### Scenario: Duplicate YAML key

- **WHEN** an authored mapping contains a duplicate key
- **THEN** compilation fails with the file, line, column, description, and known content ID

#### Scenario: Invalid or duplicate content ID

- **WHEN** an ID is malformed, repeated, or referenced without a valid target
- **THEN** compilation fails with source diagnostics and does not publish output

### Requirement: Safe AST-based Markdown compilation

Markdown MUST be parsed into an AST. Unknown or invalid custom directives, forbidden nesting, raw HTML, unsafe URLs, and unsupported embedded resources MUST fail compilation. The compiler MUST output typed content blocks rather than executable HTML.

#### Scenario: Malicious markup

- **WHEN** Markdown includes raw HTML, an event handler, a `javascript:` URL, or an unapproved embed
- **THEN** compilation rejects the source with location-aware diagnostics

#### Scenario: Bulgarian explanation visibility

- **WHEN** a content renderer receives Bulgarian blocks or fields in Spanish-only mode
- **THEN** it omits Bulgarian text recursively while retaining Spanish text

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

# content-pipeline Specification

## Purpose

Defines the validated authoring format, deterministic content compilation, typed runtime content, and safe lazy loading of published partitions.

## Requirements

### Requirement: Deterministic validated content compilation

The content compiler MUST parse YAML using YAML 1.2 behavior, reject duplicate mapping keys and duplicate content IDs, validate explicit schemas and references, and produce deterministic JSON. Content IDs and references MUST match `^[a-z0-9-]+$`.

#### Scenario: Duplicate YAML key

- **WHEN** an authored mapping contains a duplicate key
- **THEN** compilation fails with the file, line, column, description, and known content ID

#### Scenario: Invalid or duplicate content ID

- **WHEN** an ID is malformed, repeated, or referenced without a valid target
- **THEN** compilation fails with source diagnostics and does not publish output

### Requirement: Safe AST-based Markdown compilation

Markdown MUST be parsed into an AST. Unknown or invalid custom directives, forbidden nesting, raw HTML, unsafe URLs, and unsupported embedded resources MUST fail compilation. The compiler MUST output typed JSON-safe blocks rather than executable HTML.

#### Scenario: Malicious markup

- **WHEN** Markdown includes raw HTML, an event handler, a `javascript:` URL, or an unapproved embed
- **THEN** compilation rejects the source with location-aware diagnostics

#### Scenario: Bulgarian explanation visibility

- **WHEN** a content renderer receives Bulgarian blocks or fields in Spanish-only mode
- **THEN** it omits Bulgarian text recursively while retaining Spanish text

### Requirement: Lazy runtime partition loading

Generated public content MUST be served from `public/data/` and requested by manifest/partition through a lazy runtime boundary. The runtime loader MUST check HTTP success, JSON content type, schema/version, and response shape. Authoring parsers and compiler dependencies MUST NOT enter browser bundles.

#### Scenario: Load a content partition

- **WHEN** a feature requests a valid content partition
- **THEN** the loader fetches only that partition and returns data only after response and schema validation

#### Scenario: Missing or stale partition

- **WHEN** a partition is missing or has an unsupported schema/content version
- **THEN** the loader returns a typed recoverable error and does not cache invalid data

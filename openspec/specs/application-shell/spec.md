# application-shell Specification

## Purpose

Defines the accessible Angular application shell, lazy route boundaries, and independent runtime localization and content visibility preferences.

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

The application MUST keep client-only learner route families separate from public prerendered routes and load feature route code lazily.

#### Scenario: Open a client-only route directly

- **WHEN** a learner opens or refreshes a supported client-only route
- **THEN** the static host serves the client application entry point and Angular resolves the matching route

### Requirement: Server-safe application initialization

Browser-only APIs MUST NOT execute during prerender or server initialization.

#### Scenario: Render the public landing route during build

- **WHEN** Angular prerenders the public landing route
- **THEN** application initialization completes without requiring `window`, `document`, IndexedDB, or another browser-only global

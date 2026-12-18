# static-delivery Specification

## Purpose

Defines static rendering, Cloudflare Pages route handling, security and cache headers, custom not-found behavior, and build artifact checks.

## Requirements

### Requirement: Explicit static rendering policy

The public landing route and published public content routes MUST be prerendered from the build-time content manifest. Client-only learner routes MUST be explicitly classified and MUST NOT be handled by a broad catch-all rewrite.

#### Scenario: Build public routes

- **WHEN** the production build runs
- **THEN** every route in the published route manifest has a generated static file and no unpublished content route is assumed to exist

#### Scenario: Unknown path

- **WHEN** a request targets an unknown route
- **THEN** the host uses the standalone 404 document rather than serving the homepage through a broad SPA fallback

### Requirement: Explicit client route rewrites

Cloudflare Pages configuration MUST contain explicit base and nested rewrites for supported client-only route families and MUST NOT rewrite public routes or static assets to the CSR entry point.

#### Scenario: Client family base and nested paths

- **WHEN** a direct request targets a client-only base path or nested path
- **THEN** a matching explicit rewrite routes the request to the CSR entry point

### Requirement: Security and cache metadata

Static delivery MUST include `_headers` with conservative entry-point/manifest caching, immutable caching only for fingerprinted assets, appropriate security headers, and preview noindex behavior. The 404 document MUST be standalone, bilingual, accessible, and noindex.

#### Scenario: Inspect 404 without JavaScript

- **WHEN** a browser requests `404.html` with JavaScript disabled
- **THEN** it shows Bulgarian and Spanish guidance and a link to the public home page

### Requirement: Build artifact invariants

The build MUST fail when required static artifacts, route rewrite coverage, or browser-bundle boundaries are missing or invalid.

#### Scenario: Compiler dependency enters browser bundle

- **WHEN** a production browser bundle includes YAML parsing or authoring/compiler code
- **THEN** the artifact validation step fails

# Content authoring (schema v1)

Authoring files live under `content/` and use YAML 1.2. The versioned JSON Schema overview is `content/schemas/v1/content.schema.json`; strict compiler schemas are defined in `src/app/content/models/content.models.ts`. IDs use `^[a-z0-9-]+$`. Keep YAML booleans explicit (`true`/`false`), quote strings that could be confused with YAML scalars, and do not use aliases.

Curriculum source supports courses with modules and lesson references across A1–C2. The initial authentic A1 sample is intentionally small. Vocabulary records support optional audio references and irregular forms. Grammar records can carry multiple taxonomy categories. Exercises, test definitions, media metadata, and H5P metadata are authored as separate entities. Exercises and tests can be linked into lesson review through their authored references. An H5P placeholder has `deploymentUrl: null`; never invent a provider URL.

Lessons use CommonMark with the documented typed directives (`bg`, `example`, `vocabulary`, `grammar`, `audio`, `note`, and `warning`). Directives cannot nest. `example` and `audio` bodies accept only their strict YAML fields. Raw HTML is rejected. Run `npm run content:validate` to validate the source. Run `npm run content:compile` to generate route-scoped JavaScript modules under `src/app/generated/content/`, the public route list, redirect rules, and sitemap. Do not edit generated modules directly. Angular's static prerender consumes the modules and writes published public content into HTML. No learning-content JSON is published or requested at runtime. Authored media, when present, remains under `public/data/media/` and is served as static media rather than content JSON.

The dictionary search index is generated as a separate JavaScript module and is lazy-loaded only by dictionary routes. Do not move it into the initial application bundle.

The current corpus is a small Stage 2 foundation sample, not the complete A1 course. Add authored material in `content/` and link it from curriculum modules or lesson references as appropriate.

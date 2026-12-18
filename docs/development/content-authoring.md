# Content authoring

The content compiler reads YAML 1.2 files from `content/` and emits versioned JSON in `public/data/`. Use lowercase ASCII IDs containing only letters, digits, and hyphens. IDs must be unique, and every declared reference must resolve. Quote strings such as `yes`, `no`, `on`, or `off` so they cannot be confused with YAML booleans. YAML aliases and duplicate mapping keys are rejected with source locations.

Each source entry declares `id`, `kind`, `title.es`, optional `title.bg`, and Markdown. Optional `level` accepts CEFR values A1–C2, and `references` is an array of content IDs. Markdown supports common paragraphs, headings, lists, quotes, code, tables, links, images, and the compiler's typed directives. Raw HTML, unknown directives, nested directives, unsafe URLs, and images outside `/data/media/` are rejected.

Supported directives are `bg`, `example`, `vocabulary`, `grammar`, `note`, `warning`, and `audio`. Use `bg` for Bulgarian explanation blocks; the runtime Spanish-only filter removes these blocks, Bulgarian fields, transcripts, and captions recursively.

Use `npm run content:validate` to validate without writing output and `npm run content:compile` to generate it. The compiler sorts output and computes content versions so unchanged input produces byte-stable JSON. Authoring parser packages are development dependencies and are checked against generated browser bundles by the build invariant.

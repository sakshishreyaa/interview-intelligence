# lib

Build-time data access and pure utilities.

- `company-data.ts` — server-only loader; reads and validates every `data/companies/*.json` at build time and exposes all company/question/topic/pattern/system-design/behavioral getters plus cross-company aggregation
- `data-validation.ts` — strict runtime validation of company JSON; invalid required data fails the build
- `slugs.ts` — kebab-case slug helpers (`companySlug`, `questionSlug`, `topicSlug`, `patternSlug`)
- `filters.ts` — client-safe question filter parsing, serialization, and filtering
- `search.ts` — derives `SearchDoc`s from the JSON data for Fuse.js
- `hrefs.ts` — canonical routes and labels for each entity kind
- `exports.ts` — company-scoped CSV and DOCX generation (client-side)
- `site.ts` — site metadata and navigation
- `utils.ts` — `cn` class merger and `slugify`

Interview data lives only in `data/companies/*.json`. Never hardcode it in components or pages.

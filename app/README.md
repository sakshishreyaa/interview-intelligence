# app

Next.js App Router routes. Pages are statically generated where possible; company and search pages render on demand to support URL-driven filters.

- `layout.tsx` — root layout, theme provider, header and footer, base SEO metadata
- `page.tsx` — home page
- `dsa/`, `system-design/`, `behavioral/`, `companies/` — section landing and `[slug]` detail pages
- `search/`, `downloads/` — search and CSV/DOCX export
- `sitemap.ts`, `robots.ts`, `not-found.tsx` — SEO and error handling

Pages read interview data through `@/lib/company-data`, which loads it from `data/companies/*.json`. They never hardcode interview data.

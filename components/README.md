# components

Small, single-responsibility React components.

- `ui/` — shadcn/ui primitives (button, card, input, badge, dropdown-menu)
- `site-header.tsx`, `site-footer.tsx` — layout chrome
- `explorer.tsx` — client search + facet filtering, reused by every listing page
- `content-card.tsx`, `content-grid.tsx` — uniform rendering of any content item
- `company-card.tsx`, `company-chips.tsx` — company summaries and appearance chips
- `company-filters.tsx` — client level/question filter controls that drive the URL query
- `intel-tables.tsx`, `question-rank-table.tsx`, `ranked-list.tsx` — server-rendered intelligence tables
- `theme-provider.tsx`, `mode-toggle.tsx` — dark mode
- `download-buttons.tsx` — company-scoped CSV/DOCX export controls

Server Components by default; only interactive files use `"use client"`.

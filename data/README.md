# data

The single source of truth for all interview intelligence.

- `top30_interview_jsonl_50_20_20/` — one JSONL file per company (`<name>.jsonl`), each
  holding a single company object on one line that matches `CompanyInterviewData` in
  `types/interview-data.ts`: preparation order, topics, patterns, questions (≥50),
  system-design (≥20), behavioral themes (≥20), per-level guidance, and sources.
  Questions carry an optional `evidence_type` — they are representative, company-aligned
  preparation questions, not confirmed verbatim interview questions.
- `manifest.json` — index of companies, files, and counts.
- `SCHEMA.json` — the top-level field contract for each file.

Every ranking, confidence value, question mapping, filter option, and export is
derived from these files at build time via `@/lib/company-data`, which validates each
file and fails the build on invalid required data. A company `summary` is derived
automatically from the data when a file omits one. Do not duplicate this data in
components, MDX, or hardcoded arrays.

To add a company, drop a new valid `<name>.jsonl` here — pages, search, sitemap, and
the homepage pick it up automatically (the company slug is derived from its name).
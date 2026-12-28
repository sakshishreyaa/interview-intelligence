# Interview Intelligence

> Know exactly what to study.

Interview Intelligence is a minimal, content-first interview preparation website for software engineers.

It helps candidates prepare for top tech interviews by organizing interview knowledge into:

- Companies
- Levels
- Topics
- Patterns
- Questions
- System Design
- Behavioral

This is **not** a coding platform.

It is an interview intelligence knowledge base built from curated interview research.

---

## Philosophy

Interview preparation should be simple.

Most platforms overwhelm users with thousands of random questions.

Interview Intelligence focuses on answering one question:

> **What should I study next?**

Every page exists to increase interview success probability.

Nothing else.

---

## Features

- Curated DSA questions
- Pattern-based learning
- Company interview guides
- Level-specific roadmaps
- System Design preparation
- Behavioral preparation
- Powerful search
- CSV export
- DOCX export
- Responsive UI
- SEO optimized
- Dark mode
- Role-based practice bank with original exercises, follow-up questions and self-review criteria
- Browser-local practice status, saved questions and private notes (no account or server)

---

## Not Included

This project intentionally does **not** include:

- Authentication
- User accounts
- Coding editor
- AI chat
- Premium features
- Community
- Backend database

Keeping the product simple is a design decision.

---

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui
- Fuse.js
- pnpm
- Vercel

---

## Project Structure

```
app/
components/
data/
lib/
public/
styles/
types/
```

Legacy guides live in `data/top30_interview_jsonl_50_20_20/*.jsonl`. Original role-based practice lives in `data/practice/catalog.json`.

Everything else is generated from that data.

---

## Content Structure

```
Company
    ↓

Level
    ↓

Topic
    ↓

Pattern
    ↓

Question
```

One content file should automatically appear across the website.

---

## Design Principles

- Minimal
- Fast
- Searchable
- Readable
- Mobile Friendly
- SEO First

---

## Development Principles

Prefer:

- Static generation
- Server Components
- Small reusable components
- Type safety
- Readability

Avoid:

- Over engineering
- Large dependencies
- Complex abstractions
- Duplicate code

---

## Getting Started

Install dependencies

```bash
pnpm install
```

Run locally

```bash
pnpm dev
```

Build

```bash
pnpm build
```

Lint

```bash
pnpm lint
```

---

## Deployment

The project is designed for Vercel.

Deploy directly from GitHub.

No environment variables are required for MVP.

---

## Role-based practice

The practice catalog is separate from legacy interview guide confidence rankings. Its 73 original exercises across 14 company-focused packs are editorial practice prompts, not claims about real interviews or official company hiring processes. The 10 additional company packs (OpenAI, Anthropic, MongoDB, Google DeepMind, NVIDIA, Confluent, Elastic, Hugging Face, Rubrik and Redis) are available in the Companies and Practice views. Existing Meta, Google, Amazon and Databricks receive additional practice packs.

To extend practice, add a stable question ID, matching company slug, category, difficulty, role, prompt, at least two follow-ups and three review points to `data/practice/catalog.json`. Update the pack count. It must have provenance `Original practice`; no invented interview reports, confidence numbers or source citations. A pack's exercises automatically appear in filtering, progress and the homepage/companies index.

Run the data/logic checks with Node 22.18+ or 24:

```bash
pnpm test:practice
```

Bookmarks, practice status and notes stay in localStorage on the current device; there is no account, external AI API, database, paid feature or cross-device sync. The review points are self-assessment prompts, not automated grading.

## Contributing

Interview Intelligence is content-first.

When adding new interview content:

- Follow the content schema
- Keep explanations concise
- Cite public sources where appropriate
- Focus on high-confidence interview patterns
- Prefer quality over quantity

---

## License

MIT
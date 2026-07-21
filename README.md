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

---

## Not Included

This project intentionally does **not** include:

- Authentication
- User accounts
- Progress tracking
- Bookmarks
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

Interview intelligence lives inside `data/companies/*.json`.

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
# COPILOT_INSTRUCTIONS.md

# GitHub Copilot Instructions

These instructions apply to the entire repository.

Read this file before making any code changes.

---

# Project Goal

Build a minimal, fast, content-first interview preparation website.

The application is a static knowledge base.

It is not a SaaS application.

Do not introduce unnecessary complexity.

---

# Product Philosophy

Every feature must answer one question:

> Does this help users know what to study?

If the answer is no,

do not build it.

---

# Engineering Philosophy

Prefer:

- Less code
- Fewer dependencies
- Simpler architecture
- Static generation
- Readability

Avoid clever code.

Optimize for maintainability.

---

# Keep It Static

This project should be generated at build time.

Prefer:

- Static pages
- MDX
- Build-time data
- Server Components

Avoid runtime logic whenever possible.

---

# Never Add

Authentication

Database

ORM

API server

Admin dashboard

Analytics

Notifications

Bookmarks

Progress tracking

User profiles

Premium features

Subscriptions

Comments

Community

Realtime updates

Anything requiring persistence

These are intentionally out of scope.

---

# Tech Stack

Only use:

Next.js App Router

TypeScript

Tailwind CSS

shadcn/ui

MDX

Fuse.js

pnpm

Lucide React

Do not replace these without a strong reason.

---

# Component Rules

Each component should have one responsibility.

Prefer many small components.

Avoid large components.

Target

100 lines

Maximum

250 lines

Split larger components.

---

# Folder Rules

Keep folders shallow.

Avoid deeply nested directories.

Keep filenames descriptive.

---

# Code Style

Prefer readable code over clever code.

Avoid unnecessary abstraction.

Do not create helper functions that are used only once.

Do not create hooks unless reused.

Avoid premature optimization.

---

# State

Use React state only when necessary.

Prefer URL search parameters.

Do not introduce Redux, Zustand, MobX, or similar libraries.

---

# Styling

Use Tailwind.

Avoid custom CSS.

Avoid inline styles.

Reuse utility classes.

Maintain consistent spacing.

---

# Search

Search should work entirely on the client.

Index all MDX content.

No backend search service.

---

# Content

Never hardcode interview content.

Everything must come from MDX.

React components should only render content.

---

# Routing

Keep routes predictable.

Examples

/

/dsa

/dsa/topics

/dsa/patterns

/dsa/questions

/system-design

/behavioral

/companies

/search

/downloads

Do not add unnecessary routes.

---

# Performance

Prioritize

Fast builds

Small bundles

Static generation

Minimal JavaScript

Avoid unnecessary client components.

Use Server Components by default.

---

# Accessibility

Use semantic HTML.

Use proper heading hierarchy.

Support keyboard navigation.

Maintain good color contrast.

Visible focus states are required.

---

# SEO

Every page should include

Title

Description

Open Graph metadata

Canonical URL

Meaningful headings

Readable URLs

---

# Error Handling

Gracefully handle

Missing content

Empty search

Invalid routes

Broken links

Never expose stack traces.

---

# Documentation

Every folder should contain a short README explaining

Purpose

Contents

Key files

Keep documentation concise.

---

# Dependencies

Before adding a dependency ask:

Can Next.js already do this?

Can TypeScript already do this?

Can Tailwind already do this?

If yes,

do not add the dependency.

---

# File Size

Target

<200 lines

Avoid files larger than 300 lines.

Split when appropriate.

---

# Naming

Use descriptive names.

Good

QuestionCard

PatternGrid

CompanyPage

Bad

Helper

Utils2

NewComponent

TestCard

---

# Build

The project must always pass

pnpm install

pnpm lint

pnpm build

without manual changes.

---

# Definition of Done

A feature is complete only if

✓ Simple

✓ Readable

✓ Type safe

✓ Responsive

✓ Accessible

✓ SEO friendly

✓ Uses existing architecture

✓ No unnecessary dependencies

✓ Build succeeds

---

# Decision Rule

Whenever uncertain,

delete instead of adding.

Simplicity is a feature.
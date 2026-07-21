# Content Schema

Version 1.0

---

# Philosophy

Content is the product.

Every page should be generated from content.

Never hardcode interview information.

Every content file follows a schema.

The application renders that schema.

---

# Content Directory

```
content/

companies/

topics/

patterns/

questions/

system-design/

behavioral/
```

---

# Company

One file per company.

Example

```
companies/google.mdx
```

Required fields

```yaml
---
name: Google

slug: google

career_page: https://careers.google.com/

interview_style: Data Driven

updated: July 2026
---
```

Body

- hiring process
- interview tips
- expectations
- references

---

# Topic

One file per topic.

Example

```
topics/graphs.mdx
```

Frontmatter

```yaml
---
title: Graphs

slug: graphs

order: 12

category: DSA
---
```

Body

- overview
- when to learn
- prerequisites

---

# Pattern

Example

```
patterns/sliding-window.mdx
```

Frontmatter

```yaml
---
title: Sliding Window

slug: sliding-window

topic: Arrays

difficulty: Easy

order: 4
---
```

Body

Should contain

- Mental Model
- Recognition Signals
- Common Mistakes
- Template
- Variations

---

# Question

One file per interview question.

Example

```
questions/longest-substring-without-repeating-characters.mdx
```

Frontmatter

```yaml
---
title: Longest Substring Without Repeating Characters

slug: longest-substring-without-repeating-characters

topic: Arrays

pattern: Sliding Window

difficulty: Medium

companies:

- Google
- Meta
- Amazon

levels:

- SDE1
- SDE2

confidence: 95

frequency: High

updated: July 2026
---
```

Body

Should contain

- Problem Summary
- Why It Matters
- Recognition
- Common Mistakes
- Related Questions

Do NOT include full solutions.

Do NOT include code.

The purpose is guidance.

---

# System Design

Example

```
system-design/design-twitter.mdx
```

Frontmatter

```yaml
---
title: Design Twitter

slug: design-twitter

difficulty: Senior

category: Social Network

companies:

- Meta
- Uber

updated: July 2026
---
```

Body

Include

- Problem
- Functional Requirements
- Non Functional Requirements
- High Level Design
- Tradeoffs
- Common Follow Ups

---

# Behavioral

Example

```
behavioral/tell-me-about-yourself.mdx
```

Frontmatter

```yaml
---
title: Tell Me About Yourself

slug: tell-me-about-yourself

category: Introduction

companies:

- Google
- Amazon

levels:

- All
---
```

Body

Include

- Why It Is Asked
- What Interviewers Want
- Good Structure
- Common Mistakes

---

# Relationships

Questions reference

Topic

↓

Pattern

↓

Companies

↓

Levels

The application automatically builds pages from these references.

---

# Search Index

Every content file is indexed.

Searchable fields

title

topic

pattern

company

difficulty

tags

summary

---

# Downloads

CSV export includes

Title

Topic

Pattern

Difficulty

Companies

Confidence

Level

DOCX export uses the same data.

---

# Content Rules

Write for engineers.

Assume the reader already knows programming.

Keep explanations concise.

Prefer bullets.

Avoid long essays.

Avoid unnecessary theory.

Focus on interview relevance.

---

# Naming

Use lowercase slugs.

Use kebab-case.

Examples

good

```
sliding-window

design-twitter

binary-search
```

bad

```
SlidingWindow

Binary_Search

TwitterDesign
```

---

# Updating Content

Adding one new MDX file should automatically:

Appear in search

Appear in related pages

Appear in downloads

Appear in navigation

Require zero React changes

---

# Source of Truth

MDX is the only source of truth.

No duplicated metadata.

No JSON copies.

No hardcoded lists.
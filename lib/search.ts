import type { SearchDoc } from "@/types";
import { hrefFor } from "@/lib/hrefs";
import {
  getAllBehavioral,
  getAllCompanies,
  getAllPatterns,
  getAllSystemDesign,
  getAllTopics,
  getAllQuestionsAggregated,
} from "@/lib/company-data";

/** Build the full search index from the JSON-derived intelligence data. */
export function buildAllSearchDocs(): SearchDoc[] {
  const companies: SearchDoc[] = getAllCompanies().map((c) => ({
    kind: "company",
    slug: c.slug,
    href: hrefFor("company", c.slug),
    title: c.company,
    summary: c.summary.overall_focus,
    companies: [c.company],
    levels: [],
  }));

  const questions: SearchDoc[] = getAllQuestionsAggregated().map((q) => ({
    kind: "question",
    slug: q.slug,
    href: hrefFor("question", q.slug),
    title: q.title,
    topic: q.topic,
    pattern: q.pattern,
    difficulty: q.difficulty,
    companies: q.companies.map((c) => c.company),
    levels: q.levels,
    confidence: q.maxConfidence,
    summary: q.whyAsked,
  }));

  const topics: SearchDoc[] = getAllTopics().map((t) => ({
    kind: "topic",
    slug: t.slug,
    href: hrefFor("topic", t.slug),
    title: t.name,
    companies: t.companies.map((c) => c.company),
    levels: [],
    confidence: t.maxConfidence,
    summary: `Patterns: ${t.patterns.join(", ") || "—"}`,
  }));

  const patterns: SearchDoc[] = getAllPatterns().map((p) => ({
    kind: "pattern",
    slug: p.slug,
    href: hrefFor("pattern", p.slug),
    title: p.name,
    topic: p.topics[0],
    companies: p.companies.map((c) => c.company),
    levels: [],
    confidence: p.maxConfidence,
    summary: `Topics: ${p.topics.join(", ") || "—"}`,
  }));

  const systemDesign: SearchDoc[] = getAllSystemDesign().map((s) => ({
    kind: "system-design",
    slug: s.slug,
    href: hrefFor("system-design", s.slug),
    title: s.title,
    companies: s.companies.map((c) => c.company),
    levels: s.levels,
    confidence: s.maxConfidence,
    summary: s.reason,
  }));

  const behavioral: SearchDoc[] = getAllBehavioral().map((b) => ({
    kind: "behavioral",
    slug: b.slug,
    href: hrefFor("behavioral", b.slug),
    title: b.theme,
    companies: b.companies.map((c) => c.company),
    levels: [],
    confidence: b.maxConfidence,
    summary: b.sampleQuestions.join(" · "),
  }));

  return [...companies, ...topics, ...patterns, ...questions, ...systemDesign, ...behavioral];
}

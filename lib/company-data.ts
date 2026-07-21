import fs from "node:fs";
import path from "node:path";
import type {
  AggregatedBehavioral,
  AggregatedPattern,
  AggregatedQuestion,
  AggregatedSystemDesign,
  AggregatedTopic,
  Company,
  CompanyAppearance,
  CompanyInterviewData,
  CompanySummary,
  Difficulty,
  PatternIntelligence,
  QuestionIntelligence,
  TopicIntelligence,
} from "@/types";
import { validateCompanyData, warnUnresolvedRelatedQuestions } from "@/lib/data-validation";
import {
  behavioralSlug,
  companySlug,
  patternSlug,
  questionSlug,
  systemDesignSlug,
  topicSlug,
} from "@/lib/slugs";

const DATA_DIR = path.join(process.cwd(), "data", "top30_interview_jsonl_50_20_20");
const DIFFICULTY_ORDER: Record<Difficulty, number> = { Easy: 0, Medium: 1, Hard: 2 };

/* ------------------------------------------------------------------ *
 * Load + validate all company files once at module init (build time).
 * ------------------------------------------------------------------ */

/** Build a summary from the company's own data when the file omits one. */
function deriveSummary(data: CompanyInterviewData): CompanySummary {
  const byConfidence = <T extends { confidence: number }>(items: T[]) =>
    items.slice().sort((a, b) => b.confidence - a.confidence);
  const topTopics = byConfidence(data.topics).map((t) => t.name);
  const topPatterns = byConfidence(data.patterns).map((p) => p.name);
  const focusTopics = topTopics.slice(0, 3);
  const focusPatterns = topPatterns.slice(0, 2);
  const overall_focus =
    focusTopics.length > 0
      ? `${data.company} interviews center on ${focusTopics.join(", ")}` +
        (focusPatterns.length
          ? `, with ${focusPatterns.join(" and ")} the most common patterns`
          : "") +
        ` across ${data.questions.length} tracked questions.`
      : `${data.company} interview intelligence across ${data.questions.length} tracked questions.`;
  return {
    overall_focus,
    most_common_topics: topTopics.slice(0, 5),
    most_common_patterns: topPatterns.slice(0, 5),
    recommended_question_count: data.questions.length,
  };
}

function loadCompanies(): Company[] {
  if (!fs.existsSync(DATA_DIR)) {
    throw new Error(`Company data directory not found: ${DATA_DIR}`);
  }
  const files = fs
    .readdirSync(DATA_DIR)
    .filter((f) => f.endsWith(".jsonl"))
    .sort();

  const companies: Company[] = [];
  const seenSlugs = new Map<string, string>();

  for (const file of files) {
    const source = path.join("data", "top30_interview_jsonl_50_20_20", file);
    const content = fs.readFileSync(path.join(DATA_DIR, file), "utf8").trim();
    if (!content) continue;
    // One complete company object per JSONL file (single line per SCHEMA.json).
    const raw = JSON.parse(content.split(/\r?\n/).find((l) => l.trim()) ?? content);
    const data = validateCompanyData(raw, source);
    const slug = companySlug(data.company);
    if (seenSlugs.has(slug)) {
      throw new Error(
        `Duplicate company slug "${slug}" from "${source}" and "${seenSlugs.get(slug)}"`,
      );
    }
    seenSlugs.set(slug, source);
    companies.push({ ...data, slug, summary: data.summary ?? deriveSummary(data) });
  }

  if (companies.length === 0) {
    throw new Error(`No company data files found in ${DATA_DIR}`);
  }

  // Warn (do not fail) about related-question references with no target.
  const knownSlugs = new Set<string>();
  for (const c of companies) for (const q of c.questions) knownSlugs.add(questionSlug(q.title));
  for (const c of companies) warnUnresolvedRelatedQuestions(c, knownSlugs);

  return companies.sort((a, b) => a.company.localeCompare(b.company));
}

const COMPANIES: Company[] = loadCompanies();
const COMPANY_BY_SLUG = new Map(COMPANIES.map((c) => [c.slug, c]));

/* ------------------------------------------------------------------ *
 * Company accessors
 * ------------------------------------------------------------------ */

export function getAllCompanies(): Company[] {
  return COMPANIES;
}

export function getCompanyBySlug(slug: string): Company | undefined {
  return COMPANY_BY_SLUG.get(slug);
}

export interface QuestionFilters {
  level?: string;
  topic?: string;
  pattern?: string;
  difficulty?: Difficulty;
  minConfidence?: number;
  search?: string;
}

function sortQuestions(a: QuestionIntelligence, b: QuestionIntelligence): number {
  if (b.confidence !== a.confidence) return b.confidence - a.confidence;
  const d = DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty];
  if (d !== 0) return d;
  return a.title.localeCompare(b.title);
}

/** A company's questions, filtered + sorted (confidence desc, difficulty, title). */
export function getCompanyQuestions(
  slug: string,
  filters: QuestionFilters = {},
): QuestionIntelligence[] {
  const company = COMPANY_BY_SLUG.get(slug);
  if (!company) return [];
  const search = filters.search?.trim().toLowerCase();
  return company.questions
    .filter((q) => {
      if (filters.level && !q.levels.includes(filters.level)) return false;
      if (filters.topic && q.topic !== filters.topic) return false;
      if (filters.pattern && q.pattern !== filters.pattern) return false;
      if (filters.difficulty && q.difficulty !== filters.difficulty) return false;
      if (filters.minConfidence != null && q.confidence < filters.minConfidence) return false;
      if (search && !q.title.toLowerCase().includes(search)) return false;
      return true;
    })
    .sort(sortQuestions);
}

/** A company's topics, sorted by confidence desc, optionally scoped to a level. */
export function getCompanyTopics(slug: string, level?: string): TopicIntelligence[] {
  const company = COMPANY_BY_SLUG.get(slug);
  if (!company) return [];
  return company.topics
    .filter((t) => !level || t.levels.includes(level))
    .slice()
    .sort((a, b) => b.confidence - a.confidence);
}

/** A company's patterns, sorted by confidence desc. Level scopes via mapped topics. */
export function getCompanyPatterns(slug: string, level?: string): PatternIntelligence[] {
  const company = COMPANY_BY_SLUG.get(slug);
  if (!company) return [];
  const levelTopics = level
    ? new Set(company.topics.filter((t) => t.levels.includes(level)).map((t) => t.name))
    : null;
  return company.patterns
    .filter((p) => !levelTopics || p.topics.some((t) => levelTopics.has(t)))
    .slice()
    .sort((a, b) => b.confidence - a.confidence);
}

/** Count of a company's questions mapped to a topic name. */
export function countCompanyQuestionsForTopic(slug: string, topicName: string): number {
  const company = COMPANY_BY_SLUG.get(slug);
  if (!company) return 0;
  return company.questions.filter((q) => q.topic === topicName).length;
}

/** Count of a company's questions mapped to a pattern name. */
export function countCompanyQuestionsForPattern(slug: string, patternName: string): number {
  const company = COMPANY_BY_SLUG.get(slug);
  if (!company) return 0;
  return company.questions.filter((q) => q.pattern === patternName).length;
}

/** Distinct levels present anywhere in a company's data, in first-seen order. */
export function getCompanyLevels(slug: string): string[] {
  const company = COMPANY_BY_SLUG.get(slug);
  if (!company) return [];
  const levels: string[] = [];
  const seen = new Set<string>();
  const add = (ls: string[]) => {
    for (const l of ls) if (!seen.has(l)) (seen.add(l), levels.push(l));
  };
  company.topics.forEach((t) => add(t.levels));
  company.questions.forEach((q) => add(q.levels));
  company.system_design.forEach((s) => add(s.levels));
  return levels;
}

/* ------------------------------------------------------------------ *
 * Cross-company aggregation (questions / topics / patterns / …)
 * ------------------------------------------------------------------ */

function appearance(company: Company, confidence: number, levels: string[]): CompanyAppearance {
  return { company: company.company, slug: company.slug, confidence, levels };
}

function mergeText(current: string, candidate: string): string {
  return candidate.trim().length > current.trim().length ? candidate : current;
}

function uniq(values: string[]): string[] {
  return Array.from(new Set(values));
}

function buildAggregatedQuestions(): Map<string, AggregatedQuestion> {
  const map = new Map<string, AggregatedQuestion>();
  for (const company of COMPANIES) {
    for (const q of company.questions) {
      const slug = questionSlug(q.title);
      const existing = map.get(slug);
      if (!existing) {
        map.set(slug, {
          slug,
          title: q.title,
          leetcodeSlug: q.leetcode_slug,
          difficulty: q.difficulty,
          topic: q.topic,
          pattern: q.pattern,
          levels: uniq(q.levels),
          maxConfidence: q.confidence,
          companies: [appearance(company, q.confidence, q.levels)],
          whyAsked: q.why_asked,
          recognitionSignals: q.recognition_signals,
          commonMistakes: q.common_mistakes,
          relatedQuestions: q.related_questions.map((t) => ({ title: t, slug: questionSlug(t) })),
          evidenceType: q.evidence_type,
        });
      } else {
        existing.companies.push(appearance(company, q.confidence, q.levels));
        existing.levels = uniq([...existing.levels, ...q.levels]);
        existing.maxConfidence = Math.max(existing.maxConfidence, q.confidence);
        if (!existing.leetcodeSlug && q.leetcode_slug) existing.leetcodeSlug = q.leetcode_slug;
        if (!existing.evidenceType && q.evidence_type) existing.evidenceType = q.evidence_type;
        existing.whyAsked = mergeText(existing.whyAsked, q.why_asked);
        if (q.recognition_signals.length > existing.recognitionSignals.length)
          existing.recognitionSignals = q.recognition_signals;
        if (q.common_mistakes.length > existing.commonMistakes.length)
          existing.commonMistakes = q.common_mistakes;
        const relatedSlugs = new Set(existing.relatedQuestions.map((r) => r.slug));
        for (const t of q.related_questions) {
          const rs = questionSlug(t);
          if (!relatedSlugs.has(rs)) {
            relatedSlugs.add(rs);
            existing.relatedQuestions.push({ title: t, slug: rs });
          }
        }
      }
    }
  }
  for (const q of map.values()) {
    q.companies.sort((a, b) => b.confidence - a.confidence);
  }
  return map;
}

const AGG_QUESTIONS = buildAggregatedQuestions();

function sortAggregatedQuestions(a: AggregatedQuestion, b: AggregatedQuestion): number {
  if (b.maxConfidence !== a.maxConfidence) return b.maxConfidence - a.maxConfidence;
  const d = DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty];
  if (d !== 0) return d;
  return a.title.localeCompare(b.title);
}

export function getAllQuestionsAggregated(): AggregatedQuestion[] {
  return Array.from(AGG_QUESTIONS.values()).sort(sortAggregatedQuestions);
}

export function getQuestionBySlug(slug: string): AggregatedQuestion | undefined {
  return AGG_QUESTIONS.get(slug);
}

/** Companies (name + slug) that ask a given normalized question. */
export function getCompaniesForQuestion(slug: string): CompanyAppearance[] {
  return AGG_QUESTIONS.get(slug)?.companies ?? [];
}

function buildAggregatedTopics(): Map<string, AggregatedTopic> {
  const map = new Map<string, AggregatedTopic>();
  for (const company of COMPANIES) {
    for (const t of company.topics) {
      const slug = topicSlug(t.name);
      let entry = map.get(slug);
      if (!entry) {
        entry = {
          slug,
          name: t.name,
          maxConfidence: t.confidence,
          companies: [],
          patterns: [],
          questions: [],
        };
        map.set(slug, entry);
      }
      entry.maxConfidence = Math.max(entry.maxConfidence, t.confidence);
      entry.companies.push(appearance(company, t.confidence, t.levels));
    }
  }
  // Derive patterns + questions per topic from the aggregated questions.
  for (const q of AGG_QUESTIONS.values()) {
    const entry = map.get(topicSlug(q.topic));
    if (!entry) continue;
    entry.questions.push(q);
    if (q.pattern && !entry.patterns.includes(q.pattern)) entry.patterns.push(q.pattern);
  }
  for (const entry of map.values()) {
    entry.companies.sort((a, b) => b.confidence - a.confidence);
    entry.questions.sort(sortAggregatedQuestions);
  }
  return map;
}

const AGG_TOPICS = buildAggregatedTopics();

export function getAllTopics(): AggregatedTopic[] {
  return Array.from(AGG_TOPICS.values()).sort((a, b) => b.maxConfidence - a.maxConfidence);
}

export function getTopicBySlug(slug: string): AggregatedTopic | undefined {
  return AGG_TOPICS.get(slug);
}

function buildAggregatedPatterns(): Map<string, AggregatedPattern> {
  const map = new Map<string, AggregatedPattern>();
  for (const company of COMPANIES) {
    for (const p of company.patterns) {
      const slug = patternSlug(p.name);
      let entry = map.get(slug);
      if (!entry) {
        entry = {
          slug,
          name: p.name,
          maxConfidence: p.confidence,
          companies: [],
          topics: [],
          questions: [],
        };
        map.set(slug, entry);
      }
      entry.maxConfidence = Math.max(entry.maxConfidence, p.confidence);
      entry.companies.push(appearance(company, p.confidence, []));
      for (const t of p.topics) if (!entry.topics.includes(t)) entry.topics.push(t);
    }
  }
  for (const q of AGG_QUESTIONS.values()) {
    const entry = map.get(patternSlug(q.pattern));
    if (!entry) continue;
    entry.questions.push(q);
    if (q.topic && !entry.topics.includes(q.topic)) entry.topics.push(q.topic);
  }
  for (const entry of map.values()) {
    entry.companies.sort((a, b) => b.confidence - a.confidence);
    entry.questions.sort(sortAggregatedQuestions);
  }
  return map;
}

const AGG_PATTERNS = buildAggregatedPatterns();

export function getAllPatterns(): AggregatedPattern[] {
  return Array.from(AGG_PATTERNS.values()).sort((a, b) => b.maxConfidence - a.maxConfidence);
}

export function getPatternBySlug(slug: string): AggregatedPattern | undefined {
  return AGG_PATTERNS.get(slug);
}

function buildAggregatedSystemDesign(): AggregatedSystemDesign[] {
  const map = new Map<string, AggregatedSystemDesign>();
  for (const company of COMPANIES) {
    for (const s of company.system_design) {
      const slug = systemDesignSlug(s.title);
      let entry = map.get(slug);
      if (!entry) {
        entry = {
          slug,
          title: s.title,
          levels: [],
          maxConfidence: s.confidence,
          companies: [],
          reason: s.reason,
        };
        map.set(slug, entry);
      }
      entry.maxConfidence = Math.max(entry.maxConfidence, s.confidence);
      entry.levels = uniq([...entry.levels, ...s.levels]);
      entry.reason = mergeText(entry.reason, s.reason);
      entry.companies.push(appearance(company, s.confidence, s.levels));
    }
  }
  const list = Array.from(map.values());
  for (const e of list) e.companies.sort((a, b) => b.confidence - a.confidence);
  return list.sort((a, b) => b.maxConfidence - a.maxConfidence);
}

const AGG_SYSTEM_DESIGN = buildAggregatedSystemDesign();

export function getAllSystemDesign(): AggregatedSystemDesign[] {
  return AGG_SYSTEM_DESIGN;
}

function buildAggregatedBehavioral(): AggregatedBehavioral[] {
  const map = new Map<string, AggregatedBehavioral>();
  for (const company of COMPANIES) {
    for (const b of company.behavioral) {
      const slug = behavioralSlug(b.theme);
      let entry = map.get(slug);
      if (!entry) {
        entry = {
          slug,
          theme: b.theme,
          maxConfidence: b.confidence,
          companies: [],
          sampleQuestions: [],
        };
        map.set(slug, entry);
      }
      entry.maxConfidence = Math.max(entry.maxConfidence, b.confidence);
      entry.companies.push(appearance(company, b.confidence, []));
      for (const q of b.sample_questions)
        if (!entry.sampleQuestions.includes(q)) entry.sampleQuestions.push(q);
    }
  }
  const list = Array.from(map.values());
  for (const e of list) e.companies.sort((a, b) => b.confidence - a.confidence);
  return list.sort((a, b) => b.maxConfidence - a.maxConfidence);
}

const AGG_BEHAVIORAL = buildAggregatedBehavioral();

export function getAllBehavioral(): AggregatedBehavioral[] {
  return AGG_BEHAVIORAL;
}

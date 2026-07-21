import type {
  BehavioralIntelligence,
  CompanyInterviewData,
  CompanySummary,
  Difficulty,
  LevelGuidance,
  PatternIntelligence,
  QuestionIntelligence,
  Source,
  SystemDesignIntelligence,
  TopicIntelligence,
} from "@/types";
import { questionSlug } from "@/lib/slugs";

const DIFFICULTIES: Difficulty[] = ["Easy", "Medium", "Hard"];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Thrown when a company data file fails required-field validation. */
export class DataValidationError extends Error {
  constructor(source: string, message: string) {
    super(`Invalid company data in "${source}": ${message}`);
    this.name = "DataValidationError";
  }
}

function fail(source: string, message: string): never {
  throw new DataValidationError(source, message);
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requireString(source: string, value: unknown, field: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    fail(source, `field "${field}" must be a non-empty string`);
  }
  return value;
}

function requireStringArray(source: string, value: unknown, field: string): string[] {
  if (!Array.isArray(value) || value.some((v) => typeof v !== "string")) {
    fail(source, `field "${field}" must be an array of strings`);
  }
  return value as string[];
}

function requireNonEmptyStringArray(source: string, value: unknown, field: string): string[] {
  const arr = requireStringArray(source, value, field);
  if (arr.length === 0 || arr.some((v) => v.trim() === "")) {
    fail(source, `field "${field}" must be a non-empty array of non-empty strings`);
  }
  return arr;
}

function requireConfidence(source: string, value: unknown, field: string): number {
  if (typeof value !== "number" || Number.isNaN(value) || value < 0 || value > 100) {
    fail(source, `field "${field}" must be a number between 0 and 100 (got ${String(value)})`);
  }
  return value;
}

function validateTopic(source: string, raw: unknown, index: number): TopicIntelligence {
  if (!isObject(raw)) fail(source, `topics[${index}] must be an object`);
  return {
    name: requireString(source, raw.name, `topics[${index}].name`),
    confidence: requireConfidence(source, raw.confidence, `topics[${index}].confidence`),
    estimated_frequency: requireString(
      source,
      raw.estimated_frequency,
      `topics[${index}].estimated_frequency`,
    ),
    levels: requireNonEmptyStringArray(source, raw.levels, `topics[${index}].levels`),
    reason: requireString(source, raw.reason, `topics[${index}].reason`),
  };
}

function validatePattern(source: string, raw: unknown, index: number): PatternIntelligence {
  if (!isObject(raw)) fail(source, `patterns[${index}] must be an object`);
  return {
    name: requireString(source, raw.name, `patterns[${index}].name`),
    confidence: requireConfidence(source, raw.confidence, `patterns[${index}].confidence`),
    topics: requireStringArray(source, raw.topics, `patterns[${index}].topics`),
    reason: requireString(source, raw.reason, `patterns[${index}].reason`),
  };
}

function validateQuestion(source: string, raw: unknown, index: number): QuestionIntelligence {
  if (!isObject(raw)) fail(source, `questions[${index}] must be an object`);
  const difficulty = raw.difficulty;
  if (typeof difficulty !== "string" || !DIFFICULTIES.includes(difficulty as Difficulty)) {
    fail(
      source,
      `questions[${index}].difficulty must be one of ${DIFFICULTIES.join(", ")} (got ${String(difficulty)})`,
    );
  }
  return {
    title: requireString(source, raw.title, `questions[${index}].title`),
    leetcode_slug: typeof raw.leetcode_slug === "string" ? raw.leetcode_slug : "",
    difficulty: difficulty as Difficulty,
    topic: requireString(source, raw.topic, `questions[${index}].topic`),
    pattern: requireString(source, raw.pattern, `questions[${index}].pattern`),
    levels: requireNonEmptyStringArray(source, raw.levels, `questions[${index}].levels`),
    confidence: requireConfidence(source, raw.confidence, `questions[${index}].confidence`),
    why_asked: requireString(source, raw.why_asked, `questions[${index}].why_asked`),
    recognition_signals: requireStringArray(
      source,
      raw.recognition_signals,
      `questions[${index}].recognition_signals`,
    ),
    common_mistakes: requireStringArray(
      source,
      raw.common_mistakes,
      `questions[${index}].common_mistakes`,
    ),
    related_questions: requireStringArray(
      source,
      raw.related_questions,
      `questions[${index}].related_questions`,
    ),
    evidence_type: typeof raw.evidence_type === "string" ? raw.evidence_type : undefined,
  };
}

function validateSystemDesign(
  source: string,
  raw: unknown,
  index: number,
): SystemDesignIntelligence {
  if (!isObject(raw)) fail(source, `system_design[${index}] must be an object`);
  return {
    title: requireString(source, raw.title, `system_design[${index}].title`),
    levels: requireNonEmptyStringArray(source, raw.levels, `system_design[${index}].levels`),
    confidence: requireConfidence(source, raw.confidence, `system_design[${index}].confidence`),
    reason: requireString(source, raw.reason, `system_design[${index}].reason`),
  };
}

function validateBehavioral(source: string, raw: unknown, index: number): BehavioralIntelligence {
  if (!isObject(raw)) fail(source, `behavioral[${index}] must be an object`);
  return {
    theme: requireString(source, raw.theme, `behavioral[${index}].theme`),
    confidence: requireConfidence(source, raw.confidence, `behavioral[${index}].confidence`),
    sample_questions: requireStringArray(
      source,
      raw.sample_questions,
      `behavioral[${index}].sample_questions`,
    ),
  };
}

function validateSummary(source: string, raw: unknown): CompanySummary {
  if (!isObject(raw)) fail(source, `summary must be an object`);
  if (typeof raw.recommended_question_count !== "number") {
    fail(source, `summary.recommended_question_count must be a number`);
  }
  return {
    overall_focus: requireString(source, raw.overall_focus, "summary.overall_focus"),
    most_common_topics: requireStringArray(
      source,
      raw.most_common_topics,
      "summary.most_common_topics",
    ),
    most_common_patterns: requireStringArray(
      source,
      raw.most_common_patterns,
      "summary.most_common_patterns",
    ),
    recommended_question_count: raw.recommended_question_count,
  };
}

function validateLevelGuidance(source: string, raw: unknown, index: number): LevelGuidance {
  if (!isObject(raw)) fail(source, `level_guidance[${index}] must be an object`);
  return {
    level: requireString(source, raw.level, `level_guidance[${index}].level`),
    coding_expectation: requireString(
      source,
      raw.coding_expectation,
      `level_guidance[${index}].coding_expectation`,
    ),
    system_design_expectation: requireString(
      source,
      raw.system_design_expectation,
      `level_guidance[${index}].system_design_expectation`,
    ),
    behavioral_expectation: requireString(
      source,
      raw.behavioral_expectation,
      `level_guidance[${index}].behavioral_expectation`,
    ),
  };
}

function validateSource(source: string, raw: unknown, index: number): Source {
  if (!isObject(raw)) fail(source, `sources[${index}] must be an object`);
  return {
    name: requireString(source, raw.name, `sources[${index}].name`),
    platform: typeof raw.platform === "string" ? raw.platform : "",
    url: typeof raw.url === "string" ? raw.url : "",
    date_accessed: typeof raw.date_accessed === "string" ? raw.date_accessed : "",
    use: typeof raw.use === "string" ? raw.use : "",
  };
}

/**
 * Validate a raw parsed company file. Throws a `DataValidationError` with a
 * clear message when any required field is missing or malformed.
 */
export function validateCompanyData(raw: unknown, source: string): CompanyInterviewData {
  if (!isObject(raw)) fail(source, "root value must be an object");

  const company = requireString(source, raw.company, "company");
  const last_updated = requireString(source, raw.last_updated, "last_updated");
  if (!DATE_RE.test(last_updated)) {
    fail(source, `last_updated must be an ISO date (YYYY-MM-DD), got "${last_updated}"`);
  }
  if (Number.isNaN(Date.parse(last_updated))) {
    fail(source, `last_updated is not a valid date: "${last_updated}"`);
  }

  const topics = (Array.isArray(raw.topics) ? raw.topics : fail(source, "topics must be an array"))
    .map((t, i) => validateTopic(source, t, i));
  const patterns = (
    Array.isArray(raw.patterns) ? raw.patterns : fail(source, "patterns must be an array")
  ).map((p, i) => validatePattern(source, p, i));
  const questions = (
    Array.isArray(raw.questions) ? raw.questions : fail(source, "questions must be an array")
  ).map((q, i) => validateQuestion(source, q, i));
  const system_design = (
    Array.isArray(raw.system_design)
      ? raw.system_design
      : fail(source, "system_design must be an array")
  ).map((s, i) => validateSystemDesign(source, s, i));
  const behavioral = (
    Array.isArray(raw.behavioral) ? raw.behavioral : fail(source, "behavioral must be an array")
  ).map((b, i) => validateBehavioral(source, b, i));

  // No duplicate question slugs within a single company.
  const seen = new Map<string, string>();
  for (const q of questions) {
    const slug = questionSlug(q.title);
    if (seen.has(slug)) {
      fail(source, `duplicate question slug "${slug}" ("${seen.get(slug)}" and "${q.title}")`);
    }
    seen.set(slug, q.title);
  }

  const level_guidance = Array.isArray(raw.level_guidance)
    ? raw.level_guidance.map((g, i) => validateLevelGuidance(source, g, i))
    : undefined;
  const sources = Array.isArray(raw.sources)
    ? raw.sources.map((s, i) => validateSource(source, s, i))
    : undefined;

  return {
    company,
    last_updated,
    research_window: requireString(source, raw.research_window, "research_window"),
    preparation_order: requireStringArray(source, raw.preparation_order, "preparation_order"),
    topics,
    patterns,
    questions,
    system_design,
    behavioral,
    summary: raw.summary == null ? undefined : validateSummary(source, raw.summary),
    level_guidance,
    sources,
  };
}

/** Warn (do not fail) about related-question references that cannot be resolved. */
export function warnUnresolvedRelatedQuestions(
  company: CompanyInterviewData,
  knownSlugs: Set<string>,
): void {
  for (const q of company.questions) {
    for (const related of q.related_questions) {
      const slug = questionSlug(related);
      if (!slug) {
        console.warn(
          `[data] ${company.company}: related question "${related}" of "${q.title}" cannot be normalized`,
        );
      } else if (!knownSlugs.has(slug)) {
        console.warn(
          `[data] ${company.company}: related question "${related}" of "${q.title}" has no matching question page`,
        );
      }
    }
  }
}

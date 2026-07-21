/**
 * Canonical Interview Intelligence data schema.
 * These types mirror the structure of the company JSON files in `data/companies`,
 * which are the single source of truth for all interview intelligence.
 */

export type Difficulty = "Easy" | "Medium" | "Hard";

export interface TopicIntelligence {
  name: string;
  confidence: number;
  estimated_frequency: string;
  levels: string[];
  reason: string;
}

export interface PatternIntelligence {
  name: string;
  confidence: number;
  topics: string[];
  reason: string;
}

export interface QuestionIntelligence {
  title: string;
  leetcode_slug: string;
  difficulty: Difficulty;
  topic: string;
  pattern: string;
  levels: string[];
  confidence: number;
  why_asked: string;
  recognition_signals: string[];
  common_mistakes: string[];
  related_questions: string[];
  /** How the question was sourced (e.g. representative vs. reported). Optional. */
  evidence_type?: string;
}

export interface SystemDesignIntelligence {
  title: string;
  levels: string[];
  confidence: number;
  reason: string;
}

export interface BehavioralIntelligence {
  theme: string;
  confidence: number;
  sample_questions: string[];
}

export interface CompanySummary {
  overall_focus: string;
  most_common_topics: string[];
  most_common_patterns: string[];
  recommended_question_count: number;
}

/** Per-level expectations for coding, system design, and behavioral rounds. */
export interface LevelGuidance {
  level: string;
  coding_expectation: string;
  system_design_expectation: string;
  behavioral_expectation: string;
}

/** A public interview-report source backing a company's data. */
export interface Source {
  name: string;
  platform: string;
  url: string;
  date_accessed: string;
  use: string;
}

export interface CompanyInterviewData {
  company: string;
  last_updated: string;
  research_window: string;
  preparation_order: string[];
  topics: TopicIntelligence[];
  patterns: PatternIntelligence[];
  questions: QuestionIntelligence[];
  system_design: SystemDesignIntelligence[];
  behavioral: BehavioralIntelligence[];
  /** Optional in source data; derived at load time when absent. */
  summary?: CompanySummary;
  level_guidance?: LevelGuidance[];
  sources?: Source[];
}

/** A validated company plus its derived slug and guaranteed summary. */
export interface Company extends CompanyInterviewData {
  slug: string;
  summary: CompanySummary;
}

/* ------------------------------------------------------------------ *
 * Derived / view types (computed from the canonical data, never stored)
 * ------------------------------------------------------------------ */

/** A company's appearance for a shared question/topic/pattern. */
export interface CompanyAppearance {
  company: string;
  slug: string;
  confidence: number;
  levels: string[];
}

/** A single question aggregated across every company that asks it. */
export interface AggregatedQuestion {
  slug: string;
  title: string;
  leetcodeSlug: string;
  difficulty: Difficulty;
  topic: string;
  pattern: string;
  levels: string[];
  maxConfidence: number;
  companies: CompanyAppearance[];
  whyAsked: string;
  recognitionSignals: string[];
  commonMistakes: string[];
  relatedQuestions: { title: string; slug: string }[];
  /** How the question was sourced (e.g. representative vs. reported). Optional. */
  evidenceType?: string;
}

/** A topic aggregated across companies. */
export interface AggregatedTopic {
  slug: string;
  name: string;
  maxConfidence: number;
  companies: CompanyAppearance[];
  patterns: string[];
  questions: AggregatedQuestion[];
}

/** A pattern aggregated across companies. */
export interface AggregatedPattern {
  slug: string;
  name: string;
  maxConfidence: number;
  companies: CompanyAppearance[];
  topics: string[];
  questions: AggregatedQuestion[];
}

/** A system-design theme aggregated across companies. */
export interface AggregatedSystemDesign {
  slug: string;
  title: string;
  levels: string[];
  maxConfidence: number;
  companies: CompanyAppearance[];
  reason: string;
}

/** A behavioral theme aggregated across companies. */
export interface AggregatedBehavioral {
  slug: string;
  theme: string;
  maxConfidence: number;
  companies: CompanyAppearance[];
  sampleQuestions: string[];
}

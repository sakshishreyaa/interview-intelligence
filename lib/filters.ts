import type { Difficulty, QuestionIntelligence } from "@/types";

/** Question filter state, shared between the company dashboard and URL params. */
export interface QuestionFilterState {
  level?: string;
  topic?: string;
  pattern?: string;
  difficulty?: Difficulty;
  minConfidence?: number;
  search?: string;
}

const DIFFICULTIES: Difficulty[] = ["Easy", "Medium", "Hard"];
const DIFFICULTY_ORDER: Record<Difficulty, number> = { Easy: 0, Medium: 1, Hard: 2 };

/** Parse filter state from URL search params (client-safe, no server imports). */
export function parseQuestionFilters(params: URLSearchParams): QuestionFilterState {
  const state: QuestionFilterState = {};
  const level = params.get("level");
  if (level && level !== "All") state.level = level;
  const topic = params.get("topic");
  if (topic) state.topic = topic;
  const pattern = params.get("pattern");
  if (pattern) state.pattern = pattern;
  const difficulty = params.get("difficulty");
  if (difficulty && DIFFICULTIES.includes(difficulty as Difficulty))
    state.difficulty = difficulty as Difficulty;
  const min = params.get("minConfidence");
  if (min != null && min !== "") {
    const n = Number(min);
    if (!Number.isNaN(n)) state.minConfidence = n;
  }
  const search = params.get("q");
  if (search) state.search = search;
  return state;
}

/** Serialize filter state into a URLSearchParams-compatible record. */
export function serializeQuestionFilters(state: QuestionFilterState): Record<string, string> {
  const out: Record<string, string> = {};
  if (state.level) out.level = state.level;
  if (state.topic) out.topic = state.topic;
  if (state.pattern) out.pattern = state.pattern;
  if (state.difficulty) out.difficulty = state.difficulty;
  if (state.minConfidence != null) out.minConfidence = String(state.minConfidence);
  if (state.search) out.q = state.search;
  return out;
}

/** Filter + sort questions (confidence desc, difficulty, title). Pure + client-safe. */
export function filterQuestions(
  questions: QuestionIntelligence[],
  state: QuestionFilterState,
): QuestionIntelligence[] {
  const search = state.search?.trim().toLowerCase();
  return questions
    .filter((q) => {
      if (state.level && !q.levels.includes(state.level)) return false;
      if (state.topic && q.topic !== state.topic) return false;
      if (state.pattern && q.pattern !== state.pattern) return false;
      if (state.difficulty && q.difficulty !== state.difficulty) return false;
      if (state.minConfidence != null && q.confidence < state.minConfidence) return false;
      if (search && !q.title.toLowerCase().includes(search)) return false;
      return true;
    })
    .slice()
    .sort((a, b) => {
      if (b.confidence !== a.confidence) return b.confidence - a.confidence;
      const d = DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty];
      if (d !== 0) return d;
      return a.title.localeCompare(b.title);
    });
}

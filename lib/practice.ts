export interface PracticeQuestion {
  id: string;
  title: string;
  company: string;
  companySlug: string;
  category: string;
  difficulty: "Medium" | "Hard";
  role: string;
  prompt: string;
  followups: string[];
  review: string[];
  provenance: "Original practice";
}

export interface PracticePack {
  slug: string;
  company: string;
  focus: string;
  count: number;
}

export interface PracticeCatalog {
  version: number;
  updated: string;
  packs: PracticePack[];
  questions: PracticeQuestion[];
}

export interface Progress {
  saved: boolean;
  practiced: boolean;
  notes: string;
}
export type ProgressMap = Record<string, Progress>;
export const EMPTY_PROGRESS: Progress = { saved: false, practiced: false, notes: "" };
export const STORAGE_KEY = "interview-intelligence.practice.v1";

export interface PracticeFilters {
  query?: string;
  company?: string;
  role?: string;
  category?: string;
  difficulty?: string;
  status?: string;
}

export function filterPractice(questions: PracticeQuestion[], filters: PracticeFilters, progress: ProgressMap): PracticeQuestion[] {
  const words = filters.query?.toLowerCase().trim().split(/\s+/).filter(Boolean) ?? [];
  return questions.filter((q) => {
    if (filters.company && q.companySlug !== filters.company) return false;
    if (filters.role && q.role !== filters.role) return false;
    if (filters.category && q.category !== filters.category) return false;
    if (filters.difficulty && q.difficulty !== filters.difficulty) return false;
    const state = progress[q.id];
    if (filters.status === "saved" && !state?.saved) return false;
    if (filters.status === "practiced" && !state?.practiced) return false;
    if (filters.status === "unpracticed" && state?.practiced) return false;
    const haystack = [q.title, q.company, q.role, q.category, q.difficulty, q.prompt, ...q.followups, ...q.review].join(" ").toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
}

export function readProgress(raw: string | null, allowedIds: Set<string>): ProgressMap {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const result: ProgressMap = {};
    for (const [id, value] of Object.entries(parsed)) {
      if (!allowedIds.has(id) || !value || typeof value !== "object" || Array.isArray(value)) continue;
      const entry = value as Partial<Progress>;
      result[id] = {
        saved: entry.saved === true,
        practiced: entry.practiced === true,
        notes: typeof entry.notes === "string" ? entry.notes.slice(0, 4000) : "",
      };
    }
    return result;
  } catch {
    return {};
  }
}

export function nextUnpracticed(questions: PracticeQuestion[], progress: ProgressMap): PracticeQuestion | undefined {
  return questions.find((q) => !progress[q.id]?.practiced);
}

/** Keep this validator independent of UI and Next.js to support lightweight tests. */
export function validatePracticeCatalog(catalog: PracticeCatalog) {
  if (catalog.version !== 1 || !/^\d{4}-\d{2}-\d{2}$/.test(catalog.updated)) throw new Error("Unsupported practice catalog metadata");
  const ids = new Set<string>();
  const packIds = new Set<string>();
  for (const p of catalog.packs) {
    if (!p.slug || !p.company || !p.focus || packIds.has(p.slug) || !/^[a-z0-9-]+$/.test(p.slug)) throw new Error("Invalid or duplicate pack");
    packIds.add(p.slug);
    const entries = catalog.questions.filter((q) => q.companySlug === p.slug);
    if (!entries.length || entries.length !== p.count || entries.some((q) => q.company !== p.company)) throw new Error("Pack/question mismatch: " + p.slug);
  }
  for (const q of catalog.questions) {
    if (!packIds.has(q.companySlug) || ids.has(q.id) || !/^[a-z0-9-]+$/.test(q.id)) throw new Error("Invalid or duplicate question ID: " + q.id);
    ids.add(q.id);
    if (![q.title, q.category, q.role, q.prompt].every((s) => typeof s === "string" && s.trim()) ||
        !["Medium","Hard"].includes(q.difficulty) || q.provenance !== "Original practice" ||
        !Array.isArray(q.followups) || q.followups.length < 2 || !q.followups.every((s) => typeof s === "string" && s.trim()) ||
        !Array.isArray(q.review) || q.review.length < 3 || !q.review.every((s) => typeof s === "string" && s.trim())) {
      throw new Error("Incomplete practice question: " + q.id);
    }
  }
}

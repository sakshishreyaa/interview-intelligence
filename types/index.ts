export * from "./interview-data";

/** Entity kinds represented in the global search index. */
export type ContentKind =
  | "company"
  | "topic"
  | "pattern"
  | "question"
  | "system-design"
  | "behavioral";

/** Flat record used by the client-side search index. */
export interface SearchDoc {
  kind: ContentKind;
  slug: string;
  href: string;
  title: string;
  topic?: string;
  pattern?: string;
  difficulty?: string;
  companies: string[];
  levels: string[];
  confidence?: number;
  summary: string;
}

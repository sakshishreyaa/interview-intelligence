import type { ContentKind } from "@/types";

/** Canonical route for any content item. */
export function hrefFor(kind: ContentKind, slug: string): string {
  switch (kind) {
    case "company":
      return `/companies/${slug}`;
    case "topic":
      return `/dsa/topics/${slug}`;
    case "pattern":
      return `/dsa/patterns/${slug}`;
    case "question":
      return `/dsa/questions/${slug}`;
    case "system-design":
      return `/system-design#${slug}`;
    case "behavioral":
      return `/behavioral#${slug}`;
  }
}

const KIND_LABELS: Record<ContentKind, string> = {
  company: "Company",
  topic: "Topic",
  pattern: "Pattern",
  question: "Question",
  "system-design": "System Design",
  behavioral: "Behavioral",
};

export function kindLabel(kind: ContentKind): string {
  return KIND_LABELS[kind];
}

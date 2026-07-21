import type { SearchDoc } from "@/types";
import { ContentCard } from "@/components/content-card";

/** Responsive grid of content cards with an empty-state fallback. */
export function ContentGrid({
  docs,
  showKind = true,
  emptyMessage = "No results found.",
}: {
  docs: SearchDoc[];
  showKind?: boolean;
  emptyMessage?: string;
}) {
  if (docs.length === 0) {
    return <p className="py-12 text-center text-sm text-muted-foreground">{emptyMessage}</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {docs.map((doc) => (
        <ContentCard key={`${doc.kind}-${doc.slug}`} doc={doc} showKind={showKind} />
      ))}
    </div>
  );
}

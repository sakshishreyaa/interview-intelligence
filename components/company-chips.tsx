import Link from "next/link";
import type { CompanyAppearance } from "@/types";
import { Badge } from "@/components/ui/badge";
import { ConfidencePill } from "@/components/metrics";

/** Linked company chips with per-company confidence, ordered by confidence. */
export function CompanyChips({
  companies,
  showConfidence = true,
}: {
  companies: CompanyAppearance[];
  showConfidence?: boolean;
}) {
  if (companies.length === 0) {
    return <p className="text-sm text-muted-foreground">No companies mapped yet.</p>;
  }
  return (
    <div className="flex flex-wrap gap-2">
      {companies.map((company) => (
        <Link key={company.slug} href={`/companies/${company.slug}`} className="inline-flex">
          <Badge variant="secondary" className="gap-1.5 hover:bg-secondary/70">
            {company.company}
            {showConfidence && (
              <ConfidencePill value={company.confidence} className="min-w-0 border-0 px-0 py-0" />
            )}
          </Badge>
        </Link>
      ))}
    </div>
  );
}

/** Compact Easy/Medium/Hard progression readout. */
export function DifficultyProgression({
  counts,
}: {
  counts: { Easy: number; Medium: number; Hard: number };
}) {
  const items: [string, number][] = [
    ["Easy", counts.Easy],
    ["Medium", counts.Medium],
    ["Hard", counts.Hard],
  ];
  return (
    <div className="flex flex-wrap gap-2">
      {items.map(([label, value]) => (
        <Badge key={label} variant="outline" className="gap-1.5">
          {label}
          <span className="font-mono tabular-nums text-muted-foreground">{value}</span>
        </Badge>
      ))}
    </div>
  );
}

import Link from "next/link";
import { ConfidencePill } from "@/components/metrics";

export interface StatRow {
  title: string;
  href: string;
  count: number;
  confidence: number;
  frequency?: string;
}

/** Ranked list of topics/patterns with confidence, frequency and question counts. */
export function StatList({ rows }: { rows: StatRow[] }) {
  if (rows.length === 0) {
    return <p className="text-sm text-muted-foreground">No data yet.</p>;
  }
  return (
    <ul className="divide-y rounded-lg border">
      {rows.map((row) => (
        <li key={row.href} className="flex items-center justify-between gap-3 px-4 py-2.5">
          <Link
            href={row.href}
            className="truncate text-sm font-medium hover:underline underline-offset-4"
          >
            {row.title}
          </Link>
          <div className="flex shrink-0 items-center gap-2">
            {row.frequency && (
              <span className="hidden text-xs text-muted-foreground sm:inline">
                {row.frequency} freq
              </span>
            )}
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              {row.count}q
            </span>
            <ConfidencePill value={row.confidence} />
          </div>
        </li>
      ))}
    </ul>
  );
}

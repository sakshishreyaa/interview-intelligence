import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { ConfidencePill } from "@/components/metrics";
import { hrefFor } from "@/lib/hrefs";
import { leetcodeUrl } from "@/lib/slugs";

export interface QuestionRow {
  slug: string;
  title: string;
  difficulty: string;
  topic: string;
  pattern: string;
  levels: string[];
  confidence: number;
  leetcodeSlug?: string;
}

/** Dense, ranked question table driven directly by JSON intelligence data. */
export function QuestionRankTable({ rows }: { rows: QuestionRow[] }) {
  if (rows.length === 0) {
    return <p className="text-sm text-muted-foreground">No questions match these filters.</p>;
  }
  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
            <th className="w-10 px-3 py-2 font-medium">#</th>
            <th className="px-3 py-2 font-medium">Question</th>
            <th className="hidden px-3 py-2 font-medium md:table-cell">Topic</th>
            <th className="hidden px-3 py-2 font-medium lg:table-cell">Pattern</th>
            <th className="hidden px-3 py-2 font-medium lg:table-cell">Levels</th>
            <th className="px-3 py-2 font-medium">Diff</th>
            <th className="px-3 py-2 text-right font-medium">Conf</th>
            <th className="px-3 py-2 font-medium">LC</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {rows.map((row, index) => {
            const lc = leetcodeUrl(row.leetcodeSlug);
            return (
              <tr key={row.slug} className="hover:bg-muted/40">
                <td className="px-3 py-2 font-mono text-xs tabular-nums text-muted-foreground">
                  {index + 1}
                </td>
                <td className="px-3 py-2">
                  <Link
                    href={hrefFor("question", row.slug)}
                    className="font-medium hover:underline underline-offset-4"
                  >
                    {row.title}
                  </Link>
                </td>
                <td className="hidden px-3 py-2 text-muted-foreground md:table-cell">{row.topic}</td>
                <td className="hidden px-3 py-2 text-muted-foreground lg:table-cell">
                  {row.pattern}
                </td>
                <td className="hidden px-3 py-2 lg:table-cell">
                  <span className="font-mono text-xs text-muted-foreground">
                    {row.levels.join(" ")}
                  </span>
                </td>
                <td className="px-3 py-2 text-muted-foreground">{row.difficulty}</td>
                <td className="px-3 py-2 text-right">
                  <ConfidencePill value={row.confidence} />
                </td>
                <td className="px-3 py-2">
                  {lc ? (
                    <a
                      href={lc}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-muted-foreground hover:text-foreground"
                      aria-label={`Open ${row.title} on LeetCode`}
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="text-muted-foreground/40">—</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

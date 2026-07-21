import type {
  BehavioralIntelligence,
  PatternIntelligence,
  SystemDesignIntelligence,
  TopicIntelligence,
} from "@/types";
import { Badge } from "@/components/ui/badge";
import { ConfidencePill } from "@/components/metrics";

/** Ranked topic table with per-topic question counts. */
export function TopicTable({
  topics,
  countFor,
}: {
  topics: TopicIntelligence[];
  countFor: (name: string) => number;
}) {
  if (topics.length === 0)
    return <p className="text-sm text-muted-foreground">No topics for this level.</p>;
  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
            <th className="w-10 px-3 py-2 font-medium">#</th>
            <th className="px-3 py-2 font-medium">Topic</th>
            <th className="hidden px-3 py-2 font-medium sm:table-cell">Frequency</th>
            <th className="hidden px-3 py-2 font-medium lg:table-cell">Levels</th>
            <th className="px-3 py-2 text-right font-medium">Qs</th>
            <th className="px-3 py-2 text-right font-medium">Conf</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {topics.map((t, i) => (
            <tr key={t.name} className="align-top hover:bg-muted/40">
              <td className="px-3 py-2 font-mono text-xs tabular-nums text-muted-foreground">
                {i + 1}
              </td>
              <td className="px-3 py-2">
                <div className="font-medium">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.reason}</div>
              </td>
              <td className="hidden px-3 py-2 text-muted-foreground sm:table-cell">
                {t.estimated_frequency}
              </td>
              <td className="hidden px-3 py-2 lg:table-cell">
                <span className="font-mono text-xs text-muted-foreground">
                  {t.levels.join(" ")}
                </span>
              </td>
              <td className="px-3 py-2 text-right font-mono text-xs tabular-nums text-muted-foreground">
                {countFor(t.name)}
              </td>
              <td className="px-3 py-2 text-right">
                <ConfidencePill value={t.confidence} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Ranked pattern table with per-pattern question counts. */
export function PatternTable({
  patterns,
  countFor,
}: {
  patterns: PatternIntelligence[];
  countFor: (name: string) => number;
}) {
  if (patterns.length === 0)
    return <p className="text-sm text-muted-foreground">No patterns for this level.</p>;
  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
            <th className="w-10 px-3 py-2 font-medium">#</th>
            <th className="px-3 py-2 font-medium">Pattern</th>
            <th className="hidden px-3 py-2 font-medium md:table-cell">Topics</th>
            <th className="px-3 py-2 text-right font-medium">Qs</th>
            <th className="px-3 py-2 text-right font-medium">Conf</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {patterns.map((p, i) => (
            <tr key={p.name} className="align-top hover:bg-muted/40">
              <td className="px-3 py-2 font-mono text-xs tabular-nums text-muted-foreground">
                {i + 1}
              </td>
              <td className="px-3 py-2">
                <div className="font-medium">{p.name}</div>
                <div className="text-xs text-muted-foreground">{p.reason}</div>
              </td>
              <td className="hidden px-3 py-2 text-muted-foreground md:table-cell">
                {p.topics.join(", ")}
              </td>
              <td className="px-3 py-2 text-right font-mono text-xs tabular-nums text-muted-foreground">
                {countFor(p.name)}
              </td>
              <td className="px-3 py-2 text-right">
                <ConfidencePill value={p.confidence} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Ranked system-design list. */
export function SystemDesignList({ items }: { items: SystemDesignIntelligence[] }) {
  if (items.length === 0)
    return <p className="text-sm text-muted-foreground">No system design for this level.</p>;
  return (
    <ul className="divide-y rounded-lg border">
      {items.map((s) => (
        <li key={s.title} className="flex items-start justify-between gap-3 px-4 py-3">
          <div>
            <div className="font-medium">{s.title}</div>
            <div className="text-xs text-muted-foreground">{s.reason}</div>
            <div className="mt-1 flex flex-wrap gap-1">
              {s.levels.map((l) => (
                <Badge key={l} variant="outline" className="font-mono text-[10px]">
                  {l}
                </Badge>
              ))}
            </div>
          </div>
          <ConfidencePill value={s.confidence} />
        </li>
      ))}
    </ul>
  );
}

/** Ranked behavioral themes with sample questions. */
export function BehavioralList({ items }: { items: BehavioralIntelligence[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="space-y-3">
      {items.map((b) => (
        <li key={b.theme} className="rounded-lg border p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="font-medium">{b.theme}</span>
            <ConfidencePill value={b.confidence} />
          </div>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            {b.sample_questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

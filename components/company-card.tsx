import Link from "next/link";
import type { Company } from "@/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

/** Company card: name, update date, top topics/patterns and question count. */
export function CompanyCard({ company }: { company: Company }) {
  const topTopics = company.topics
    .slice()
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, 3);
  const topPatterns = company.patterns
    .slice()
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, 3);

  return (
    <Link href={`/companies/${company.slug}`} className="group focus:outline-none">
      <Card className="flex h-full flex-col gap-3 p-4 transition-colors group-hover:border-foreground/30 group-focus-visible:ring-2 group-focus-visible:ring-ring">
        <div className="flex items-start justify-between gap-2">
          <span className="font-semibold tracking-tight">{company.company}</span>
          <span className="font-mono text-xs tabular-nums text-muted-foreground">
            {company.questions.length}q
          </span>
        </div>
        <div className="flex flex-wrap gap-1">
          {topTopics.map((t) => (
            <Badge key={t.name} variant="secondary" className="text-[10px]">
              {t.name}
            </Badge>
          ))}
        </div>
        <div className="flex flex-wrap gap-1">
          {topPatterns.map((p) => (
            <Badge key={p.name} variant="outline" className="text-[10px]">
              {p.name}
            </Badge>
          ))}
        </div>
        <span className="mt-auto text-xs text-muted-foreground">Updated {company.last_updated}</span>
      </Card>
    </Link>
  );
}

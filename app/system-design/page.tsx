import type { Metadata } from "next";
import Link from "next/link";
import { getAllSystemDesign } from "@/lib/company-data";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { ConfidencePill } from "@/components/metrics";

export const metadata: Metadata = {
  title: "System Design",
  description:
    "Most-asked system design interview problems across companies, ranked by confidence.",
  alternates: { canonical: "/system-design" },
};

export default function SystemDesignPage() {
  const items = getAllSystemDesign();
  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "System Design" }]} />
      <PageHeader
        title="System Design"
        description="The designs companies ask most, with the levels and companies that expect them."
      />
      <ul className="divide-y rounded-lg border">
        {items.map((item) => (
          <li
            key={item.slug}
            id={item.slug}
            className="flex scroll-mt-24 items-start justify-between gap-4 px-4 py-4"
          >
            <div className="space-y-2">
              <div className="font-medium">{item.title}</div>
              <p className="text-sm text-muted-foreground">{item.reason}</p>
              <div className="flex flex-wrap gap-1.5">
                {item.levels.map((l) => (
                  <Badge key={l} variant="outline" className="font-mono text-[10px]">
                    {l}
                  </Badge>
                ))}
                {item.companies.map((c) => (
                  <Link key={c.slug} href={`/companies/${c.slug}`}>
                    <Badge variant="secondary" className="hover:bg-secondary/70">
                      {c.company}
                    </Badge>
                  </Link>
                ))}
              </div>
            </div>
            <ConfidencePill value={item.maxConfidence} />
          </li>
        ))}
      </ul>
    </div>
  );
}

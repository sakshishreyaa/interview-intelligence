import type { Metadata } from "next";
import Link from "next/link";
import { getAllBehavioral } from "@/lib/company-data";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { ConfidencePill } from "@/components/metrics";

export const metadata: Metadata = {
  title: "Behavioral",
  description: "Behavioral interview themes companies screen for, with sample questions.",
  alternates: { canonical: "/behavioral" },
};

export default function BehavioralPage() {
  const items = getAllBehavioral();
  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Behavioral" }]} />
      <PageHeader
        title="Behavioral"
        description="The themes companies screen for, with representative questions to prepare."
      />
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.slug} id={item.slug} className="scroll-mt-24 rounded-lg border p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="font-medium">{item.theme}</span>
              <ConfidencePill value={item.maxConfidence} />
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {item.companies.map((c) => (
                <Link key={c.slug} href={`/companies/${c.slug}`}>
                  <Badge variant="secondary" className="hover:bg-secondary/70">
                    {c.company}
                  </Badge>
                </Link>
              ))}
            </div>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {item.sampleQuestions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

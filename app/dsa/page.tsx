import type { Metadata } from "next";
import Link from "next/link";
import {
  getAllPatterns,
  getAllQuestionsAggregated,
  getAllTopics,
} from "@/lib/company-data";
import { buildAllSearchDocs } from "@/lib/search";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ContentGrid } from "@/components/content-grid";

export const metadata: Metadata = {
  title: "DSA",
  description:
    "Data structures and algorithms: topics, patterns and representative interview questions.",
  alternates: { canonical: "/dsa" },
};

export default function DsaPage() {
  const topics = getAllTopics();
  const patterns = getAllPatterns();
  const questions = getAllQuestionsAggregated();
  const patternDocs = buildAllSearchDocs()
    .filter((d) => d.kind === "pattern")
    .slice(0, 6);

  const links = [
    {
      title: "Topics",
      href: "/dsa/topics",
      count: topics.length,
      description: "Foundational areas to master.",
    },
    {
      title: "Patterns",
      href: "/dsa/patterns",
      count: patterns.length,
      description: "Reusable problem-solving templates.",
    },
    {
      title: "Questions",
      href: "/dsa/questions",
      count: questions.length,
      description: "Representative, high-signal questions.",
    },
  ];

  return (
    <div className="space-y-10">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "DSA" }]} />
      <PageHeader
        title="Data Structures & Algorithms"
        description="Study by topic, learn the pattern, then practice representative questions."
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="group focus:outline-none">
            <Card className="h-full transition-colors group-hover:border-foreground/30 group-focus-visible:ring-2 group-focus-visible:ring-ring">
              <CardHeader>
                <CardTitle className="flex items-baseline justify-between">
                  {link.title}
                  <span className="text-2xl font-bold">{link.count}</span>
                </CardTitle>
                <CardDescription>{link.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
      <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight">Popular patterns</h2>
        <ContentGrid docs={patternDocs} showKind={false} />
      </section>
    </div>
  );
}

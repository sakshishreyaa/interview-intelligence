import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPatterns, getPatternBySlug } from "@/lib/company-data";
import { questionSlug } from "@/lib/slugs";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Section } from "@/components/section";
import { Badge } from "@/components/ui/badge";
import { CompanyChips } from "@/components/company-chips";
import { QuestionRankTable, type QuestionRow } from "@/components/question-rank-table";

export function generateStaticParams() {
  return getAllPatterns().map((pattern) => ({ slug: pattern.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pattern = getPatternBySlug(slug);
  if (!pattern) return {};
  const companies = pattern.companies.map((c) => c.company).join(", ");
  return {
    title: `${pattern.name} — Interview Pattern`,
    description: `${pattern.name} interview intelligence: related topics, ranked questions and companies (${companies}) that ask it.`,
    alternates: { canonical: `/dsa/patterns/${slug}` },
  };
}

export default async function PatternPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pattern = getPatternBySlug(slug);
  if (!pattern) notFound();

  const rows: QuestionRow[] = pattern.questions.map((q) => ({
    slug: questionSlug(q.title),
    title: q.title,
    difficulty: q.difficulty,
    topic: q.topic,
    pattern: q.pattern,
    levels: q.levels,
    confidence: q.maxConfidence,
    leetcodeSlug: q.leetcodeSlug,
  }));

  return (
    <article className="mx-auto max-w-3xl space-y-12">
      <div>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "DSA", href: "/dsa" },
            { label: "Patterns", href: "/dsa/patterns" },
            { label: pattern.name },
          ]}
        />
        <h1 className="text-3xl font-bold tracking-tight">{pattern.name}</h1>
      </div>

      <Section title="Companies asking this pattern" description="Per-company interview confidence.">
        <CompanyChips companies={pattern.companies} />
      </Section>

      {pattern.topics.length > 0 && (
        <Section title="Related topics">
          <div className="flex flex-wrap gap-2">
            {pattern.topics.map((t) => (
              <Badge key={t} variant="secondary">
                {t}
              </Badge>
            ))}
          </div>
        </Section>
      )}

      <Section title="Questions using this pattern">
        <QuestionRankTable rows={rows} />
      </Section>
    </article>
  );
}

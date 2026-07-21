import Link from "next/link";
import {
  getAllCompanies,
  getAllPatterns,
  getAllQuestionsAggregated,
  getAllTopics,
} from "@/lib/company-data";
import { siteConfig } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/section";
import { CompanyCard } from "@/components/company-card";
import { StatList } from "@/components/stat-list";
import { QuestionRankTable, type QuestionRow } from "@/components/question-rank-table";

export default function HomePage() {
  const companies = getAllCompanies();
  const popularTopics = getAllTopics().slice(0, 8);
  const popularPatterns = getAllPatterns().slice(0, 8);
  const mostAsked = getAllQuestionsAggregated().slice(0, 10);

  const questionRows: QuestionRow[] = mostAsked.map((q) => ({
    slug: q.slug,
    title: q.title,
    difficulty: q.difficulty,
    topic: q.topic,
    pattern: q.pattern,
    levels: q.levels,
    confidence: q.maxConfidence,
    leetcodeSlug: q.leetcodeSlug,
  }));

  const latest = companies
    .slice()
    .sort((a, b) => b.last_updated.localeCompare(a.last_updated))
    .slice(0, 6);

  return (
    <div className="space-y-16">
      <section className="max-w-3xl space-y-6">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Interview Intelligence</h1>
        <p className="text-lg text-muted-foreground">
          The highest-confidence interview questions, based on recent interview data through 2026.
          Pick a company and see exactly what to study.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="#companies">Choose company</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/search">Search everything</Link>
          </Button>
        </div>
      </section>

      <section id="companies" className="scroll-mt-24">
        <Section
          title="Choose a company"
          description="What each company actually asks, ranked by confidence."
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {companies.map((company) => (
              <CompanyCard key={company.slug} company={company} />
            ))}
          </div>
        </Section>
      </section>

      <div className="grid gap-8 md:grid-cols-2">
        <Section
          title="Popular topics"
          action={
            <Link href="/dsa/topics" className="text-sm text-muted-foreground hover:text-foreground">
              All →
            </Link>
          }
        >
          <StatList
            rows={popularTopics.map((t) => ({
              title: t.name,
              href: `/dsa/topics/${t.slug}`,
              count: t.questions.length,
              confidence: t.maxConfidence,
            }))}
          />
        </Section>
        <Section
          title="Popular patterns"
          action={
            <Link
              href="/dsa/patterns"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              All →
            </Link>
          }
        >
          <StatList
            rows={popularPatterns.map((p) => ({
              title: p.name,
              href: `/dsa/patterns/${p.slug}`,
              count: p.questions.length,
              confidence: p.maxConfidence,
            }))}
          />
        </Section>
      </div>

      <Section
        title="Most asked questions"
        description="Highest-confidence questions across every company."
        action={
          <Link
            href="/dsa/questions"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            All →
          </Link>
        }
      >
        <QuestionRankTable rows={questionRows} />
      </Section>

      <Section title="Latest updates" description={`${siteConfig.name} refresh cadence.`}>
        <ul className="divide-y rounded-lg border text-sm">
          {latest.map((company) => (
            <li key={company.slug} className="flex items-center justify-between px-4 py-2.5">
              <Link
                href={`/companies/${company.slug}`}
                className="font-medium hover:underline underline-offset-4"
              >
                {company.company}
              </Link>
              <Badge variant="outline">Updated {company.last_updated}</Badge>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

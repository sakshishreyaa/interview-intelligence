import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { getAllQuestionsAggregated, getQuestionBySlug } from "@/lib/company-data";
import { leetcodeUrl, patternSlug, topicSlug } from "@/lib/slugs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Section } from "@/components/section";
import { CompanyChips } from "@/components/company-chips";

export function generateStaticParams() {
  return getAllQuestionsAggregated().map((question) => ({ slug: question.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const question = getQuestionBySlug(slug);
  if (!question) return {};
  const companies = question.companies.map((c) => c.company).join(", ");
  return {
    title: question.title,
    description: `${question.title} — ${question.topic} / ${question.pattern} (${question.difficulty}). Asked at ${companies}.`,
    alternates: { canonical: `/dsa/questions/${slug}` },
  };
}

export default async function QuestionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const question = getQuestionBySlug(slug);
  if (!question) notFound();

  const lc = leetcodeUrl(question.leetcodeSlug);
  const related = question.relatedQuestions.filter((r) => getQuestionBySlug(r.slug));

  return (
    <article className="mx-auto max-w-3xl space-y-10">
      <div>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "DSA", href: "/dsa" },
            { label: "Questions", href: "/dsa/questions" },
            { label: question.title },
          ]}
        />
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h1 className="text-3xl font-bold tracking-tight">{question.title}</h1>
          {lc && (
            <Button asChild size="sm" variant="outline">
              <a href={lc} target="_blank" rel="noopener noreferrer">
                LeetCode <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Button>
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Badge variant="outline">{question.difficulty}</Badge>
          <Link href={`/dsa/topics/${topicSlug(question.topic)}`}>
            <Badge variant="secondary">{question.topic}</Badge>
          </Link>
          <Link href={`/dsa/patterns/${patternSlug(question.pattern)}`}>
            <Badge variant="secondary">{question.pattern}</Badge>
          </Link>
        </div>
        {question.levels.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {question.levels.map((level) => (
              <Badge key={level} variant="outline" className="font-mono text-[11px]">
                {level}
              </Badge>
            ))}
          </div>
        )}
        {question.evidenceType && (
          <p className="mt-3 text-xs text-muted-foreground">
            Evidence:{" "}
            <span className="font-medium">
              {question.evidenceType.replace(/_/g, " ")}
            </span>
            . Representative preparation question aligned to company patterns — not a
            confirmed verbatim interview question.
          </p>
        )}
      </div>

      <Section title="Asked at" description="Per-company interview confidence.">
        <CompanyChips companies={question.companies} />
      </Section>

      {question.whyAsked && (
        <Section title="Why it's asked">
          <p className="text-sm text-muted-foreground">{question.whyAsked}</p>
        </Section>
      )}

      {question.recognitionSignals.length > 0 && (
        <Section title="Recognition signals">
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            {question.recognitionSignals.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </Section>
      )}

      {question.commonMistakes.length > 0 && (
        <Section title="Common mistakes">
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            {question.commonMistakes.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </Section>
      )}

      {related.length > 0 && (
        <Section title="Related questions">
          <ul className="flex flex-wrap gap-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/dsa/questions/${r.slug}`}>
                  <Badge variant="secondary" className="hover:bg-secondary/70">
                    {r.title}
                  </Badge>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </article>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllTopics, getTopicBySlug } from "@/lib/company-data";
import { questionSlug } from "@/lib/slugs";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Section } from "@/components/section";
import { Badge } from "@/components/ui/badge";
import { CompanyChips, DifficultyProgression } from "@/components/company-chips";
import { QuestionRankTable, type QuestionRow } from "@/components/question-rank-table";

export function generateStaticParams() {
  return getAllTopics().map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);
  if (!topic) return {};
  const companies = topic.companies.map((c) => c.company).join(", ");
  return {
    title: `${topic.name} — Interview Topic`,
    description: `${topic.name} interview intelligence: patterns, ranked questions and companies (${companies}) that ask it.`,
    alternates: { canonical: `/dsa/topics/${slug}` },
  };
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);
  if (!topic) notFound();

  const counts = { Easy: 0, Medium: 0, Hard: 0 };
  for (const q of topic.questions) counts[q.difficulty] += 1;

  const rows: QuestionRow[] = topic.questions.map((q) => ({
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
            { label: "Topics", href: "/dsa/topics" },
            { label: topic.name },
          ]}
        />
        <h1 className="text-3xl font-bold tracking-tight">{topic.name}</h1>
      </div>

      <Section title="Companies asking it" description="Per-company interview confidence.">
        <CompanyChips companies={topic.companies} />
      </Section>

      {topic.patterns.length > 0 && (
        <Section title="Patterns in this topic">
          <div className="flex flex-wrap gap-2">
            {topic.patterns.map((p) => (
              <Badge key={p} variant="secondary">
                {p}
              </Badge>
            ))}
          </div>
        </Section>
      )}

      <Section title="Difficulty progression" description={`${topic.questions.length} mapped questions.`}>
        <DifficultyProgression counts={counts} />
      </Section>

      <Section title="Questions">
        <QuestionRankTable rows={rows} />
      </Section>
    </article>
  );
}

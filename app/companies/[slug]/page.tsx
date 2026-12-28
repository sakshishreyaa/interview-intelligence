import type { Metadata } from "next";
import Link from "next/link";
import practiceCatalog from "@/data/practice/catalog.json";
import { notFound } from "next/navigation";
import {
  getAllCompanies,
  getAllTopics,
  getCompanyBySlug,
  getCompanyLevels,
  getCompanyPatterns,
  getCompanyTopics,
} from "@/lib/company-data";
import { filterQuestions, parseQuestionFilters } from "@/lib/filters";
import { questionSlug, topicSlug } from "@/lib/slugs";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Section } from "@/components/section";
import { RankedList, type RankedItem } from "@/components/ranked-list";
import { LevelFilter, QuestionFilters } from "@/components/company-filters";
import {
  BehavioralList,
  PatternTable,
  SystemDesignList,
  TopicTable,
} from "@/components/intel-tables";
import { QuestionRankTable, type QuestionRow } from "@/components/question-rank-table";
import { DownloadButtons } from "@/components/download-buttons";

type SearchParamsInput = Promise<Record<string, string | string[] | undefined>>;

export function generateStaticParams() {
  return getAllCompanies().map((company) => ({ slug: company.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) return {};
  const topics = getCompanyTopics(slug)
    .slice(0, 5)
    .map((t) => t.name);
  const levels = getCompanyLevels(slug);
  return {
    title: `${company.company} Interview Intelligence`,
    description: `Exactly what to study for a ${company.company} interview: ${topics.join(", ")}. Levels ${levels.join(", ")}. Updated ${company.last_updated}.`,
    alternates: { canonical: `/companies/${slug}` },
  };
}

function resolvePrepHref(label: string): string | undefined {
  const slug = topicSlug(label);
  if (getAllTopics().some((t) => t.slug === slug)) return `/dsa/topics/${slug}`;
  if (/system design/i.test(label)) return "/system-design";
  if (/behavioral/i.test(label)) return "/behavioral";
  return undefined;
}

function toParams(input: Record<string, string | string[] | undefined>): URLSearchParams {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(input)) {
    if (typeof value === "string") params.set(key, value);
    else if (Array.isArray(value) && value[0]) params.set(key, value[0]);
  }
  return params;
}

export default async function CompanyPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: SearchParamsInput;
}) {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) notFound();

  const filters = parseQuestionFilters(toParams(await searchParams));
  const level = filters.level;

  const levels = getCompanyLevels(slug);
  const topics = getCompanyTopics(slug, level);
  const patterns = getCompanyPatterns(slug, level);
  const systemDesign = company.system_design
    .filter((s) => !level || s.levels.includes(level))
    .slice()
    .sort((a, b) => b.confidence - a.confidence);
  const behavioral = company.behavioral.slice().sort((a, b) => b.confidence - a.confidence);
  const levelGuidance = (company.level_guidance ?? []).filter(
    (g) => !level || g.level === level,
  );
  const sources = company.sources ?? [];

  const countForTopic = (name: string) =>
    company.questions.filter((q) => q.topic === name).length;
  const countForPattern = (name: string) =>
    company.questions.filter((q) => q.pattern === name).length;

  const filteredQuestions = filterQuestions(company.questions, filters);
  const questionRows: QuestionRow[] = filteredQuestions.map((q) => ({
    slug: questionSlug(q.title),
    title: q.title,
    difficulty: q.difficulty,
    topic: q.topic,
    pattern: q.pattern,
    levels: q.levels,
    confidence: q.confidence,
    leetcodeSlug: q.leetcode_slug,
  }));

  const topicOptions = Array.from(new Set(company.questions.map((q) => q.topic))).sort();
  const patternOptions = Array.from(new Set(company.questions.map((q) => q.pattern))).sort();

  const prepItems: RankedItem[] = company.preparation_order.map((label) => ({
    label,
    href: resolvePrepHref(label),
  }));

  return (
    <div className="mx-auto max-w-4xl space-y-12">
      <div>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Companies", href: "/companies" },
            { label: company.company },
          ]}
        />
        <h1 className="text-3xl font-bold tracking-tight">{company.company}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Updated {company.last_updated} · Research window: {company.research_window}
        </p>
        <p className="mt-4 max-w-3xl text-muted-foreground">{company.summary.overall_focus}</p>
      </div>

      <LevelFilter levels={levels} />

      {prepItems.length > 0 && (
        <Section
          title="Preparation order"
          description="Study in this sequence for maximum coverage."
        >
          <RankedList items={prepItems} />
        </Section>
      )}

      <Section title="Most important topics" description="Ranked by interview confidence.">
        <TopicTable topics={topics} countFor={countForTopic} />
      </Section>

      <Section title="Most important patterns" description="Ranked by interview confidence.">
        <PatternTable patterns={patterns} countFor={countForPattern} />
      </Section>

      <Section
        title="Ranked questions"
        description={`${filteredQuestions.length} of ${company.questions.length} questions.`}
      >
        <QuestionFilters topics={topicOptions} patterns={patternOptions} />
        <div className="mt-4">
          <QuestionRankTable rows={questionRows} />
        </div>
      </Section>

      {systemDesign.length > 0 && (
        <Section title="System design" description="Most-asked designs, ranked by confidence.">
          <SystemDesignList items={systemDesign} />
        </Section>
      )}

      {behavioral.length > 0 && (
        <Section title="Behavioral" description="Themes this company screens for.">
          <BehavioralList items={behavioral} />
        </Section>
      )}

      {levelGuidance.length > 0 && (
        <Section
          title="Level guidance"
          description="What each round expects by level."
        >
          <div className="space-y-4">
            {levelGuidance.map((g) => (
              <div key={g.level} className="rounded-lg border p-4">
                <h3 className="text-sm font-semibold">{g.level}</h3>
                <dl className="mt-2 space-y-2 text-sm">
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Coding
                    </dt>
                    <dd className="mt-0.5 text-muted-foreground">{g.coding_expectation}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      System design
                    </dt>
                    <dd className="mt-0.5 text-muted-foreground">
                      {g.system_design_expectation}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Behavioral
                    </dt>
                    <dd className="mt-0.5 text-muted-foreground">{g.behavioral_expectation}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </Section>
      )}

      <Section title="Export" description="Download the current question view for offline study.">
        <DownloadButtons company={company} questions={filteredQuestions} />
      </Section>

      <Section title="Summary">
        <dl className="grid gap-3 rounded-lg border p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Overall focus
            </dt>
            <dd className="mt-1">{company.summary.overall_focus}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Recommended question count
            </dt>
            <dd className="mt-1 font-mono tabular-nums">
              {company.summary.recommended_question_count}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Most common topics
            </dt>
            <dd className="mt-1">{company.summary.most_common_topics.join(", ")}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Most common patterns
            </dt>
            <dd className="mt-1">{company.summary.most_common_patterns.join(", ")}</dd>
          </div>
        </dl>
      </Section>

      {practiceCatalog.packs.some((p) => p.slug === slug) && (
        <p className="rounded-lg border p-4 text-sm"><Link href={"/practice?company=" + slug} className="font-medium underline underline-offset-4">Open original role-based practice for {company.company} →</Link> Separate exercises with follow-ups, review criteria and private progress.</p>
      )}
      <p className="text-sm text-muted-foreground">
        Browse all{" "}
        <Link href="/dsa/questions" className="underline underline-offset-4">
          questions
        </Link>{" "}
        across companies.
      </p>

      {sources.length > 0 && (
        <Section title="Sources" description="Public references associated with this legacy guide; confidence scores are editorial, not measured probabilities.">
          <ul className="space-y-2 text-sm">
            {sources.map((s, i) => (
              <li key={`${s.name}-${i}`} className="flex flex-col">
                {s.url ? (
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4"
                  >
                    {s.name}
                    {s.platform ? ` · ${s.platform}` : ""}
                  </a>
                ) : (
                  <span>
                    {s.name}
                    {s.platform ? ` · ${s.platform}` : ""}
                  </span>
                )}
                {s.date_accessed && (
                  <span className="text-xs text-muted-foreground">
                    Accessed {s.date_accessed}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Section>
      )}
    </div>
  );
}

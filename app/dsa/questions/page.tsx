import type { Metadata } from "next";
import { buildAllSearchDocs } from "@/lib/search";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Explorer } from "@/components/explorer";

export const metadata: Metadata = {
  title: "DSA Questions",
  description: "Representative, high-signal coding interview questions with study guidance.",
  alternates: { canonical: "/dsa/questions" },
};

export default function QuestionsPage() {
  const docs = buildAllSearchDocs().filter((d) => d.kind === "question");
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "DSA", href: "/dsa" },
          { label: "Questions" },
        ]}
      />
      <PageHeader
        title="DSA Questions"
        description="Filter by difficulty, topic, pattern, company or level to plan your practice."
      />
      <Explorer
        docs={docs}
        facets={["difficulty", "topic", "pattern", "company", "level"]}
        placeholder="Search questions…"
        showKind={false}
        emptyMessage="No questions found."
      />
    </div>
  );
}

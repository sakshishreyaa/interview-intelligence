import type { Metadata } from "next";
import { buildAllSearchDocs } from "@/lib/search";
import { PageHeader } from "@/components/page-header";
import { Explorer } from "@/components/explorer";

export const metadata: Metadata = {
  title: "Search",
  description:
    "Search every company, topic, pattern, question, system design and behavioral theme.",
  alternates: { canonical: "/search" },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const docs = buildAllSearchDocs();

  return (
    <div>
      <PageHeader
        title="Search"
        description="Find companies, topics, patterns, questions and more in seconds."
      />
      <Explorer
        docs={docs}
        facets={["kind", "difficulty", "company", "level"]}
        placeholder="Search everything…"
        initialQuery={q ?? ""}
      />
    </div>
  );
}

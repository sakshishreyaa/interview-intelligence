import type { Metadata } from "next";
import Link from "next/link";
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
      <p className="mb-4 text-sm text-muted-foreground">Looking for original role-based questions? <Link href={"/practice" + (q ? "?q=" + encodeURIComponent(q) : "")} className="font-medium underline underline-offset-4">Search the practice bank</Link>.</p>
      <Explorer
        docs={docs}
        facets={["kind", "difficulty", "company", "level"]}
        placeholder="Search curated guides…"
        initialQuery={q ?? ""}
      />
    </div>
  );
}

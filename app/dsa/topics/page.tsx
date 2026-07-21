import type { Metadata } from "next";
import { buildAllSearchDocs } from "@/lib/search";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Explorer } from "@/components/explorer";

export const metadata: Metadata = {
  title: "DSA Topics",
  description: "Core data structure and algorithm topics to prioritise for interviews.",
  alternates: { canonical: "/dsa/topics" },
};

export default function TopicsPage() {
  const docs = buildAllSearchDocs().filter((d) => d.kind === "topic");
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "DSA", href: "/dsa" },
          { label: "Topics" },
        ]}
      />
      <PageHeader title="DSA Topics" description="Foundational areas, ranked by interview confidence." />
      <Explorer
        docs={docs}
        facets={["company"]}
        placeholder="Search topics…"
        showKind={false}
        emptyMessage="No topics found."
      />
    </div>
  );
}

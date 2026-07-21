import type { Metadata } from "next";
import { buildAllSearchDocs } from "@/lib/search";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Explorer } from "@/components/explorer";

export const metadata: Metadata = {
  title: "DSA Patterns",
  description: "Reusable problem-solving patterns that unlock most interview questions.",
  alternates: { canonical: "/dsa/patterns" },
};

export default function PatternsPage() {
  const docs = buildAllSearchDocs().filter((d) => d.kind === "pattern");
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "DSA", href: "/dsa" },
          { label: "Patterns" },
        ]}
      />
      <PageHeader title="DSA Patterns" description="Recognise the pattern, and the solution follows." />
      <Explorer
        docs={docs}
        facets={["topic", "company"]}
        placeholder="Search patterns…"
        showKind={false}
        emptyMessage="No patterns found."
      />
    </div>
  );
}

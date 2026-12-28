import type { Metadata } from "next";
import Link from "next/link";
import catalogJson from "@/data/practice/catalog.json";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeader } from "@/components/page-header";
import { PracticeExplorer } from "@/components/practice-explorer";
import { validatePracticeCatalog, type PracticeCatalog } from "@/lib/practice";

const catalog = catalogJson as PracticeCatalog;
validatePracticeCatalog(catalog);

export const metadata: Metadata = {
  title: "Role-based practice",
  description: "Original interview-style exercises for backend, applied AI, data platforms and infrastructure roles. Search, filter and keep private practice notes.",
  alternates: { canonical: "/practice" },
};

export default function PracticePage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Practice" }]} />
      <PageHeader title="Role-based practice" description="A focused question bank for engineering interviews. Start with a role, a company or a topic, then review one question at a time." />
      <div className="rounded-lg border bg-muted/40 p-4 text-sm leading-relaxed">
        <strong>Original practice, not reported interview questions.</strong> These exercises are authored for the listed role themes; they do not claim to have been asked by an employer, predict hiring outcomes or represent official interview loops. Browse the separate <Link href="/companies" className="font-medium underline underline-offset-4">legacy company guides</Link> for existing curated content. Catalog updated {catalog.updated}.
      </div>
      <PracticeExplorer catalog={catalog} />
    </div>
  );
}

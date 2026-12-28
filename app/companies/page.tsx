import type { Metadata } from "next";
import { getAllCompanies } from "@/lib/company-data";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CompanyCard } from "@/components/company-card";
import { PracticePackGrid } from "@/components/practice-pack-grid";
import { Section } from "@/components/section";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Companies",
  description: "Company-specific interview intelligence: ranked topics, patterns and questions.",
  alternates: { canonical: "/companies" },
};

export default function CompaniesPage() {
  const companies = getAllCompanies();
  return (
    <div>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Companies" }]} />
      <PageHeader
        title="Companies"
        description="Choose a role-based practice pack or browse curated legacy study guides."
      />
      <div className="mb-10">
        <Section title="Role-based practice packs" description="Original exercises tailored to engineering role themes, not employer-reported interview questions." action={<Link href="/practice" className="text-sm underline underline-offset-4">All practice →</Link>}>
          <PracticePackGrid />
        </Section>
      </div>
      <h2 className="mb-3 text-lg font-semibold">Legacy company guides</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {companies.map((company) => (
          <CompanyCard key={company.slug} company={company} />
        ))}
      </div>
    </div>
  );
}

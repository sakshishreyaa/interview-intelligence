import type { Metadata } from "next";
import { getAllCompanies } from "@/lib/company-data";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CompanyCard } from "@/components/company-card";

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
        description="Pick a company to see exactly what to study, ranked by interview confidence."
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {companies.map((company) => (
          <CompanyCard key={company.slug} company={company} />
        ))}
      </div>
    </div>
  );
}

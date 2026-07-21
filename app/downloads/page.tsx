import type { Metadata } from "next";
import { getAllCompanies } from "@/lib/company-data";
import { PageHeader } from "@/components/page-header";
import { DownloadButtons } from "@/components/download-buttons";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Downloads",
  description: "Export each company's ranked interview questions as CSV or a full DOCX report.",
  alternates: { canonical: "/downloads" },
};

export default function DownloadsPage() {
  const companies = getAllCompanies();

  return (
    <div className="space-y-8">
      <PageHeader
        title="Downloads"
        description="Take the intelligence with you. CSV lists ranked questions; DOCX is a full company report with topics, patterns, system design and behavioral themes."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {companies.map((company) => (
          <Card key={company.slug} className="space-y-3 p-4">
            <div className="flex items-center justify-between">
              <span className="font-semibold">{company.company}</span>
              <span className="font-mono text-xs tabular-nums text-muted-foreground">
                {company.questions.length}q
              </span>
            </div>
            <DownloadButtons company={company} questions={company.questions} />
          </Card>
        ))}
      </div>
    </div>
  );
}

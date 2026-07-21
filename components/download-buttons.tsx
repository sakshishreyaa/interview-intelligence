"use client";

import * as React from "react";
import { Download, FileSpreadsheet, FileText } from "lucide-react";
import type { Company, QuestionIntelligence } from "@/types";
import { exportCompanyCsv, exportCompanyDocx } from "@/lib/exports";
import { Button } from "@/components/ui/button";

/** CSV and DOCX download controls for a company's (filtered) questions. */
export function DownloadButtons({
  company,
  questions,
}: {
  company: Company;
  questions: QuestionIntelligence[];
}) {
  const [busy, setBusy] = React.useState(false);

  const handleDocx = async () => {
    setBusy(true);
    try {
      await exportCompanyDocx(company, questions);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button onClick={() => exportCompanyCsv(company, questions)}>
        <FileSpreadsheet /> Download CSV
      </Button>
      <Button variant="outline" onClick={handleDocx} disabled={busy}>
        <FileText /> {busy ? "Preparing…" : "Download DOCX"}
      </Button>
      <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
        <Download className="h-4 w-4" /> {questions.length} questions
      </span>
    </div>
  );
}

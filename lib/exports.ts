import {
  Document,
  HeadingLevel,
  LevelFormat,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from "docx";
import type { Company, QuestionIntelligence } from "@/types";
import { leetcodeUrl } from "@/lib/slugs";

const CSV_COLUMNS = [
  "Rank",
  "Question",
  "Difficulty",
  "Topic",
  "Pattern",
  "Levels",
  "Confidence",
  "LeetCode URL",
  "Why Asked",
] as const;

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function escapeCsv(value: string): string {
  return /[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

function questionRow(q: QuestionIntelligence, rank: number): string[] {
  return [
    String(rank),
    q.title,
    q.difficulty,
    q.topic,
    q.pattern,
    q.levels.join("; "),
    String(q.confidence),
    leetcodeUrl(q.leetcode_slug) ?? "",
    q.why_asked,
  ];
}

/** Export a company's (optionally filtered) questions as CSV. */
export function exportCompanyCsv(
  company: Company,
  questions: QuestionIntelligence[],
): void {
  const lines = [CSV_COLUMNS.join(",")];
  questions.forEach((q, i) => {
    lines.push(questionRow(q, i + 1).map(escapeCsv).join(","));
  });
  triggerDownload(
    new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" }),
    `${company.slug}-interview-questions.csv`,
  );
}

function heading(text: string): Paragraph {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_2, spacing: { before: 240 } });
}

function bullet(text: string): Paragraph {
  return new Paragraph({ text, bullet: { level: 0 } });
}

function numbered(items: string[]): Paragraph[] {
  return items.map((text) => new Paragraph({ text, numbering: { reference: "prep", level: 0 } }));
}

function labeled(label: string, value: string): Paragraph {
  return new Paragraph({
    children: [new TextRun({ text: `${label}: `, bold: true }), new TextRun(value)],
  });
}

function questionsTable(questions: QuestionIntelligence[]): Table {
  const columns = ["#", "Question", "Diff", "Topic", "Pattern", "Levels", "Conf"];
  const header = new TableRow({
    tableHeader: true,
    children: columns.map(
      (label) =>
        new TableCell({
          children: [new Paragraph({ children: [new TextRun({ text: label, bold: true })] })],
        }),
    ),
  });
  const body = questions.map(
    (q, i) =>
      new TableRow({
        children: [
          String(i + 1),
          q.title,
          q.difficulty,
          q.topic,
          q.pattern,
          q.levels.join(" "),
          `${q.confidence}%`,
        ].map((value) => new TableCell({ children: [new Paragraph(value)] })),
      }),
  );
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [header, ...body],
  });
}

/** Export a full company intelligence report as DOCX. */
export async function exportCompanyDocx(
  company: Company,
  questions: QuestionIntelligence[],
): Promise<void> {
  const topics = company.topics.slice().sort((a, b) => b.confidence - a.confidence);
  const patterns = company.patterns.slice().sort((a, b) => b.confidence - a.confidence);
  const systemDesign = company.system_design.slice().sort((a, b) => b.confidence - a.confidence);
  const behavioral = company.behavioral.slice().sort((a, b) => b.confidence - a.confidence);

  const children: (Paragraph | Table)[] = [
    new Paragraph({
      text: `${company.company} Interview Intelligence`,
      heading: HeadingLevel.HEADING_1,
    }),

    heading("Summary"),
    new Paragraph(company.summary.overall_focus),
    labeled("Most common topics", company.summary.most_common_topics.join(", ")),
    labeled("Most common patterns", company.summary.most_common_patterns.join(", ")),
    labeled("Recommended question count", String(company.summary.recommended_question_count)),

    heading("Last updated & research window"),
    labeled("Last updated", company.last_updated),
    labeled("Research window", company.research_window),

    heading("Preparation order"),
    ...numbered(company.preparation_order),

    heading("Ranked topics"),
    ...topics.map((t) => bullet(`${t.name} — ${t.confidence}% (${t.estimated_frequency})`)),

    heading("Ranked patterns"),
    ...patterns.map((p) => bullet(`${p.name} — ${p.confidence}%`)),

    heading("Ranked questions"),
    questionsTable(questions),

    heading("System design"),
    ...systemDesign.map((s) => bullet(`${s.title} — ${s.confidence}% (${s.levels.join(", ")})`)),

    heading("Behavioral themes"),
    ...behavioral.map((b) => bullet(`${b.theme} — ${b.confidence}%`)),
  ];

  const doc = new Document({
    numbering: {
      config: [
        {
          reference: "prep",
          levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1." }],
        },
      ],
    },
    sections: [{ children }],
  });

  triggerDownload(await Packer.toBlob(doc), `${company.slug}-interview-report.docx`);
}

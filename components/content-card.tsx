import Link from "next/link";
import type { SearchDoc } from "@/types";
import { kindLabel } from "@/lib/hrefs";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/** Uniform card for any content item, driven by a SearchDoc. */
export function ContentCard({ doc, showKind = true }: { doc: SearchDoc; showKind?: boolean }) {
  return (
    <Card className="h-full transition-colors hover:border-foreground/30">
      <Link href={doc.href} className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg">
        <CardHeader className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            {showKind && (
              <Badge variant="secondary" className="text-[10px] uppercase tracking-wide">
                {kindLabel(doc.kind)}
              </Badge>
            )}
            {doc.difficulty && <Badge variant="outline">{doc.difficulty}</Badge>}
            {doc.confidence != null && doc.confidence > 0 && (
              <Badge variant="outline">{doc.confidence}% confidence</Badge>
            )}
          </div>
          <CardTitle className="text-base">{doc.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {doc.summary && (
            <p className="line-clamp-2 text-sm text-muted-foreground">{doc.summary}</p>
          )}
          <div className="flex flex-wrap gap-1.5">
            {doc.topic && <Badge variant="secondary">{doc.topic}</Badge>}
            {doc.pattern && <Badge variant="secondary">{doc.pattern}</Badge>}
            {doc.companies.slice(0, 3).map((company) => (
              <Badge key={company} variant="outline">
                {company}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}

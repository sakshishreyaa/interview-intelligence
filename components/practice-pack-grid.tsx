import Link from "next/link";
import catalog from "@/data/practice/catalog.json";

export function PracticePackGrid() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {catalog.packs.map((pack) => (
        <Link key={pack.slug} href={"/practice?company=" + pack.slug} className="rounded-lg border bg-card p-4 transition hover:border-foreground/50 hover:bg-muted/30 focus-visible:outline focus-visible:outline-2">
          <div className="flex items-center justify-between gap-2"><span className="font-semibold">{pack.company}</span><span className="text-xs text-muted-foreground">{pack.count} prompts →</span></div>
          <p className="mt-2 text-sm text-muted-foreground">{pack.focus}</p>
          <p className="mt-3 text-xs text-muted-foreground">Original practice</p>
        </Link>
      ))}
    </div>
  );
}

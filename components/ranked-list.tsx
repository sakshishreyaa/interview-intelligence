import Link from "next/link";

export interface RankedItem {
  label: string;
  href?: string;
}

/** A numbered, scannable ordered list (e.g. a preparation roadmap). */
export function RankedList({ items }: { items: RankedItem[] }) {
  if (items.length === 0) return null;
  return (
    <ol className="space-y-1.5">
      {items.map((item, index) => (
        <li key={item.label} className="flex items-center gap-3">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border font-mono text-xs tabular-nums text-muted-foreground">
            {index + 1}
          </span>
          {item.href ? (
            <Link href={item.href} className="text-sm font-medium hover:underline underline-offset-4">
              {item.label}
            </Link>
          ) : (
            <span className="text-sm font-medium">{item.label}</span>
          )}
        </li>
      ))}
    </ol>
  );
}

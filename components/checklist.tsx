import { Check } from "lucide-react";

/** A simple preparation checklist. Items are the areas to cover. */
export function Checklist({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-sm"
        >
          <Check className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

/** Five-star confidence rating (1–5). */
export function Stars({ value, className }: { value: number; className?: string }) {
  const rounded = Math.max(0, Math.min(5, Math.round(value)));
  return (
    <span
      className={cn("inline-flex items-center gap-0.5", className)}
      role="img"
      aria-label={`Confidence ${rounded} out of 5`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "h-4 w-4",
            i < rounded ? "fill-foreground text-foreground" : "text-muted-foreground/30",
          )}
          aria-hidden
        />
      ))}
    </span>
  );
}

/** A compact monospace confidence percentage pill. */
export function ConfidencePill({ value, className }: { value: number; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex min-w-[3rem] items-center justify-center rounded-md border px-1.5 py-0.5 font-mono text-xs tabular-nums",
        value >= 90
          ? "border-foreground/30 font-semibold text-foreground"
          : "text-muted-foreground",
        className,
      )}
    >
      {value}%
    </span>
  );
}

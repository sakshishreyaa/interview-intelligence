"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const DIFFICULTIES = ["Easy", "Medium", "Hard"];

const selectClass =
  "h-9 rounded-md border border-input bg-background px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Level selector. Navigates via the URL query string (no global state). */
export function LevelFilter({ levels }: { levels: string[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const current = searchParams.get("level") ?? "";

  const select = (level: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (level) params.set("level", level);
    else params.delete("level");
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Level
      </span>
      <Button
        size="sm"
        variant={!current ? "default" : "outline"}
        aria-pressed={!current}
        onClick={() => select("")}
      >
        All
      </Button>
      {levels.map((l) => (
        <Button
          key={l}
          size="sm"
          variant={current === l ? "default" : "outline"}
          aria-pressed={current === l}
          className="font-mono"
          onClick={() => select(l)}
        >
          {l}
        </Button>
      ))}
    </div>
  );
}

/** Question filter controls (search, topic, pattern, difficulty, min confidence). */
export function QuestionFilters({
  topics,
  patterns,
}: {
  topics: string[];
  patterns: string[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const setParam = (key: string, value: string | undefined) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const clearAll = () => {
    const params = new URLSearchParams(searchParams.toString());
    ["q", "topic", "pattern", "difficulty", "minConfidence"].forEach((k) => params.delete(k));
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const q = searchParams.get("q") ?? "";
  const topic = searchParams.get("topic") ?? "";
  const pattern = searchParams.get("pattern") ?? "";
  const difficulty = searchParams.get("difficulty") ?? "";
  const minConfidence = searchParams.get("minConfidence") ?? "";
  const hasFilters = !!(q || topic || pattern || difficulty || minConfidence);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Input
        defaultValue={q}
        onChange={(e) => setParam("q", e.target.value || undefined)}
        placeholder="Search questions…"
        aria-label="Search questions"
        className="h-9 w-full max-w-xs"
      />
      <select
        className={selectClass}
        aria-label="Filter by topic"
        value={topic}
        onChange={(e) => setParam("topic", e.target.value || undefined)}
      >
        <option value="">All topics</option>
        {topics.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
      <select
        className={selectClass}
        aria-label="Filter by pattern"
        value={pattern}
        onChange={(e) => setParam("pattern", e.target.value || undefined)}
      >
        <option value="">All patterns</option>
        {patterns.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>
      <select
        className={selectClass}
        aria-label="Filter by difficulty"
        value={difficulty}
        onChange={(e) => setParam("difficulty", e.target.value || undefined)}
      >
        <option value="">All difficulty</option>
        {DIFFICULTIES.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>
      <select
        className={selectClass}
        aria-label="Minimum confidence"
        value={minConfidence}
        onChange={(e) => setParam("minConfidence", e.target.value || undefined)}
      >
        <option value="">Any confidence</option>
        <option value="70">70%+</option>
        <option value="80">80%+</option>
        <option value="90">90%+</option>
      </select>
      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={clearAll}>
          <X className="h-4 w-4" /> Clear
        </Button>
      )}
    </div>
  );
}

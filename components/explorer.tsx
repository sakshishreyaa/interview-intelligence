"use client";

import * as React from "react";
import Fuse from "fuse.js";
import { Search, X } from "lucide-react";
import type { SearchDoc } from "@/types";
import { kindLabel } from "@/lib/hrefs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ContentGrid } from "@/components/content-grid";

/** Fuse.js options for the client search index. */
const fuseOptions = {
  includeScore: true,
  threshold: 0.35,
  ignoreLocation: true,
  keys: [
    { name: "title", weight: 3 },
    { name: "topic", weight: 2 },
    { name: "pattern", weight: 2 },
    { name: "companies", weight: 2 },
    { name: "difficulty", weight: 1 },
    { name: "summary", weight: 1 },
    { name: "levels", weight: 1 },
  ],
};

type FacetKey = "kind" | "difficulty" | "topic" | "pattern" | "company" | "level";

function valuesFor(doc: SearchDoc, facet: FacetKey): string[] {
  switch (facet) {
    case "company":
      return doc.companies;
    case "level":
      return doc.levels;
    case "kind":
      return [kindLabel(doc.kind)];
    case "difficulty":
      return doc.difficulty ? [doc.difficulty] : [];
    case "topic":
      return doc.topic ? [doc.topic] : [];
    case "pattern":
      return doc.pattern ? [doc.pattern] : [];
  }
}

const FACET_LABELS: Record<FacetKey, string> = {
  kind: "Type",
  difficulty: "Difficulty",
  topic: "Topic",
  pattern: "Pattern",
  company: "Company",
  level: "Level",
};

export function Explorer({
  docs,
  facets = [],
  placeholder = "Search…",
  initialQuery = "",
  showKind = true,
  emptyMessage,
}: {
  docs: SearchDoc[];
  facets?: FacetKey[];
  placeholder?: string;
  initialQuery?: string;
  showKind?: boolean;
  emptyMessage?: string;
}) {
  const [query, setQuery] = React.useState(initialQuery);
  const [active, setActive] = React.useState<Record<string, Set<string>>>({});

  const fuse = React.useMemo(() => new Fuse(docs, fuseOptions), [docs]);

  const options = React.useMemo(() => {
    const map: Record<string, string[]> = {};
    for (const facet of facets) {
      const set = new Set<string>();
      for (const doc of docs) valuesFor(doc, facet).forEach((value) => set.add(value));
      map[facet] = Array.from(set).sort((a, b) => a.localeCompare(b));
    }
    return map;
  }, [docs, facets]);

  const toggle = (facet: string, value: string) => {
    setActive((prev) => {
      const next = new Set(prev[facet] ?? []);
      if (next.has(value)) {
        next.delete(value);
      } else {
        next.add(value);
      }
      return { ...prev, [facet]: next };
    });
  };

  const activeCount = Object.values(active).reduce((sum, set) => sum + set.size, 0);

  const results = React.useMemo(() => {
    const base = query.trim() ? fuse.search(query.trim()).map((result) => result.item) : docs;
    return base.filter((doc) =>
      facets.every((facet) => {
        const selected = active[facet];
        if (!selected || selected.size === 0) return true;
        const values = valuesFor(doc, facet);
        return values.some((value) => selected.has(value));
      }),
    );
  }, [query, fuse, docs, facets, active]);

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={placeholder}
          aria-label="Search content"
          className="pl-9"
        />
      </div>

      {facets.map((facet) => (
        <div key={facet} className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {FACET_LABELS[facet]}
          </p>
          <div className="flex flex-wrap gap-2">
            {options[facet]?.map((value) => {
              const selected = active[facet]?.has(value) ?? false;
              return (
                <Button
                  key={value}
                  type="button"
                  size="sm"
                  variant={selected ? "default" : "outline"}
                  aria-pressed={selected}
                  onClick={() => toggle(facet, value)}
                >
                  {value}
                </Button>
              );
            })}
          </div>
        </div>
      ))}

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {results.length} result{results.length === 1 ? "" : "s"}
        </p>
        {activeCount > 0 && (
          <Button variant="ghost" size="sm" onClick={() => setActive({})}>
            <X className="h-4 w-4" /> Clear filters
          </Button>
        )}
      </div>

      <ContentGrid docs={results} showKind={showKind} emptyMessage={emptyMessage} />
    </div>
  );
}

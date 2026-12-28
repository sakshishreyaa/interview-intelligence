"use client";

import { useEffect, useMemo, useState } from "react";
import { Bookmark, CheckCircle2, ChevronDown, Play, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  EMPTY_PROGRESS, STORAGE_KEY, filterPractice, nextUnpracticed, readProgress,
  type PracticeCatalog, type PracticeQuestion, type Progress, type ProgressMap,
} from "@/lib/practice";

const selectClass = "min-w-0 rounded-md border bg-background px-3 py-2 text-sm w-full";
const labelClass = "block space-y-1.5 text-sm font-medium";

export function PracticeExplorer({ catalog }: { catalog: PracticeCatalog }) {
  const [query, setQuery] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [status, setStatus] = useState("");
  const [progress, setProgress] = useState<ProgressMap>({});
  const [ready, setReady] = useState(false);
  const [storageWarning, setStorageWarning] = useState(false);
  const [open, setOpen] = useState<string | null>(null);

  const questions = catalog.questions;
  const knownIds = useMemo(() => new Set(questions.map((q) => q.id)), [questions]);
  const roles = useMemo(() => [...new Set(questions.map((q) => q.role))].sort(), [questions]);
  const categories = useMemo(() => [...new Set(questions.map((q) => q.category))].sort(), [questions]);

  useEffect(() => {
    try { setProgress(readProgress(window.localStorage.getItem(STORAGE_KEY), knownIds)); }
    catch { setStorageWarning(true); }
    const params = new URLSearchParams(window.location.search);
    const selected = params.get("company");
    setQuery(params.get("q") ?? "");
    if (selected && catalog.packs.some((p) => p.slug === selected)) setCompany(selected);
    setReady(true);
  }, [knownIds, catalog.packs]);

  useEffect(() => {
    if (!ready) return;
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }
    catch { setStorageWarning(true); }
  }, [progress, ready]);

  const visible = useMemo(
    () => filterPractice(questions, { query, company, role, category, difficulty, status }, progress),
    [questions, query, company, role, category, difficulty, status, progress],
  );
  const completed = questions.filter((q) => progress[q.id]?.practiced).length;
  const saved = questions.filter((q) => progress[q.id]?.saved).length;
  const next = nextUnpracticed(visible, progress);

  function update(id: string, patch: Partial<Progress>) {
    setProgress((previous) => ({ ...previous, [id]: { ...(previous[id] ?? EMPTY_PROGRESS), ...patch } }));
  }
  function clearFilters() {
    setQuery(""); setCompany(""); setRole(""); setCategory(""); setDifficulty(""); setStatus(""); setOpen(null);
  }
  function jump(q: PracticeQuestion) {
    setOpen(q.id);
    window.requestAnimationFrame(() => document.getElementById(q.id)?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  return (
    <div className="space-y-8">
      <section className="grid gap-3 sm:grid-cols-3" aria-label="Your practice progress">
        <div className="rounded-lg border bg-card p-4"><p className="text-xs uppercase tracking-wide text-muted-foreground">Original practice questions</p><p className="mt-2 text-2xl font-semibold tabular-nums">{questions.length}</p><p className="text-sm text-muted-foreground">{catalog.packs.length} company-focused packs</p></div>
        <div className="rounded-lg border bg-card p-4"><p className="text-xs uppercase tracking-wide text-muted-foreground">Practiced on this device</p><p className="mt-2 text-2xl font-semibold tabular-nums">{completed} / {questions.length}</p><progress aria-label="Practice progress" className="mt-2 h-2 w-full overflow-hidden rounded accent-primary" max={questions.length} value={completed} /></div>
        <div className="rounded-lg border bg-card p-4"><p className="text-xs uppercase tracking-wide text-muted-foreground">Saved for later</p><p className="mt-2 text-2xl font-semibold tabular-nums">{saved}</p><Button size="sm" variant="outline" className="mt-2" onClick={() => { clearFilters(); setStatus("saved"); }}>Open saved questions</Button></div>
      </section>

      {storageWarning && <p role="status" className="rounded-md border p-3 text-sm">Browser storage is unavailable. Practice controls work for this session, but may not persist after reload.</p>}

      <section className="space-y-4 rounded-xl border p-4 sm:p-5" aria-label="Question filters">
        <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-lg font-semibold">Build your practice queue</h2><Button variant="ghost" size="sm" onClick={clearFilters}>Clear filters</Button></div>
        <label className={labelClass}>Search prompts, skills and topics
          <div className="relative"><Search aria-hidden className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" /><input className={selectClass + " pl-9"} value={query} placeholder="e.g. concurrency, RAG, Kafka" onChange={(e) => setQuery(e.target.value)} /></div>
        </label>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <label className={labelClass}>Company<select className={selectClass} value={company} onChange={(e) => setCompany(e.target.value)}><option value="">All companies</option>{catalog.packs.map((p) => <option key={p.slug} value={p.slug}>{p.company}</option>)}</select></label>
          <label className={labelClass}>Role focus<select className={selectClass} value={role} onChange={(e) => setRole(e.target.value)}><option value="">All roles</option>{roles.map((r) => <option key={r}>{r}</option>)}</select></label>
          <label className={labelClass}>Category<select className={selectClass} value={category} onChange={(e) => setCategory(e.target.value)}><option value="">All categories</option>{categories.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label className={labelClass}>Difficulty<select className={selectClass} value={difficulty} onChange={(e) => setDifficulty(e.target.value)}><option value="">Any difficulty</option><option>Medium</option><option>Hard</option></select></label>
          <label className={labelClass}>Your status<select className={selectClass} value={status} onChange={(e) => setStatus(e.target.value)}><option value="">Any status</option><option value="unpracticed">Not practiced</option><option value="practiced">Practiced</option><option value="saved">Saved</option></select></label>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-sm text-muted-foreground"><span className="font-medium text-foreground">{visible.length}</span> matching questions</p>
          <Button disabled={!next} onClick={() => next && jump(next)}><Play className="mr-2 h-4 w-4" aria-hidden />Next unpracticed</Button>
        </div>
      </section>

      {company && <p className="text-sm text-muted-foreground">{catalog.packs.find((p) => p.slug === company)?.focus}. These are practice themes, not hiring predictions.</p>}

      {visible.length === 0 ? <div className="rounded-lg border border-dashed p-8 text-center"><h3 className="font-semibold">No matching questions</h3><p className="my-2 text-sm text-muted-foreground">Try fewer filters or add questions to your saved list.</p><Button variant="outline" onClick={clearFilters}>Show all</Button></div> : (
        <div className="space-y-3">
          {visible.map((q) => {
            const state = progress[q.id] ?? EMPTY_PROGRESS;
            const expanded = open === q.id;
            return (
              <article key={q.id} id={q.id} className="scroll-mt-24 rounded-lg border bg-card p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2"><Badge variant="secondary">{q.company}</Badge><Badge variant="outline">{q.category}</Badge><Badge variant="outline">{q.difficulty}</Badge><span className="text-xs text-muted-foreground">{q.provenance} · {q.role}</span></div>
                    <h3 className="text-lg font-semibold">{q.title}</h3>
                  </div>
                  <Button variant={state.saved ? "secondary" : "outline"} size="sm" aria-pressed={state.saved} onClick={() => update(q.id, { saved: !state.saved })}><Bookmark className="mr-2 h-4 w-4" aria-hidden fill={state.saved ? "currentColor" : "none"} />{state.saved ? "Saved" : "Save"}</Button>
                </div>
                <p className="my-3 leading-relaxed">{q.prompt}</p>
                <div className="flex flex-wrap items-center gap-2">
                  <Button variant="outline" size="sm" aria-expanded={expanded} aria-controls={"detail-" + q.id} onClick={() => setOpen(expanded ? null : q.id)}><ChevronDown aria-hidden className={"mr-2 h-4 w-4 transition-transform " + (expanded ? "rotate-180" : "")} />{expanded ? "Hide practice guide" : "Practice guide & notes"}</Button>
                  <Button variant={state.practiced ? "secondary" : "ghost"} size="sm" aria-pressed={state.practiced} onClick={() => update(q.id, { practiced: !state.practiced })}><CheckCircle2 className="mr-2 h-4 w-4" aria-hidden />{state.practiced ? "Practiced" : "Mark practiced"}</Button>
                </div>
                {expanded && <div id={"detail-" + q.id} className="mt-4 space-y-4 border-t pt-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div><h4 className="mb-2 text-sm font-semibold">Follow-up questions</h4><ul className="list-disc space-y-1 pl-5 text-sm">{q.followups.map((f) => <li key={f}>{f}</li>)}</ul></div>
                    <div><h4 className="mb-2 text-sm font-semibold">Review your answer</h4><ul className="list-disc space-y-1 pl-5 text-sm">{q.review.map((r) => <li key={r}>{r}</li>)}</ul></div>
                  </div>
                  <label className={labelClass}>Your private notes<textarea maxLength={4000} rows={3} value={state.notes} placeholder="Write your approach, blind spots or next review step." onChange={(e) => update(q.id, { notes: e.target.value })} className={selectClass + " resize-y"} /></label>
                  <p className="text-xs text-muted-foreground">Saved locally in this browser. Not synced or sent to a server.</p>
                </div>}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

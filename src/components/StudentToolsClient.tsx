"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  GraduationCap,
  LayoutGrid,
  Search,
  Sparkles,
  Table2,
} from "lucide-react";
import {
  BRANCH_FILTERS,
  TOOL_CATEGORIES,
  studentTools,
  type BranchTag,
  type ToolCategory,
} from "@/lib/studentToolsData";

const STORAGE_KEY = "engineerudu_claimed_tools_v1";
const CLAIMED_EVENT = "engineerudu-claimed-change";

function subscribeClaimed(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CLAIMED_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CLAIMED_EVENT, callback);
  };
}

function getClaimedSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || "[]";
  } catch {
    return "[]";
  }
}

function getServerClaimedSnapshot(): string {
  return "[]";
}

export default function StudentToolsClient() {
  const rawClaimed = useSyncExternalStore(
    subscribeClaimed,
    getClaimedSnapshot,
    getServerClaimedSnapshot,
  );
  const claimedIds = useMemo(() => {
    try {
      const parsed = JSON.parse(rawClaimed);
      return Array.isArray(parsed)
        ? parsed.filter((x): x is string => typeof x === "string")
        : [];
    } catch {
      return [];
    }
  }, [rawClaimed]);

  const [category, setCategory] = useState<ToolCategory | "All">("All");
  const [branch, setBranch] = useState<BranchTag>("All Branches");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");

  const toggleClaimed = (id: string) => {
    const next = claimedIds.includes(id)
      ? claimedIds.filter((x) => x !== id)
      : [...claimedIds, id];
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(CLAIMED_EVENT));
    } catch {
      // Ignore storage errors
    }
  };

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return studentTools.filter((t) => {
      if (category !== "All" && t.category !== category) return false;
      if (branch !== "All Branches" && !t.branches.includes("All Branches") && !t.branches.includes(branch)) {
        return false;
      }
      if (q) {
        const hay = `${t.name} ${t.vendor} ${t.category} ${t.benefit} ${t.requirement} ${t.branches.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, branch, query]);

  const claimedCount = claimedIds.length;

  return (
    <main className="w-full">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-5 pt-16 pb-14 md:pt-20 md:pb-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="animate-fade-rise inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
              <GraduationCap className="w-4 h-4" /> Free Student Resources · College Mail ID
            </p>
            <div className="animate-fade-rise inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-700 shadow-xs">
              <CheckCircle2 className="w-4 h-4 text-brand" />
              <span>
                {claimedCount} / {studentTools.length} claimed
              </span>
            </div>
          </div>

          <h1 className="animate-fade-rise-delay mt-3 text-[42px] md:text-[60px] tracking-[-0.055em] text-ink max-w-3xl leading-[1.02]">
            Pro tools you get <span className="text-brand-gradient">free as a student.</span>
          </h1>
          <p className="animate-fade-rise-delay-2 mt-4 text-lg text-zinc-600 max-w-2xl leading-relaxed">
            Nee college email ID leda student ID card unte, ee industry-standard software anni official ga free
            access tho claim cheyochu. Graduate avvakamunde claim chesko.
          </p>
        </div>
      </section>

      {/* 3-STEP HOW TO CLAIM */}
      <section className="max-w-6xl mx-auto px-5 pt-10">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="card p-5">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-brand-soft text-brand-dark text-xs font-bold">
              1
            </span>
            <h2 className="mt-3 text-sm font-semibold text-zinc-900">Keep your proof ready</h2>
            <p className="mt-1 text-xs text-zinc-600 leading-relaxed">
              Use your active <span className="font-mono text-zinc-800">.edu / .ac.in</span> college email, or a clear
              photo of your dated student ID card / current fee receipt.
            </p>
          </div>

          <div className="card p-5">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-brand-soft text-brand-dark text-xs font-bold">
              2
            </span>
            <h2 className="mt-3 text-sm font-semibold text-zinc-900">Verify GitHub Student Pack first</h2>
            <p className="mt-1 text-xs text-zinc-600 leading-relaxed">
              Once GitHub approves your student status, tools like JetBrains, Copilot, MongoDB, DigitalOcean &amp;
              Namecheap unlock automatically.
            </p>
          </div>

          <div className="card p-5">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-brand-soft text-brand-dark text-xs font-bold">
              3
            </span>
            <h2 className="mt-3 text-sm font-semibold text-zinc-900">Claim branch tools &amp; track</h2>
            <p className="mt-1 text-xs text-zinc-600 leading-relaxed">
              Filter by your branch below, open each official link directly, and tick the checkbox as you claim them
              (saved locally in your browser).
            </p>
          </div>
        </div>
      </section>

      {/* FILTERS & SEARCH */}
      <section className="max-w-6xl mx-auto px-5 pt-10">
        <div className="card p-4 md:p-5 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by category">
              <button
                type="button"
                onClick={() => setCategory("All")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  category === "All"
                    ? "bg-ink text-white"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                }`}
              >
                All ({studentTools.length})
              </button>
              {TOOL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    category === cat
                      ? "bg-ink text-white"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center rounded-lg border border-border bg-zinc-50 p-0.5">
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  viewMode === "table" ? "bg-white text-ink shadow-xs" : "text-zinc-500 hover:text-ink"
                }`}
              >
                <Table2 className="w-3.5 h-3.5" /> Table
              </button>
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  viewMode === "cards" ? "bg-white text-ink shadow-xs" : "text-zinc-500 hover:text-ink"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" /> Cards
              </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2 border-t border-border">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by branch">
              {BRANCH_FILTERS.map((br) => (
                <button
                  key={br}
                  type="button"
                  onClick={() => setBranch(br)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    branch === br
                      ? "border-brand bg-brand-soft text-brand-dark font-semibold"
                      : "border-border bg-white text-zinc-600 hover:text-ink"
                  }`}
                >
                  {br}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Figma, AutoCAD, cloud..."
                aria-label="Search free student tools"
                className="w-full rounded-lg border border-border bg-white pl-9 pr-3 py-1.5 text-sm text-ink placeholder:text-zinc-400 focus:outline-none focus:border-brand"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TOOLS TABLE / CARDS */}
      <section className="max-w-6xl mx-auto px-5 py-8">
        {filteredTools.length === 0 ? (
          <div className="card p-10 text-center">
            <p className="text-sm font-medium text-zinc-700">No tools match that filter.</p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setBranch("All Branches");
                setQuery("");
              }}
              className="mt-3 rounded-full border border-border px-4 py-1.5 text-xs font-semibold text-ink hover:bg-zinc-100 cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <>
            {viewMode === "table" && (
              <div className="hidden md:block card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border bg-zinc-50/80 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                        <th className="py-3.5 pl-5 pr-3 w-12">Done</th>
                        <th className="py-3.5 px-3 min-w-[210px]">Tool &amp; Branch</th>
                        <th className="py-3.5 px-3 min-w-[280px]">What You Get Free</th>
                        <th className="py-3.5 px-3 min-w-[210px]">How to Verify</th>
                        <th className="py-3.5 pl-3 pr-5 text-right w-40">Direct Link</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border text-sm">
                      {filteredTools.map((tool) => {
                        const isDone = claimedIds.includes(tool.id);
                        return (
                          <tr
                            key={tool.id}
                            className={`transition-colors ${isDone ? "bg-brand-soft/30" : "hover:bg-zinc-50/70"}`}
                          >
                            <td className="py-4 pl-5 pr-3 align-top">
                              <input
                                type="checkbox"
                                checked={isDone}
                                onChange={() => toggleClaimed(tool.id)}
                                aria-label={`Mark ${tool.name} as claimed`}
                                className="mt-1 h-4 w-4 rounded border-zinc-300 accent-brand cursor-pointer"
                              />
                            </td>
                            <td className="py-4 px-3 align-top">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className={`font-semibold ${isDone ? "line-through text-zinc-500" : "text-zinc-900"}`}>
                                  {tool.name}
                                </span>
                                {tool.featured && (
                                  <span className="inline-flex items-center gap-0.5 rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-semibold text-brand-dark">
                                    <Sparkles className="w-2.5 h-2.5" /> Featured
                                  </span>
                                )}
                              </div>
                              <div className="mt-1.5 flex flex-wrap gap-1">
                                <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-[11px] font-medium text-zinc-600">
                                  {tool.category}
                                </span>
                                {tool.branches.map((b) => (
                                  <span
                                    key={b}
                                    className="rounded border border-border px-1.5 py-0.5 text-[11px] text-zinc-600"
                                  >
                                    {b}
                                  </span>
                                ))}
                              </div>
                            </td>
                            <td className="py-4 px-3 align-top">
                              <p className="text-zinc-800 leading-snug">{tool.benefit}</p>
                              <p className="mt-1 text-xs text-zinc-500 leading-relaxed">{tool.honestNote}</p>
                            </td>
                            <td className="py-4 px-3 align-top">
                              <p className="text-zinc-700 text-xs font-medium">{tool.requirement}</p>
                              <p className="mt-1 text-xs text-zinc-500">{tool.duration}</p>
                            </td>
                            <td className="py-4 pl-3 pr-5 align-top text-right">
                              <a
                                href={tool.claimUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-zinc-700 transition-colors whitespace-nowrap"
                              >
                                Claim Free <ArrowUpRight className="w-3.5 h-3.5" />
                              </a>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Cards grid: visible on mobile always, or on desktop when Cards view selected */}
            <div className={`${viewMode === "table" ? "grid md:hidden" : "grid"} gap-4 sm:grid-cols-2 lg:grid-cols-3`}>
              {filteredTools.map((tool) => {
                const isDone = claimedIds.includes(tool.id);
                return (
                  <article
                    key={tool.id}
                    className={`card card-hover p-5 flex flex-col ${isDone ? "border-brand/40 bg-brand-soft/20" : ""}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <label className="inline-flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isDone}
                          onChange={() => toggleClaimed(tool.id)}
                          aria-label={`Mark ${tool.name} as claimed`}
                          className="h-4 w-4 rounded border-zinc-300 accent-brand cursor-pointer"
                        />
                        <span className="text-xs font-medium text-zinc-500">
                          {isDone ? "Claimed" : "Mark claimed"}
                        </span>
                      </label>
                      {tool.featured && (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-semibold text-brand-dark">
                          <Sparkles className="w-2.5 h-2.5" /> Featured
                        </span>
                      )}
                    </div>

                    <h3 className={`mt-3 text-base font-semibold ${isDone ? "line-through text-zinc-500" : "text-zinc-900"}`}>
                      {tool.name}
                    </h3>

                    <div className="mt-1.5 flex flex-wrap gap-1">
                      <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-[11px] font-medium text-zinc-600">
                        {tool.category}
                      </span>
                      {tool.branches.map((b) => (
                        <span key={b} className="rounded border border-border px-1.5 py-0.5 text-[11px] text-zinc-600">
                          {b}
                        </span>
                      ))}
                    </div>

                    <p className="mt-3 text-sm text-zinc-700 leading-relaxed flex-grow">{tool.benefit}</p>

                    <div className="mt-3 pt-3 border-t border-border text-xs text-zinc-500 space-y-1">
                      <p>
                        <strong className="text-zinc-700">Verify:</strong> {tool.requirement}
                      </p>
                      <p>
                        <strong className="text-zinc-700">Validity:</strong> {tool.duration}
                      </p>
                      <p className="text-zinc-500 pt-1">{tool.honestNote}</p>
                    </div>

                    <a
                      href={tool.claimUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-700 transition-colors"
                    >
                      Claim Free <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </section>

      {/* HONEST REALITY CHECK */}
      <section className="max-w-6xl mx-auto px-5 pb-8">
        <div className="rounded-[18px] border border-amber-200 bg-amber-50/70 p-6 flex items-start gap-3.5">
          <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="text-sm text-zinc-700 leading-relaxed">
            <p className="font-semibold text-zinc-900">Honest note before you claim</p>
            <p className="mt-1">
              Free pro tools help you practice and build real projects — they don&apos;t get you a job by themselves.
              Student licenses are strictly for non-commercial learning and expire after graduation. Vendor eligibility
              and credit limits can change, so always double-check the latest terms on each official page above.
            </p>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="max-w-6xl mx-auto px-5 pb-32">
        <div className="card p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
              Tools claimed? Start building real skills next.
            </h2>
            <p className="mt-2 text-zinc-600">
              Learn SQL and Git &amp; GitHub from zero in simple Tenglish — completely free, no sign-up needed.
            </p>
          </div>
          <Link
            href="/courses"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 transition-colors"
          >
            Browse free courses <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}

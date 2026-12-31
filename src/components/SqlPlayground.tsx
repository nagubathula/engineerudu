"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, Check, CheckCircle2, Copy, Database, Loader2, Play, RotateCcw, Table2, Undo2 } from "lucide-react";
import { highlightSql } from "@/components/sqlHighlight";
import { Inline } from "@/components/Inline";
import {
  differenceFrom,
  isPracticeChanged,
  loadSql,
  onPracticeChange,
  practiceSchema,
  registerBlock,
  resetPractice,
  runSql,
  type ResultSet,
  type RunResult,
} from "@/lib/sqlPlayground";

type Schema = Awaited<ReturnType<typeof practiceSchema>>;

/** An editable, runnable SQL example. Runs on SQLite in the browser against the shared practice database. */
export default function SqlPlayground({
  code,
  solution,
  onSolved,
}: {
  code: string;
  /** Homework answer. Adds a button that compares the student's result with it. */
  solution?: string;
  onSolved?: () => void;
}) {
  const [verdict, setVerdict] = useState<{ ok: boolean; text: string } | null>(null);
  const [value, setValue] = useState(code);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [changed, setChanged] = useState(() => isPracticeChanged());
  const [schema, setSchema] = useState<Schema | null>(null);
  const [showTables, setShowTables] = useState(false);
  const textarea = useRef<HTMLTextAreaElement>(null);

  useEffect(() => onPracticeChange(setChanged), []);

  // Register in page order so a block can run its set-up block when a table is missing.
  const blockId = useRef<number | undefined>(undefined);
  useEffect(() => {
    const reg = registerBlock(code);
    blockId.current = reg.id;
    return reg.unregister;
  }, [code]);

  const edited = value !== code;

  const run = async (check = false) => {
    if (running) return;
    setRunning(true);
    setLoadError(null);
    setVerdict(null);
    try {
      const answer = check && solution ? await runSql(solution, blockId.current) : null;
      const mine = await runSql(value, blockId.current);
      setResult(mine);
      if (answer) {
        const problem = differenceFrom(answer, mine);
        setVerdict({ ok: !problem, text: problem ?? "Correct! Mee result answer tho match ayyindi." });
        if (!problem) onSolved?.();
      }
    } catch (e) {
      setLoadError(e instanceof Error ? e.message : String(e));
    } finally {
      setRunning(false);
    }
  };

  const toggleTables = async () => {
    const next = !showTables;
    setShowTables(next);
    if (next && !schema) {
      try {
        setSchema(await practiceSchema());
      } catch (e) {
        setLoadError(e instanceof Error ? e.message : String(e));
      }
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      run();
      return;
    }
    if (e.key === "Tab" && !e.shiftKey) {
      e.preventDefault();
      const el = e.currentTarget;
      const { selectionStart: s, selectionEnd: end } = el;
      const next = value.slice(0, s) + "  " + value.slice(end);
      setValue(next);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = s + 2;
      });
    }
  };

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-sm print:border-zinc-300 print:bg-white">
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-2 border-b border-zinc-800 py-1.5 pl-4 pr-1.5 print:hidden">
        <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          sql
          <span className="hidden sm:inline normal-case tracking-normal text-zinc-600">· editable</span>
        </span>
        <div className="flex items-center gap-1">
          {edited && (
            <button
              onClick={() => setValue(code)}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 transition-colors"
              title="Restore the original example"
            >
              <Undo2 className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Original</span>
            </button>
          )}
          <button
            onClick={copy}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-brand-light" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
          </button>
          <button
            onClick={() => run()}
            onPointerEnter={() => void loadSql().catch(() => {})}
            disabled={running}
            title="Run (Ctrl + Enter)"
            className="ml-1 inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:bg-[#00b541] disabled:opacity-70 transition-colors"
          >
            {running ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            Run
          </button>
          {solution && (
            <button
              onClick={() => run(true)}
              disabled={running}
              className="inline-flex items-center rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-zinc-900 hover:bg-zinc-200 disabled:opacity-70 transition-colors"
            >
              Check<span className="hidden sm:inline">&nbsp;my answer</span>
            </button>
          )}
        </div>
      </div>

      {/* Editor: a transparent textarea over the highlighted code */}
      <div className="overflow-x-auto thin-scrollbar">
        <div className="relative w-max min-w-full">
          <pre
            aria-hidden="true"
            className="p-4 font-mono text-[13.5px] leading-[1.7] text-zinc-200 whitespace-pre print:text-zinc-900"
          >
            <code>{highlightSql(value.endsWith("\n") ? value + " " : value, "sql")}</code>
          </pre>
          <textarea
            ref={textarea}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            wrap="off"
            aria-label="SQL editor — press Ctrl+Enter to run"
            className="absolute inset-0 h-full w-full resize-none overflow-hidden bg-transparent p-4 font-mono text-[13.5px] leading-[1.7] whitespace-pre text-transparent caret-white outline-none selection:bg-white/25 print:hidden"
          />
        </div>
      </div>

      {/* Output */}
      {(result || loadError || running) && (
        <div className="border-t border-zinc-800 bg-white text-zinc-800 print:hidden" aria-live="polite">
          {running && !result && (
            <p className="flex items-center gap-2 px-4 py-3 text-[13px] text-zinc-500">
              <Loader2 className="w-4 h-4 animate-spin" /> Starting the SQL engine…
            </p>
          )}
          {loadError && (
            <p className="flex items-center gap-2 px-4 py-3 text-[13px] text-rose-700">
              <AlertTriangle className="w-4 h-4" /> {loadError}
            </p>
          )}
          {result && <Output result={result} />}
          {verdict && (
            <p
              className={`flex items-start gap-2 border-t px-4 py-3 text-[14px] font-medium ${
                verdict.ok ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-amber-200 bg-amber-50 text-amber-900"
              }`}
            >
              {verdict.ok ? <CheckCircle2 className="mt-[3px] w-4 h-4 shrink-0" /> : <AlertTriangle className="mt-[3px] w-4 h-4 shrink-0" />}
              <span className="min-w-0">
                <Inline text={verdict.text} />
              </span>
            </p>
          )}
        </div>
      )}

      {/* Footer */}
      {(result || showTables) && (
        <div className="border-t border-zinc-200 bg-zinc-50 text-zinc-600 print:hidden">
          {showTables && <Tables schema={schema} />}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2 text-[12px]">
            <span className="inline-flex items-center gap-1.5 text-zinc-500">
              <Database className="w-3.5 h-3.5" /> Practice database · runs in your browser
              {result && <span className="text-zinc-400">· {result.ms} ms</span>}
            </span>
            <span className="ml-auto flex items-center gap-1">
              <button
                onClick={toggleTables}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 hover:bg-zinc-200/70 hover:text-zinc-900"
              >
                <Table2 className="w-3.5 h-3.5" /> {showTables ? "Hide tables" : "Tables"}
              </button>
              {changed && (
                <button
                  onClick={() => {
                    resetPractice();
                    setResult(null);
                  }}
                  title="Undo every change made to the practice data in these lessons"
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 hover:bg-zinc-200/70 hover:text-zinc-900"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset data
                </button>
              )}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

function Output({ result }: { result: RunResult }) {
  return (
    <div className="flex flex-col gap-3 px-4 py-3">
      {result.note && <p className="text-[12.5px] text-sky-700">{result.note}</p>}
      {result.messages.length > 0 && (
        <ul className="flex flex-col gap-1">
          {result.messages.map((m, i) => (
            <li key={i} className="flex items-start gap-2 font-mono text-[12.5px] text-zinc-600">
              <CheckCircle2 className="mt-[2px] w-3.5 h-3.5 shrink-0 text-brand" /> {m}
            </li>
          ))}
        </ul>
      )}
      {result.results.map((rs, i) => (
        <ResultTable key={i} rs={rs} index={i} total={result.results.length} />
      ))}
      {result.error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-3 text-[13px]">
          <p className="flex items-start gap-2 font-medium text-rose-800">
            <AlertTriangle className="mt-[2px] w-4 h-4 shrink-0" /> {result.error.message}
          </p>
          {result.error.statement && (
            <pre className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-md bg-white/70 px-2.5 py-1.5 font-mono text-[12px] text-rose-900/80">
              {result.error.statement}
            </pre>
          )}
          {result.error.hint && <p className="mt-2 text-zinc-700">{result.error.hint}</p>}
        </div>
      )}
      {!result.error && !result.results.length && !result.messages.length && (
        <p className="text-[13px] text-zinc-500">Done — nothing to show.</p>
      )}
    </div>
  );
}

function formatCell(v: unknown) {
  if (v === null || v === undefined) return null;
  if (v instanceof Uint8Array) return "[binary]";
  if (typeof v === "number" && !Number.isInteger(v)) return String(Number(v.toFixed(4)));
  return String(v);
}

function ResultTable({ rs, index, total }: { rs: ResultSet; index: number; total: number }) {
  const count = rs.rows.length;
  return (
    <div>
      <p className="mb-1.5 text-[12px] text-zinc-500">
        {total > 1 && <span className="font-medium text-zinc-700">Result {index + 1} · </span>}
        {rs.label ? `${rs.label} · ` : ""}
        {count} row{count === 1 ? "" : "s"}
      </p>
      {count === 0 ? (
        <p className="rounded-lg border border-dashed border-zinc-200 px-3 py-2.5 text-[13px] text-zinc-500">
          No rows returned.
        </p>
      ) : (
        <div className="max-h-80 overflow-auto rounded-lg border border-zinc-200 thin-scrollbar">
          <table className="w-full border-collapse text-left text-[12.5px]">
            <thead className="sticky top-0 bg-zinc-50">
              <tr>
                {rs.columns.map((c, i) => (
                  <th key={i} className="border-b border-zinc-200 px-3 py-2 font-mono font-semibold text-zinc-700 whitespace-nowrap">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rs.rows.map((r, ri) => (
                <tr key={ri} className="border-b border-zinc-100 last:border-0 even:bg-zinc-50/50">
                  {r.map((v, ci) => {
                    const text = formatCell(v);
                    return (
                      <td
                        key={ci}
                        className={`px-3 py-1.5 font-mono whitespace-nowrap ${typeof v === "number" ? "text-right text-sky-700" : "text-zinc-800"}`}
                      >
                        {text === null ? <span className="italic text-zinc-400">NULL</span> : text}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function Tables({ schema }: { schema: Schema | null }) {
  if (!schema)
    return (
      <p className="flex items-center gap-2 px-4 py-3 text-[12.5px] text-zinc-500">
        <Loader2 className="w-3.5 h-3.5 animate-spin" /> Loading tables…
      </p>
    );
  return (
    <div className="border-b border-zinc-200 px-4 py-3">
      <p className="mb-2 text-[12px] text-zinc-500">
        Tables in the practice database (original data — “Reset data” brings it back):
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        {schema.map((t) => (
          <div key={t.table} className="rounded-lg border border-zinc-200 bg-white px-3 py-2">
            <p className="font-mono text-[12.5px] font-semibold text-zinc-800">
              {t.table} <span className="font-sans font-normal text-zinc-400">· {t.rows} rows</span>
            </p>
            <p className="mt-0.5 font-mono text-[11.5px] leading-relaxed text-zinc-500">{t.columns.join(", ")}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useContext, useState } from "react";
import { AlertTriangle, Check, CheckCircle2, Loader2, Undo2 } from "lucide-react";
import CodeEditor from "@/components/CodeEditor";
import { Inline } from "@/components/Inline";
import { PythonOutput, RunButton, StepView, usePython } from "@/components/PythonPlayground";
import { highlightPython } from "@/components/pythonHighlight";
import SqlPlayground from "@/components/SqlPlayground";
import type { PracticeItem, PyTest, SqlTask } from "@/lib/activities/types";
import { useDraft, useSolved } from "@/lib/courseProgress";
import { LessonContext } from "@/lib/lessonContext";
import { checkPython, problemWith, sameText } from "@/lib/pythonRunner";

type Verdict = { ok: boolean; text: string; test?: PyTest };

function Card({ label, q, note, done, children }: { label: string; q: string; note?: string; done: boolean; children?: React.ReactNode }) {
  return (
    <section className={`my-5 overflow-hidden rounded-xl border bg-white ${done ? "border-brand/50" : "border-zinc-200"}`}>
      <div className="px-4 pb-3 pt-3.5">
        <p className="flex items-center justify-between gap-3 text-[13px] font-semibold text-zinc-500">
          {label}
          {done && (
            <span className="inline-flex items-center gap-1 text-brand-dark">
              <Check className="w-3.5 h-3.5" strokeWidth={3} /> Solved
            </span>
          )}
        </p>
        {q && (
          <p className="mt-1 text-zinc-900">
            <Inline text={q} />
          </p>
        )}
        {note && (
          <p className="mt-1 text-[0.92em] text-zinc-600">
            <Inline text={note} />
          </p>
        )}
      </div>
      {children}
    </section>
  );
}

function VerdictNote({ verdict }: { verdict: Verdict }) {
  const { ok, text, test } = verdict;
  return (
    <div
      role="status"
      className={`flex items-start gap-2 border-t px-4 py-3 text-[14.5px] leading-relaxed ${
        ok ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-amber-200 bg-amber-50 text-amber-950"
      }`}
    >
      {ok ? <CheckCircle2 className="mt-1 w-4 h-4 shrink-0" /> : <AlertTriangle className="mt-1 w-4 h-4 shrink-0" />}
      <div className="min-w-0 break-words">
        {test?.in && (
          <p>
            Input ga <Inline text={test.in.map((v) => `\`${v}\``).join(", ")} /> isthe:
          </p>
        )}
        {test?.set && (
          <p>
            <Inline text={Object.entries(test.set).map(([k, v]) => `\`${k} = ${v}\``).join(", ")} /> pedithe:
          </p>
        )}
        <p>
          <Inline text={text} />
        </p>
      </div>
    </div>
  );
}

function CodeQuestion({ item }: { item: PracticeItem }) {
  const { courseId, makers } = useContext(LessonContext);
  const { solved, save } = useSolved(courseId);
  const starter = item.starter ?? "";
  const [code, setCode] = useDraft(courseId, item.id, starter);
  const [checking, setChecking] = useState(false);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const run = usePython(makers);
  const done = !!solved[item.id];
  const busy = checking || run.running;

  const start = (trace = false) => {
    if (busy) return;
    setVerdict(null);
    run.start(code, trace);
  };

  const check = async () => {
    if (!code.trim() || code === starter) return setVerdict({ ok: false, text: "Mundu paina mee code rayandi." });
    // Look for required and forbidden patterns outside comments
    const plain = code.replace(/(^|\s)#[^\n]*/g, "");
    const missing = item.need?.find(([re]) => !new RegExp(re).test(plain)) ?? item.ban?.find(([re]) => new RegExp(re).test(plain));
    if (missing) return setVerdict({ ok: false, text: missing[1] });
    const tests = item.tests ?? [];
    setChecking(true);
    setVerdict(null);
    run.clear();
    try {
      const results = await checkPython({ code, makers, tests });
      const problems = results.map((r, i) => problemWith(tests[i], r));
      const bad = problems.findIndex((p) => p !== null);
      if (bad >= 0) setVerdict({ ok: false, text: problems[bad]!, test: tests[bad] });
      else {
        save(item.id);
        setVerdict({ ok: true, text: "Correct! Super ga chesaru." });
      }
    } catch (e) {
      setVerdict({ ok: false, text: e instanceof Error ? e.message : String(e) });
    } finally {
      setChecking(false);
    }
  };

  return (
    <Card label={item.label} q={item.q} note={item.note} done={done}>
      <div className="bg-zinc-950">
        <div className="flex items-center justify-between gap-2 border-b border-zinc-800 py-1.5 pl-4 pr-1.5 print:hidden">
          <span className="text-[12px] text-zinc-500">Mee code</span>
          <div className="flex items-center gap-1">
            {code !== starter && (
              <button
                onClick={() => {
                  setCode(starter);
                  setVerdict(null);
                  run.clear();
                }}
                className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
              >
                <Undo2 className="w-3.5 h-3.5" /> Start again
              </button>
            )}
            <RunButton run={run} onRun={() => start()} />
          </div>
        </div>
        <CodeEditor value={code} onChange={setCode} onRun={() => start()} minLines={4} label={`${item.label}: mee code`} />
      </div>
      {run.steps ? <StepView data={run.steps} onClose={run.closeSteps} /> : <PythonOutput run={run} />}
      {verdict && <VerdictNote verdict={verdict} />}
      <div className="flex flex-wrap items-center gap-2 border-t border-zinc-200 px-4 py-3 print:hidden">
        <button
          onClick={check}
          disabled={busy}
          className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-4 py-2 text-[13.5px] font-semibold text-white hover:bg-zinc-700 disabled:opacity-60"
        >
          {checking && <Loader2 className="w-3.5 h-3.5 animate-spin" />} Check my answer
        </button>
        <button
          onClick={() => start(true)}
          disabled={busy}
          className="rounded-full px-3 py-2 text-[13.5px] font-medium text-zinc-600 hover:bg-zinc-100 disabled:opacity-60"
        >
          Step by step
        </button>
      </div>
      <Answer code={item.a} />
    </Card>
  );
}

function Answer({ code }: { code: string }) {
  return (
    <details className="border-t border-zinc-200">
      <summary className="cursor-pointer px-4 py-2.5 text-[13.5px] font-medium text-zinc-600 hover:text-zinc-900">
        Answer (mundu meere try cheyandi)
      </summary>
      <pre className="overflow-x-auto bg-zinc-950 p-4 font-mono text-[13.5px] leading-[1.7] text-zinc-200 print:bg-white print:text-zinc-900">
        <code>{highlightPython(code)}</code>
      </pre>
    </details>
  );
}

function GuessQuestion({ item }: { item: PracticeItem }) {
  const { courseId } = useContext(LessonContext);
  const { solved, save } = useSolved(courseId);
  const [typed, setTyped] = useState("");
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const lines = item.predict!.split("\n").length;
  const check = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = sameText(typed, item.predict!);
    if (ok) save(item.id);
    setVerdict({ ok, text: ok ? "Correct! Run cheyakunda ne cheppesaru." : "Kaadu. Okko line ni malli paper meeda chuddam, tarvatha try cheyandi." });
  };
  const box = "min-w-0 flex-1 rounded-lg border border-zinc-300 px-3 py-2 font-mono text-base outline-none focus:border-brand";
  return (
    <Card label={item.label} q={item.q} note={item.note} done={!!solved[item.id]}>
      <form onSubmit={check} className="flex flex-wrap items-end gap-2 px-4 pb-4 print:hidden">
        {lines > 1 ? (
          <textarea value={typed} onChange={(e) => setTyped(e.target.value)} rows={lines} aria-label="Mee guess" placeholder="Output" className={box} />
        ) : (
          <input value={typed} onChange={(e) => setTyped(e.target.value)} aria-label="Mee guess" placeholder="Output" className={box} />
        )}
        <button type="submit" className="rounded-full bg-zinc-900 px-4 py-2.5 text-[13.5px] font-semibold text-white hover:bg-zinc-700">
          Check
        </button>
      </form>
      {verdict && <VerdictNote verdict={verdict} />}
    </Card>
  );
}

/** The day's Python questions, each with its own editor and checker. */
export function PythonPractice({ items }: { items: PracticeItem[] }) {
  return items.map((item) => (item.predict ? <GuessQuestion key={item.id} item={item} /> : <CodeQuestion key={item.id} item={item} />));
}

function SqlQuestion({ item }: { item: SqlTask }) {
  const { courseId } = useContext(LessonContext);
  const { solved, save } = useSolved(courseId);
  return (
    <Card label={item.label} q={item.q} done={!!solved[item.id]}>
      {item.solution && (
        <div className="px-4 pb-1 [&>div]:my-2">
          <SqlPlayground code={"-- mee query ikkada rayandi\n"} solution={item.solution} onSolved={() => save(item.id)} />
        </div>
      )}
    </Card>
  );
}

/** SQL homework: questions with a known answer can be checked against it. */
export function SqlPractice({ items }: { items: SqlTask[] }) {
  return items.map((item) => <SqlQuestion key={item.id} item={item} />);
}

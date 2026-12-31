"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { AlertTriangle, Check, ChevronLeft, ChevronRight, Copy, Eye, Footprints, Loader2, Pause, Play, Square, Undo2, X } from "lucide-react";
import CodeEditor from "@/components/CodeEditor";
import { Inline } from "@/components/Inline";
import { highlightPython } from "@/components/pythonHighlight";
import { LessonContext } from "@/lib/lessonContext";
import {
  hintFor,
  pythonIsReady,
  runPython,
  stopPython,
  warmUpPython,
  type FileMaker,
  type OutPart,
  type PyResult,
  type PyStep,
} from "@/lib/pythonRunner";

const toolButton =
  "inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 transition-colors disabled:opacity-50";

type Steps = { code: string; steps: PyStep[]; text: string; cut: boolean };

/** Runs code, stopping to ask the student whenever the program calls input(). */
export function usePython(makers: FileMaker[]) {
  const [running, setRunning] = useState(false);
  const [starting, setStarting] = useState(false);
  const [live, setLive] = useState<OutPart[]>([]);
  const [result, setResult] = useState<PyResult | null>(null);
  const [loadError, setLoadError] = useState("");
  const [steps, setSteps] = useState<Steps | null>(null);
  const job = useRef({ code: "", inputs: [] as string[], seed: 1, trace: false, id: 0 });

  const go = async () => {
    const { code, inputs, seed, trace } = job.current;
    const id = ++job.current.id;
    setRunning(true);
    setStarting(!pythonIsReady());
    setLoadError("");
    setLive([]);
    try {
      const r = await runPython({ code, inputs, makers, seed, trace }, (parts) => {
        if (id !== job.current.id) return;
        setStarting(false);
        setLive(parts);
      });
      if (id !== job.current.id) return;
      setResult(r);
      if (r.steps?.length && r.status !== "input")
        setSteps({ code, steps: r.steps, text: r.parts.map((p) => p[1]).join(""), cut: !!r.cut });
    } catch (e) {
      if (id === job.current.id) setLoadError(e instanceof Error ? e.message : String(e));
    } finally {
      if (id === job.current.id) setRunning(false);
    }
  };

  return {
    running,
    starting,
    live,
    result,
    loadError,
    steps,
    start(code: string, trace = false) {
      job.current = { code, inputs: [], seed: Math.floor(Math.random() * 1e9), trace, id: job.current.id };
      setResult(null);
      setSteps(null);
      return go();
    },
    answer(text: string) {
      job.current.inputs = [...job.current.inputs, text];
      return go();
    },
    clear() {
      job.current.id++;
      setResult(null);
      setSteps(null);
      setRunning(false);
      setLoadError("");
    },
    closeSteps: () => setSteps(null),
  };
}
export type PythonRun = ReturnType<typeof usePython>;

function Printed({ parts }: { parts: OutPart[] }) {
  return (
    <>
      {parts.map(([kind, text], i) => (
        <span key={i} className={kind === "in" ? "font-semibold text-sky-700" : kind === "prompt" ? "text-zinc-500" : undefined}>
          {text}
        </span>
      ))}
    </>
  );
}

export function ErrorNote({ error }: { error: NonNullable<PyResult["error"]> }) {
  return (
    <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-3 text-[13.5px] leading-relaxed">
      <p className="flex items-start gap-2 font-mono text-[13px] font-medium text-rose-800">
        <AlertTriangle className="mt-[3px] w-4 h-4 shrink-0" /> <span className="min-w-0 break-words">{error.text}</span>
      </p>
      {error.line && (
        <p className="mt-1.5 break-words font-mono text-[12.5px] text-rose-900/80">
          Line {error.line}: {error.source}
        </p>
      )}
      <p className="mt-1.5 text-zinc-700">
        <Inline text={hintFor(error)} />
      </p>
    </div>
  );
}

/** What the program printed, with a box to type into when it is waiting for input(). */
export function PythonOutput({ run }: { run: PythonRun }) {
  const { running, starting, live, result, loadError } = run;
  const [typed, setTyped] = useState("");
  const box = useRef<HTMLInputElement>(null);
  const waiting = result?.status === "input" && !running;
  useEffect(() => {
    if (waiting) box.current?.focus({ preventScroll: true });
  }, [waiting, result]);

  if (!running && !result && !loadError) return null;
  const parts = running && live.length ? live : (result?.parts ?? []);
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    setTyped("");
    run.answer(typed);
  };
  return (
    <div className="border-t border-zinc-800 bg-white px-4 py-3 text-zinc-800 print:hidden" aria-live="polite">
      {running && starting && (
        <p className="flex items-center gap-2 text-[13px] text-zinc-500">
          <Loader2 className="w-4 h-4 animate-spin shrink-0" /> Python load avuthundi. First time konchem time paduthundi.
        </p>
      )}
      {loadError && (
        <p className="flex items-center gap-2 text-[13px] text-rose-700">
          <AlertTriangle className="w-4 h-4 shrink-0" /> {loadError}
        </p>
      )}
      {(parts.length > 0 || waiting) && (
        <form onSubmit={send} className="max-h-96 overflow-auto thin-scrollbar font-mono text-[13.5px] leading-[1.7]">
          <pre className="inline whitespace-pre-wrap break-words font-mono">
            <Printed parts={parts} />
          </pre>
          {waiting && (
            <span className="inline-flex max-w-full items-center gap-1.5 align-middle">
              <input
                ref={box}
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                autoCapitalize="off"
                autoComplete="off"
                spellCheck={false}
                aria-label={result.prompt || "Program input"}
                placeholder="ikkada type cheyandi"
                className="w-44 min-w-0 rounded-md border border-brand/50 bg-brand-soft/40 px-2 py-0.5 text-base sm:text-[13.5px] outline-none focus:border-brand"
              />
              <button type="submit" className="rounded-md bg-zinc-900 px-2.5 py-1 font-sans text-xs font-semibold text-white">
                Enter
              </button>
            </span>
          )}
        </form>
      )}
      {!running && result && (
        <div className="flex flex-col gap-2 text-[13px]">
          {result.status === "ok" && !parts.length && <p className="text-zinc-500">Run ayyindi, kani em print avvaledu.</p>}
          {result.error && (
            <div className={parts.length ? "mt-2" : ""}>
              <ErrorNote error={result.error} />
            </div>
          )}
          {(result.status === "timeout" || result.status === "limit") && (
            <p className="mt-1 text-amber-800">Program aagatledu, manam aapesam. Loop condition eppudu False avuthundo check cheyandi.</p>
          )}
          {result.status === "stopped" && <p className="mt-1 text-zinc-500">Aapesaru.</p>}
          {result.note && (
            <p className="mt-1 text-[12.5px] text-sky-700">
              Paina example lo create chesina {result.note.map((n) => `“${n}”`).join(", ")} ni mundu ready chesam.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/** Walks through a finished run one line at a time, with the variables shown as boxes. */
export function StepView({ data, onClose }: { data: Steps; onClose: () => void }) {
  const { code, steps, text, cut } = data;
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = steps.length - 1;
  const step = steps[at];
  const before = at > 0 ? steps[at - 1] : null;
  const codeBox = useRef<HTMLDivElement>(null);
  const moving = playing && at < last;

  useEffect(() => {
    if (!moving) return;
    const t = setTimeout(() => setAt((n) => n + 1), 900);
    return () => clearTimeout(t);
  }, [moving, at]);

  // Keep the current line in view inside the code box, without moving the page
  useEffect(() => {
    const el = codeBox.current;
    const line = el?.querySelector<HTMLElement>("[data-now]");
    if (el && line) el.scrollTop = line.offsetTop - el.clientHeight / 2;
  }, [at]);

  const old = new Map(before && before.fn === step.fn ? before.vars : []);
  const move = (n: number) => {
    setPlaying(false);
    setAt(Math.min(last, Math.max(0, n)));
  };
  const arrow = "grid place-items-center w-9 h-9 rounded-full border border-zinc-300 text-zinc-700 hover:bg-zinc-100 disabled:opacity-35";
  return (
    <div className="border-t border-zinc-800 bg-white text-zinc-800 print:hidden">
      <div className="flex items-center justify-between gap-2 px-4 pt-3">
        <p className="text-[13.5px] font-semibold text-zinc-900">Python okko line ela chesthundo chudandi</p>
        <button onClick={onClose} aria-label="Close step by step" className="grid place-items-center w-8 h-8 rounded-full hover:bg-zinc-100">
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="grid gap-4 px-4 py-3 md:grid-cols-2">
        <div ref={codeBox} className="relative max-h-72 overflow-auto rounded-lg bg-zinc-950 py-2 thin-scrollbar">
          <div className="w-max min-w-full">
            {code.split("\n").map((line, i) => {
              const now = step.line === i + 1;
              return (
                <div
                  key={i}
                  data-now={now || undefined}
                  className={`flex pr-3 font-mono text-[13px] leading-[1.7] text-zinc-200 whitespace-pre ${now ? "bg-brand/35" : ""}`}
                >
                  <span className={`w-9 shrink-0 pr-3 text-right select-none ${now ? "text-white" : "text-zinc-600"}`}>{i + 1}</span>
                  <code>{highlightPython(line || " ")}</code>
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-3">
          <div>
            <p className="text-[12.5px] font-medium text-zinc-500">
              {step.fn ? (
                <>
                  <code className="font-mono text-zinc-700">{step.fn}()</code> lopala dabbalu
                </>
              ) : (
                "Dabbalu (variables)"
              )}
            </p>
            <div className="mt-1.5 flex max-h-44 flex-wrap gap-2 overflow-auto thin-scrollbar">
              {step.vars.length === 0 && <p className="text-[13px] text-zinc-500">Inka em dabbalu levu.</p>}
              {step.vars.map(([name, value]) => (
                <div
                  key={name}
                  className={`max-w-full rounded-lg border px-2.5 py-1.5 font-mono text-[13px] transition-colors ${
                    before && old.get(name) !== value ? "border-brand bg-brand-soft" : "border-zinc-200 bg-zinc-50"
                  }`}
                >
                  <span className="text-zinc-500">{name}</span> <span className="break-words font-semibold text-zinc-900">{value}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[12.5px] font-medium text-zinc-500">Ippativaraku print ayinadi</p>
            <pre className="mt-1.5 max-h-32 min-h-9 overflow-auto rounded-lg border border-zinc-200 px-2.5 py-1.5 font-mono text-[13px] whitespace-pre-wrap thin-scrollbar">
              {text.slice(0, step.out)}
            </pre>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 px-4 pb-4">
        <button onClick={() => move(at - 1)} disabled={at === 0} aria-label="Previous step" className={arrow}>
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={() => {
            if (!moving && at === last) setAt(0);
            setPlaying(!moving);
          }}
          aria-label={moving ? "Pause" : "Play"}
          className={arrow}
        >
          {moving ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
        <button
          onClick={() => move(at + 1)}
          disabled={at === last}
          className="inline-flex h-9 items-center gap-1 rounded-full bg-zinc-900 pl-4 pr-3 text-[13px] font-semibold text-white disabled:opacity-35"
        >
          Next line <ChevronRight className="w-4 h-4" />
        </button>
        <input
          type="range"
          min={0}
          max={last}
          value={at}
          onChange={(e) => move(Number(e.target.value))}
          aria-label="Step"
          className="h-9 min-w-24 flex-1 accent-brand"
        />
        <span className="font-mono text-xs text-zinc-500">
          {at + 1}/{steps.length}
        </span>
        <p className="w-full text-[12.5px] text-zinc-500">
          {step.line === null
            ? "Program ayipoyindi."
            : cut && at === last
              ? "Chala steps unnayi. Ikkadi varaku matrame chupisthunnam."
              : "Green line ippudu run avvabothundi."}
        </p>
      </div>
    </div>
  );
}

/** An editable Python example that runs in the browser. */
export default function PythonPlayground({ code, made, expected, failed }: { code: string; made: number; expected?: string; failed?: boolean }) {
  const { makers } = useContext(LessonContext);
  const [value, setValue] = useState(code);
  const [copied, setCopied] = useState(false);
  const run = usePython(makers.slice(0, made));
  const edited = value !== code;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-sm print:border-zinc-300 print:bg-white">
      <div className="flex items-center justify-between gap-2 border-b border-zinc-800 py-1.5 pl-4 pr-1.5 print:hidden">
        <span className="text-[12px] text-zinc-500">
          Python<span className="hidden sm:inline">, marchi run cheyochu</span>
        </span>
        <div className="flex items-center gap-1">
          {edited && (
            <button
              onClick={() => {
                setValue(code);
                run.clear();
              }}
              aria-label="Restore the original example"
              className={toolButton}
            >
              <Undo2 className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Original</span>
            </button>
          )}
          <button onClick={copy} aria-label="Copy code" className={toolButton}>
            {copied ? <Check className="w-3.5 h-3.5 text-brand-light" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
          <button onClick={() => run.start(value, true)} disabled={run.running} className={toolButton}>
            <Footprints className="w-3.5 h-3.5" /> Step by step
          </button>
          <RunButton run={run} onRun={() => run.start(value)} />
        </div>
      </div>
      <CodeEditor value={value} onChange={setValue} onRun={() => !run.running && run.start(value)} />
      {run.steps ? (
        <>
          <StepView key={run.steps.steps.length + run.steps.text} data={run.steps} onClose={run.closeSteps} />
          {run.result?.error && (
            <div className="bg-white px-4 pb-3 print:hidden">
              <ErrorNote error={run.result.error} />
            </div>
          )}
        </>
      ) : (
        <PythonOutput run={run} />
      )}
      {expected !== undefined && (
        <details className="group/out border-t border-zinc-800 bg-zinc-900 print:border-zinc-300 print:bg-white">
          <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-2.5 text-[13px] text-zinc-300 hover:text-white [&::-webkit-details-marker]:hidden print:text-zinc-700">
            <Eye className="w-3.5 h-3.5" />
            <span className="group-open/out:hidden">{failed ? "Eh error vasthundi? Guess chesi, nokkandi" : "Output enti? Guess chesi, nokkandi"}</span>
            <span className="hidden group-open/out:inline">{failed ? "Vachedi ee error" : "Output"}</span>
          </summary>
          <pre
            className={`overflow-x-auto px-4 pb-3 font-mono text-[13.5px] leading-[1.7] ${failed ? "text-rose-300" : "text-zinc-100"} print:text-zinc-900`}
          >
            {expected}
          </pre>
        </details>
      )}
    </div>
  );
}

export function RunButton({ run, onRun }: { run: PythonRun; onRun: () => void }) {
  const base = "ml-1 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition-colors";
  if (run.running && !run.starting)
    return (
      <button onClick={stopPython} className={`${base} bg-rose-600 hover:bg-rose-500`}>
        <Square className="w-3 h-3 fill-current" /> Stop
      </button>
    );
  return (
    <button
      onClick={onRun}
      onPointerEnter={(e) => e.pointerType === "mouse" && warmUpPython()}
      disabled={run.running}
      title="Run (Ctrl + Enter)"
      className={`${base} bg-brand hover:bg-[#00b541] disabled:opacity-70`}
    >
      {run.running ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-current" />}
      Run
    </button>
  );
}

"use client";

import type { PyTest } from "@/lib/activities/types";

export type OutPart = ["out" | "prompt" | "in", string];
export type PyError = { type: string; text: string; line: number | null; source: string };
export type PyStep = { line: number | null; fn: string; vars: [string, string][]; out: number };
export type PyResult = {
  /** ok, error, input (waiting for the student to type), limit (too much output), timeout, stopped */
  status: "ok" | "error" | "input" | "limit" | "timeout" | "stopped";
  prompt: string;
  error: PyError | null;
  parts: OutPart[];
  steps: PyStep[] | null;
  /** The program had more steps than the step-by-step view keeps. */
  cut?: boolean;
  /** Files an earlier example had to make first. */
  note?: string[];
  unset: string[];
  calls?: { ok: boolean; got: string; failed?: boolean }[];
};
/** An earlier example that writes files a later one reads. */
export type FileMaker = { code: string; files: string[] };

const TIME_LIMIT = 8000;
const empty = (status: PyResult["status"], parts: OutPart[] = []): PyResult => ({
  status,
  parts,
  prompt: "",
  error: null,
  steps: null,
  unset: [],
});

type Job = {
  id: number;
  kind: "run" | "check";
  payload: unknown;
  parts: OutPart[];
  onOutput?: (parts: OutPart[]) => void;
  resolve: (r: PyResult | PyResult[]) => void;
  reject: (e: Error) => void;
  timer?: ReturnType<typeof setTimeout>;
};

let worker: Worker | null = null;
let isReady = false;
let current: Job | null = null;
let nextId = 1;
const queue: Job[] = [];

const LOAD_ERROR = "Python load avvaledu. Internet connection check chesi malli Run nokkandi.";

function discard() {
  worker?.terminate();
  worker = null;
  isReady = false;
}

/** Ends the running job early and throws the worker away, because Python can't be interrupted from outside. */
function abandon(status: "timeout" | "stopped") {
  const job = current;
  if (!job) return;
  clearTimeout(job.timer);
  current = null;
  discard();
  job.resolve(job.kind === "check" ? [empty(status, job.parts)] : empty(status, job.parts));
  pump();
}

function failAll() {
  discard();
  const jobs = current ? [current, ...queue] : [...queue];
  current = null;
  queue.length = 0;
  jobs.forEach((j) => {
    clearTimeout(j.timer);
    j.reject(new Error(LOAD_ERROR));
  });
}

function start() {
  if (worker) return worker;
  const w = new Worker("/python/runner.mjs", { type: "module" });
  worker = w;
  w.onerror = () => w === worker && failAll();
  w.onmessage = ({ data }) => {
    if (w !== worker) return;
    if (data.type === "ready") isReady = true;
    else if (data.type === "failed") failAll();
    else if (current && data.id === current.id) {
      const job = current;
      if (data.type === "started") job.timer = setTimeout(() => abandon("timeout"), TIME_LIMIT);
      else if (data.type === "output") {
        job.parts = data.parts;
        job.onOutput?.(data.parts);
      } else {
        clearTimeout(job.timer);
        current = null;
        if (data.type === "done") job.resolve(data.result);
        else job.reject(new Error(data.message));
        pump();
      }
    }
  };
  return w;
}

function pump() {
  if (current || !queue.length) return;
  current = queue.shift()!;
  start().postMessage({ id: current.id, kind: current.kind, payload: current.payload });
}

function submit<T extends PyResult | PyResult[]>(kind: Job["kind"], payload: unknown, onOutput?: Job["onOutput"]) {
  return new Promise<T>((resolve, reject) => {
    queue.push({ id: nextId++, kind, payload, parts: [], onOutput, resolve: resolve as Job["resolve"], reject });
    pump();
  });
}

/** Starts downloading Python before the student presses Run. */
export function warmUpPython() {
  start();
}
export const pythonIsReady = () => isReady;
export const stopPython = () => abandon("stopped");

export function runPython(
  p: { code: string; inputs: string[]; makers: FileMaker[]; seed: number; trace: boolean },
  onOutput?: (parts: OutPart[]) => void
) {
  return submit<PyResult>("run", p, onOutput);
}

export function checkPython(p: { code: string; makers: FileMaker[]; tests: PyTest[] }) {
  return submit<PyResult[]>("check", p);
}

const HINTS: [RegExp, string][] = [
  [/^IndentationError|^TabError/, "Line mundu spaces correct ga levu. `:` unna line kindha lines ki 4 spaces ivvandi."],
  [/^SyntaxError.*never closed/, "Bracket `(` or `[` open chesaru, kani close cheyaledu."],
  [/^SyntaxError.*unterminated string/, "Quote `\"` open chesaru, kani close cheyaledu."],
  [/^SyntaxError.*expected ':'/, "`if`, `for`, `while`, `def` line chivara `:` marchipoyaru."],
  [/^SyntaxError.*Maybe you meant '=='/, "Compare cheyadaniki `==` vadandi. `=` ante value pettadam."],
  [/^SyntaxError/, "Rayadam lo chinna tappu undi. Ee line lo quotes, brackets, `:` check cheyandi."],
  [/^NameError/, "Ee peru Python ki teliyadu. Spelling and capital letters check cheyandi. Text ayithe quotes pettandi."],
  [/^TypeError.*(concatenate|unsupported operand)/, "Text ni number tho kalapaleru. `int()` or `str()` tho marchandi."],
  [/^TypeError.*(positional argument|required)/, "Function ki ichina values count check cheyandi."],
  [/^TypeError/, "Ee pani ki type match avvaledu. `type()` tho check cheyandi."],
  [/^ValueError.*(int|float)/, "Aa text ni number ga marchaleru. Number matrame ivvandi."],
  [/^ValueError/, "Value sari ga ledu. Em pampisthunnaro `print` chesi chudandi."],
  [/^ZeroDivisionError/, "Zero tho divide cheyaleru. Mundu `if` tho check cheyandi."],
  [/^IndexError/, "List lo antha dooram items levu. Index 0 nunchi start avuthundi."],
  [/^KeyError/, "Dictionary lo ee key ledu. `.get()` vadi chudandi."],
  [/^AttributeError/, "Ee type ki aa method ledu. Spelling and type check cheyandi."],
  [/^FileNotFoundError/, "Aa peru tho file ledu. File peru check cheyandi."],
  [/^ModuleNotFoundError/, "Aa peru tho module dorakaledu. Spelling check cheyandi."],
  [/^RecursionError/, "Function tanani tane aagakunda pilusthundi. Aagadaniki oka `if` undali."],
];

/** A short Tenglish explanation of a Python error. */
export const hintFor = (error: PyError) => HINTS.find(([re]) => re.test(error.text))?.[1] ?? "Error last line ni chadavandi, tarvatha aa line lo check cheyandi.";

const squash = (s: string) =>
  s
    .toLowerCase()
    .split("\n")
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join("\n");
const NUMBER = /-?\d+(?:\.\d+)?/g;

/** Where `want` ends in `text` when searched from `from`, or -1. Numbers match by value, so 8 finds "8.0" but not "18". */
function find(text: string, want: string, from: number, margin = 0.0101) {
  let best = -1;
  for (const option of want.split("|").map(squash)) {
    let end = -1;
    if (/^-?\d+(\.\d+)?$/.test(option)) {
      NUMBER.lastIndex = from;
      for (let m = NUMBER.exec(text); m; m = NUMBER.exec(text)) {
        if (Math.abs(Number(m[0]) - Number(option)) < margin) {
          end = m.index + m[0].length;
          break;
        }
      }
    } else {
      const i = text.indexOf(option, from);
      if (i >= 0) end = i + option.length;
    }
    if (end >= 0 && (best < 0 || end < best)) best = end;
  }
  return best;
}

export const outputOf = (r: PyResult, kinds: OutPart[0][] = ["out"]) =>
  r.parts.filter(([k]) => kinds.includes(k)).map(([, t]) => t).join("");

/** What is wrong with this result, in Tenglish, or null when the test passes. */
export function problemWith(test: PyTest, r: PyResult): string | null {
  if (r.status === "error") return `Program error tho aagipoyindi: \`${r.error!.text}\`. ${hintFor(r.error!)}`;
  if (r.status === "timeout" || r.status === "limit") return "Program aagatledu. Loop eppudu aagalo check cheyandi.";
  if (r.status === "stopped") return "Check madhyalo aagipoyindi. Malli try cheyandi.";
  if (r.status === "input")
    return test.in ? "Mee program kavalasina daani kanna ekkuva sarlu `input()` adugutundi." : "Ee question ki `input()` avasaram ledu.";
  if (r.unset.length) return `\`${r.unset.join("`, `")}\` ane variable ni paina alage unchandi. Check lo daani value marchi chustham.`;
  const text = squash(outputOf(r));
  let at = 0;
  for (const want of test.out ?? []) {
    const end = find(text, want, at);
    if (end < 0) return text ? `Output lo \`${want.split("|")[0]}\` raavali.` : "Output em raaledu. `print()` marchipoyara?";
    at = end;
  }
  for (const want of test.has ?? []) if (find(text, want, 0) < 0) return `Output lo \`${want.split("|")[0]}\` raavali.`;
  for (const bad of test.no ?? []) if (find(text, bad, 0, 1e-9) >= 0) return `Output lo \`${bad.split("|")[0]}\` raakudadu.`;
  if (test.lines && text.split("\n").filter(Boolean).length < test.lines)
    return text ? `Output lo ${test.lines} lines raavali.` : "Output em raaledu. `print()` marchipoyara?";
  for (const [i, call] of (test.calls ?? []).entries()) {
    const c = r.calls?.[i] ?? r.calls?.at(-1);
    if (!c || !c.ok) {
      if (call[2]) return call[2];
      if (c?.failed) return `\`${call[0]}\` pani cheyaledu: \`${c.got}\``;
      return `\`${call[0]}\` ki \`${call[1]}\` raavali, kani \`${c?.got ?? "None"}\` vachindi.${c?.got === "None" ? " `return` marchipoyara?" : ""}`;
    }
  }
  return null;
}

export const sameText = (a: string, b: string) => squash(a).replace(/\s+/g, " ") === squash(b).replace(/\s+/g, " ");

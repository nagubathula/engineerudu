"use client";

import { useMemo, useState } from "react";
import { Check, X } from "lucide-react";
import { Inline } from "@/components/Inline";
import { highlightPython } from "@/components/pythonHighlight";
import type { QuizQuestion } from "@/lib/activities/types";
import { useSolved } from "@/lib/courseProgress";

/** The right option comes first in the data. This order looks random but is the same for everyone, on server and browser. */
function shuffled(question: QuizQuestion) {
  const score = (s: string) => {
    let h = 2166136261;
    for (const c of question.q + s) h = Math.imul(h ^ c.codePointAt(0)!, 16777619);
    h ^= h >>> 15;
    return Math.imul(h, 2246822519) >>> 0;
  };
  return [...(question.options ?? [])].sort((a, b) => score(a) - score(b));
}

const command = (s: string) =>
  s
    .trim()
    .replace(/^\$\s*/, "")
    .replace(/;$/, "")
    .replace(/\s+/g, " ")
    .toLowerCase();

type Reply = { ok: boolean; text: string };

/** A short self-check at the end of a day. */
export default function Quiz({
  courseId,
  id,
  questions,
  isPython,
}: {
  courseId: number;
  id: string;
  questions: QuizQuestion[];
  isPython: boolean;
}) {
  const { solved, save } = useSolved(courseId);
  const [replies, setReplies] = useState<Record<number, Reply>>({});
  const [round, setRound] = useState(0);
  const count = Object.keys(replies).length;
  const right = Object.values(replies).filter((r) => r.ok).length;

  const reply = (i: number, r: Reply) => {
    if (replies[i]) return;
    const next = { ...replies, [i]: r };
    setReplies(next);
    const score = Object.values(next).filter((x) => x.ok).length;
    if (score > (solved[id] ?? 0)) save(id, score);
  };

  return (
    <section id="quick-quiz" className="mt-14 scroll-mt-24 print:hidden">
      <h2 className="text-xl font-semibold text-zinc-900">Quick quiz</h2>
      <p className="mt-1 text-zinc-600">{questions.length} questions. Notes chudakunda try cheyandi.</p>
      <ol key={round} className="mt-5 flex flex-col gap-5">
        {questions.map((q, i) => (
          <Question key={i} number={i + 1} question={q} reply={replies[i]} onReply={(r) => reply(i, r)} isPython={isPython} />
        ))}
      </ol>
      {count === questions.length && (
        <div role="status" className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-brand-soft px-4 py-3.5">
          <p className="font-semibold text-zinc-900">
            {right}/{questions.length} correct.{" "}
            <span className="font-normal text-zinc-700">
              {right === questions.length ? "Ivvala topic baaga vachindi!" : "Tappu ayina question topic ni malli okka sari chadavandi."}
            </span>
          </p>
          <button
            onClick={() => {
              setReplies({});
              setRound((r) => r + 1);
            }}
            className="rounded-full border border-zinc-300 bg-white px-4 py-1.5 text-[13.5px] font-semibold text-zinc-800 hover:border-zinc-400"
          >
            Try again
          </button>
        </div>
      )}
    </section>
  );
}

function Question({
  number,
  question,
  reply,
  onReply,
  isPython,
}: {
  number: number;
  question: QuizQuestion;
  reply?: Reply;
  onReply: (r: Reply) => void;
  isPython: boolean;
}) {
  const options = useMemo(() => shuffled(question), [question]);
  const [typed, setTyped] = useState("");
  const answer = question.options?.[0] ?? question.accept![0];
  return (
    <li className="rounded-xl border border-zinc-200 bg-white p-4">
      <p className="text-zinc-900">
        {number}. <Inline text={question.q} />
      </p>
      {question.code && (
        <pre className="mt-3 overflow-x-auto rounded-lg bg-zinc-950 p-3.5 font-mono text-[13.5px] leading-[1.7] text-zinc-200">
          <code>{isPython ? highlightPython(question.code) : question.code}</code>
        </pre>
      )}
      {question.options ? (
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {options.map((o) => {
            const picked = reply?.text === o;
            const style = !reply
              ? "border-zinc-300 hover:border-brand hover:bg-brand-soft/50"
              : o === answer
                ? "border-brand bg-brand-soft text-zinc-900"
                : picked
                  ? "border-rose-300 bg-rose-50 text-rose-900"
                  : "border-zinc-200 text-zinc-500";
            return (
              <button
                key={o}
                onClick={() => onReply({ ok: o === answer, text: o })}
                disabled={!!reply}
                className={`flex min-h-11 items-center justify-between gap-2 rounded-lg border px-3.5 py-2 text-left text-[0.95em] leading-snug transition-colors ${style}`}
              >
                <span className="min-w-0 break-words">
                  <Inline text={o} />
                </span>
                {reply && o === answer && <Check className="w-4 h-4 shrink-0 text-brand-dark" strokeWidth={3} aria-label="Correct answer" />}
                {picked && !reply.ok && <X className="w-4 h-4 shrink-0" strokeWidth={3} aria-label="Your answer, wrong" />}
              </button>
            );
          })}
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (typed.trim()) onReply({ ok: question.accept!.some((a) => command(a) === command(typed)), text: typed });
          }}
          className="mt-3 flex gap-2"
        >
          <input
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            readOnly={!!reply}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            aria-label="Mee answer"
            placeholder="ikkada type cheyandi"
            className={`min-w-0 flex-1 rounded-lg border px-3 py-2 font-mono text-base outline-none focus:border-brand ${
              !reply ? "border-zinc-300" : reply.ok ? "border-brand bg-brand-soft" : "border-rose-300 bg-rose-50"
            }`}
          />
          {!reply && (
            <button type="submit" className="rounded-full bg-zinc-900 px-4 text-[13.5px] font-semibold text-white hover:bg-zinc-700">
              Check
            </button>
          )}
        </form>
      )}
      {reply && (
        <p className="mt-3 text-[0.95em] text-zinc-700" role="status">
          <strong className={`font-semibold ${reply.ok ? "text-brand-dark" : "text-rose-700"}`}>{reply.ok ? "Correct!" : "Kaadu."}</strong>{" "}
          {!reply.ok && !question.options && (
            <>
              Answer: <Inline text={`\`${answer}\``} />.{" "}
            </>
          )}
          <Inline text={question.why} />
        </p>
      )}
    </li>
  );
}

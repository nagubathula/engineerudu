"use client";

import React, { useState } from "react";
import { Check, ChevronDown, Copy, Info, Lightbulb, AlertTriangle, ArrowRightCircle } from "lucide-react";
import type { Block, ListItem } from "@/lib/markdown";
import { isRunnable } from "@/lib/sqlPlayground";
import { highlightSql } from "@/components/sqlHighlight";
import { highlightPython } from "@/components/pythonHighlight";
import SqlPlayground from "@/components/SqlPlayground";
import { Inline } from "@/components/Inline";
import PythonPlayground from "@/components/PythonPlayground";
import { PythonPractice, SqlPractice } from "@/components/Practice";

function CodeBlock({ code, lang }: { code: string; lang: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <div className="group my-6 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-sm print:border-zinc-300 print:bg-white">
      <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2 print:hidden">
        <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">{lang || "code"}</span>
        <button
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-brand-light" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13.5px] leading-[1.7] text-zinc-200 print:text-zinc-900">
        <code>{lang === "python" ? highlightPython(code) : highlightSql(code, lang)}</code>
      </pre>
    </div>
  );
}

function List({ items, ordered, nested = false }: { items: ListItem[]; ordered: boolean; nested?: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag
      className={`${nested ? "mt-2" : "my-5"} flex flex-col gap-2 pl-6 ${
        ordered ? "list-decimal marker:font-semibold marker:text-zinc-500" : "list-disc marker:text-brand"
      }`}
    >
      {items.map((it, i) => (
        <li key={i} className="pl-1.5">
          <Inline text={it.text} />
          {it.children.length > 0 && <List items={it.children} ordered={false} nested />}
        </li>
      ))}
    </Tag>
  );
}

function Callout({ lines }: { lines: string[] }) {
  const first = lines[0] ?? "";
  const kind = /\*\*(tip|note)/i.test(first)
    ? "tip"
    : /\*\*(caution|warning|important)/i.test(first)
      ? "warn"
      : /\*\*next/i.test(first)
        ? "next"
        : "info";
  const styles = {
    tip: { box: "border-emerald-200 bg-emerald-50/70", icon: <Lightbulb className="w-4 h-4 text-emerald-600" /> },
    warn: { box: "border-amber-200 bg-amber-50/80", icon: <AlertTriangle className="w-4 h-4 text-amber-600" /> },
    next: { box: "border-sky-200 bg-sky-50/70", icon: <ArrowRightCircle className="w-4 h-4 text-sky-600" /> },
    info: { box: "border-zinc-200 bg-zinc-50", icon: <Info className="w-4 h-4 text-zinc-500" /> },
  }[kind];
  return (
    <div className={`my-6 flex gap-3 rounded-xl border px-4 py-3.5 ${styles.box}`}>
      <span className="mt-[0.3em] flex-shrink-0">{styles.icon}</span>
      <div className="flex flex-col gap-1 text-zinc-700">
        {lines.map((l, i) => (
          <p key={i}>
            <Inline text={l} />
          </p>
        ))}
      </div>
    </div>
  );
}

/** Something to try before looking: an answer, or an interview question's reply. */
function Fold({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <details className="group/fold my-4 rounded-xl border border-zinc-200 bg-white">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 font-semibold text-zinc-900 hover:bg-zinc-50 [&::-webkit-details-marker]:hidden">
        <span>
          <Inline text={label} />
        </span>
        <ChevronDown className="w-4 h-4 flex-shrink-0 text-zinc-400 transition-transform group-open/fold:rotate-180" />
      </summary>
      <div className="border-t border-zinc-200 px-4 pb-2">{children}</div>
    </details>
  );
}

export function MarkdownBlocks({
  blocks,
  renderHeadingExtra,
}: {
  blocks: Block[];
  renderHeadingExtra?: (b: Extract<Block, { type: "heading" }>) => React.ReactNode;
}) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "heading": {
            if (b.level === 1)
              return (
                <div key={i} id={b.id} className="mt-16 first:mt-0 mb-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">Section</p>
                  <h1 className="mt-1 text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900">
                    <Inline text={b.text} />
                  </h1>
                </div>
              );
            if (b.level === 2)
              return (
                <div key={i} id={b.id} className="mt-14 mb-4 pt-8 border-t border-zinc-200 first:border-0 first:pt-0">
                  <h2 className="text-2xl md:text-[1.7rem] font-semibold tracking-tight text-zinc-900">
                    <Inline text={b.text} />
                  </h2>
                  {renderHeadingExtra?.(b)}
                </div>
              );
            if (b.level === 3)
              return (
                <h3 key={i} id={b.id} className="mt-10 mb-3 text-xl font-semibold text-zinc-900">
                  <Inline text={b.text} />
                </h3>
              );
            return (
              <h4 key={i} id={b.id} className="mt-8 mb-2 text-lg font-semibold text-zinc-900">
                <Inline text={b.text} />
              </h4>
            );
          }
          case "paragraph":
            return (
              <p key={i} className="my-4">
                <Inline text={b.text} />
              </p>
            );
          case "list":
            return <List key={i} items={b.items} ordered={b.ordered} />;
          case "code":
            return isRunnable(b.code, b.lang) ? (
              <SqlPlayground key={i} code={b.code} />
            ) : (
              <CodeBlock key={i} code={b.code} lang={b.lang} />
            );
          case "python":
            return <PythonPlayground key={i} code={b.code} made={b.made} expected={b.expected} failed={b.failed} />;
          case "practice":
            return <PythonPractice key={i} items={b.items} />;
          case "sqlPractice":
            return <SqlPractice key={i} items={b.items} />;
          case "fold":
            return (
              <Fold key={i} label={b.label}>
                <MarkdownBlocks blocks={b.blocks} />
              </Fold>
            );
          case "quote":
            return <Callout key={i} lines={b.lines} />;
          case "hr":
            return <hr key={i} className="my-10 border-zinc-200" />;
          case "table":
            return (
              <div key={i} className="my-6 overflow-x-auto rounded-xl border border-zinc-200 bg-white">
                <table className="w-full border-collapse text-left text-[0.92em]">
                  <thead className="bg-zinc-50">
                    <tr>
                      {b.headers.map((h, hi) => (
                        <th key={hi} className="border-b border-zinc-200 px-4 py-2.5 font-semibold text-zinc-800 whitespace-nowrap">
                          <Inline text={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, ri) => (
                      <tr key={ri} className="border-b border-zinc-100 last:border-0 even:bg-zinc-50/40">
                        {r.map((c, ci) => (
                          <td key={ci} className="px-4 py-2.5 align-top text-zinc-700">
                            <Inline text={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </>
  );
}

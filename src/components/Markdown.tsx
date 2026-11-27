"use client";

import React, { useState } from "react";
import { Check, Copy, Info, Lightbulb, AlertTriangle, ArrowRightCircle } from "lucide-react";
import type { Block, ListItem } from "@/lib/markdown";

// Inline formatting: **bold**, *italic*, `code`, [link](url)
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|\*[^*\s][^*]*\*)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (!p) return null;
        if (p.startsWith("**") && p.endsWith("**"))
          return (
            <strong key={i} className="font-semibold text-zinc-900">
              <Inline text={p.slice(2, -2)} />
            </strong>
          );
        if (p.startsWith("`") && p.endsWith("`"))
          return (
            <code
              key={i}
              className="rounded-md border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 font-mono text-[0.86em] text-emerald-700"
            >
              {p.slice(1, -1)}
            </code>
          );
        const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link)
          return (
            <a
              key={i}
              href={link[2]}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand-dark underline decoration-brand/30 underline-offset-[3px] hover:decoration-brand"
            >
              {link[1]}
            </a>
          );
        if (p.length > 2 && p.startsWith("*") && p.endsWith("*")) return <em key={i}>{p.slice(1, -1)}</em>;
        return <React.Fragment key={i}>{p}</React.Fragment>;
      })}
    </>
  );
}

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
        <code>{highlightSql(code, lang)}</code>
      </pre>
    </div>
  );
}

const SQL_KW =
  /\b(SELECT|FROM|WHERE|AND|OR|NOT|NULL|IS|IN|AS|ON|JOIN|LEFT|RIGHT|INNER|OUTER|FULL|CROSS|GROUP|BY|ORDER|HAVING|LIMIT|OFFSET|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|DROP|ALTER|ADD|COLUMN|PRIMARY|KEY|FOREIGN|REFERENCES|UNIQUE|CHECK|DEFAULT|INDEX|VIEW|DISTINCT|UNION|ALL|CASE|WHEN|THEN|ELSE|END|BETWEEN|LIKE|EXISTS|ASC|DESC|WITH|OVER|PARTITION|BEGIN|COMMIT|ROLLBACK|TRANSACTION|GRANT|REVOKE|TRUNCATE|RENAME|PROCEDURE|FUNCTION|TRIGGER|RETURNS|DECLARE|IF|INT|INTEGER|VARCHAR|CHAR|TEXT|DATE|DECIMAL|BOOLEAN|FLOAT|TIMESTAMP|AUTO_INCREMENT|CONSTRAINT|CASCADE|COUNT|SUM|AVG|MIN|MAX|ROUND|COALESCE)\b/gi;

function highlightSql(code: string, lang: string): React.ReactNode {
  if (lang && lang.toLowerCase() !== "sql") return code;
  return code.split("\n").map((line, li) => {
    const commentAt = line.indexOf("--");
    const body = commentAt >= 0 ? line.slice(0, commentAt) : line;
    const comment = commentAt >= 0 ? line.slice(commentAt) : "";
    const tokens = body.split(/('[^']*'|\b\d+(?:\.\d+)?\b)/g);
    return (
      <React.Fragment key={li}>
        {tokens.map((t, ti) => {
          if (t.startsWith("'")) return <span key={ti} className="text-amber-300">{t}</span>;
          if (/^\d/.test(t)) return <span key={ti} className="text-sky-300">{t}</span>;
          const pieces = t.split(SQL_KW);
          return pieces.map((pc, pi) =>
            pi % 2 === 1 ? (
              <span key={`${ti}-${pi}`} className="text-brand-light">{pc}</span>
            ) : (
              <React.Fragment key={`${ti}-${pi}`}>{pc}</React.Fragment>
            )
          );
        })}
        {comment && <span className="text-zinc-500 italic">{comment}</span>}
        {li < code.split("\n").length - 1 ? "\n" : null}
      </React.Fragment>
    );
  });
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
                <div key={i} id={b.id} className="scroll-mt-24 mt-16 first:mt-0 mb-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">Section</p>
                  <h1 className="mt-1 text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900">
                    <Inline text={b.text} />
                  </h1>
                </div>
              );
            if (b.level === 2)
              return (
                <div key={i} id={b.id} className="scroll-mt-24 mt-14 mb-4 pt-8 border-t border-zinc-200 first:border-0 first:pt-0">
                  <h2 className="text-2xl md:text-[1.7rem] font-semibold tracking-tight text-zinc-900">
                    <Inline text={b.text} />
                  </h2>
                  {renderHeadingExtra?.(b)}
                </div>
              );
            if (b.level === 3)
              return (
                <h3 key={i} id={b.id} className="scroll-mt-24 mt-10 mb-3 text-xl font-semibold text-zinc-900">
                  <Inline text={b.text} />
                </h3>
              );
            return (
              <h4 key={i} id={b.id} className="scroll-mt-24 mt-8 mb-2 text-lg font-semibold text-zinc-900">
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
            return <CodeBlock key={i} code={b.code} lang={b.lang} />;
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

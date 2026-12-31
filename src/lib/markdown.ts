// Small, dependency-free markdown parser for course content.
// Supports: headings, paragraphs, ordered/unordered (nested) lists,
// fenced code, tables, blockquotes and horizontal rules.

import type { PracticeItem, SqlTask } from "@/lib/activities/types";

export type ListItem = { text: string; children: ListItem[] };

export type Block =
  | { type: "heading"; level: 1 | 2 | 3 | 4; text: string; id: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; items: ListItem[] }
  | { type: "code"; lang: string; code: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "quote"; lines: string[] }
  | { type: "hr" }
  // Added by courseContent.ts, not by the parser
  | { type: "python"; code: string; made: number; expected?: string; failed?: boolean }
  | { type: "fold"; label: string; blocks: Block[] }
  | { type: "practice"; items: PracticeItem[] }
  | { type: "sqlPractice"; items: SqlTask[] };

export type OutlineItem = { id: string; title: string; level: number };

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[*`_]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 60);
}

const LIST_RE = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;
const isTableSep = (l: string) => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(l);
const splitRow = (l: string) =>
  l
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());

export function parseMarkdown(src: string): Block[] {
  const lines = src.replace(/\r\n?/g, "\n").split("\n");
  const blocks: Block[] = [];
  const used = new Map<string, number>();
  let i = 0;

  const makeId = (text: string) => {
    const base = slugify(text) || "section";
    const n = used.get(base) ?? 0;
    used.set(base, n + 1);
    return n === 0 ? base : `${base}-${n}`;
  };

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code
    const fence = trimmed.match(/^```\s*([\w+-]*)/);
    if (fence) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) code.push(lines[i++]);
      i++; // closing fence
      blocks.push({ type: "code", lang: fence[1] || "", code: code.join("\n") });
      continue;
    }

    // Heading
    const h = trimmed.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      const text = h[2].replace(/\s*#+\s*$/, "");
      blocks.push({ type: "heading", level: h[1].length as 1 | 2 | 3 | 4, text, id: makeId(text) });
      i++;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push({ type: "hr" });
      i++;
      continue;
    }

    // Table
    if (trimmed.includes("|") && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      const headers = splitRow(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes("|") && lines[i].trim()) rows.push(splitRow(lines[i++]));
      blocks.push({ type: "table", headers, rows });
      continue;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const q: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) q.push(lines[i++].trim().replace(/^>\s?/, ""));
      blocks.push({ type: "quote", lines: q.filter((l, idx) => l || idx < q.length - 1) });
      continue;
    }

    // List (with nesting by indentation)
    const lm = line.match(LIST_RE);
    if (lm) {
      const ordered = /\d/.test(lm[2]);
      const root: ListItem[] = [];
      const baseIndent = lm[1].length;
      let last: ListItem | null = null;
      while (i < lines.length) {
        const m = lines[i].match(LIST_RE);
        if (!m) {
          // continuation line of previous item
          const t = lines[i].trim();
          if (t && last && /^\s+/.test(lines[i]) && !t.startsWith("```")) {
            last.text += " " + t;
            i++;
            continue;
          }
          break;
        }
        const item: ListItem = { text: m[3], children: [] };
        if (m[1].length > baseIndent && last) last.children.push(item);
        else {
          root.push(item);
          last = item;
        }
        i++;
      }
      blocks.push({ type: "list", ordered, items: root });
      continue;
    }

    // Paragraph: gather until a blank line or another block starts
    const para: string[] = [trimmed];
    i++;
    while (i < lines.length) {
      const t = lines[i].trim();
      if (!t || /^(#{1,4}\s|```|>|\|)/.test(t) || LIST_RE.test(lines[i])) break;
      para.push(t);
      i++;
    }
    blocks.push({ type: "paragraph", text: para.join(" ") });
  }

  return blocks;
}

export function buildOutline(blocks: Block[]): OutlineItem[] {
  return blocks
    .filter((b): b is Extract<Block, { type: "heading" }> => b.type === "heading" && b.level <= 3)
    .map((b) => ({ id: b.id, title: b.text.replace(/\*\*/g, ""), level: b.level }));
}

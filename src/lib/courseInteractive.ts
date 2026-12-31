import type { PracticeItem, PyTask, SqlTask } from "@/lib/activities/types";
import type { Block } from "@/lib/markdown";
import type { FileMaker } from "@/lib/pythonRunner";
import { isRunnable } from "@/lib/sqlPlayground";

type Heading = Extract<Block, { type: "heading" }>;
type Code = Extract<Block, { type: "code" }>;

const FILE_RE = /["']([\w-]+\.(?:txt|csv|json|py|log))["']/g;
const WRITES_RE = /open\([^)]*["'][wa]["']|\.write_text\(/;

/** An example that writes files, so a later example that reads them can be run on its own. */
function makerOf(b: Block): FileMaker | null {
  if (b.type !== "code") return null;
  if (b.lang === "json" && b.code.trim().startsWith("["))
    return { code: `open("questions.json", "w", encoding="utf-8").write(${JSON.stringify(b.code)})`, files: ["questions.json"] };
  if (b.lang !== "python" || !WRITES_RE.test(b.code) || /\binput\(/.test(b.code)) return null;
  return { code: b.code, files: [...new Set([...b.code.matchAll(FILE_RE)].map((m) => m[1]))] };
}
export const fileMakers = (blocks: Block[]) => blocks.map(makerOf).filter((m) => m !== null);

/**
 * Joins each Python example with the output or error written under it. `made` counts the file makers
 * before the example, starting from those of earlier days.
 */
function joinOutputs(blocks: Block[], made: number): Block[] {
  const out: Block[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const before = made;
    if (makerOf(b)) made++;
    if (b.type !== "code" || b.lang !== "python") {
      out.push(b);
      continue;
    }
    const next = blocks[i + 1];
    const has = next?.type === "code" && (next.lang === "output" || next.lang === "error");
    out.push({ type: "python", code: b.code, made: before, ...(has ? { expected: next.code, failed: next.lang === "error" } : {}) });
    if (has) i++;
  }
  return out;
}

/** Code under "# 2" or "**Answer 2:**" is the answer to question 2. */
function answersIn(blocks: Block[]) {
  const answers = new Map<number, string>();
  let named = 0;
  for (const b of blocks) {
    if (b.type === "paragraph") named = Number(b.text.match(/^\*\*Answer (\d+)/)?.[1] ?? 0);
    if (b.type !== "python") continue;
    const parts = b.code.split(/^# (\d+)$/m);
    if (parts.length > 1) for (let i = 1; i < parts.length; i += 2) answers.set(Number(parts[i]), parts[i + 1].trim());
    else if (named) answers.set(named, b.code);
  }
  return answers;
}

const isEnd = (b: Block) => b.type === "paragraph" && /^\*\*Ivvala ayipoyindi/.test(b.text);
const isAnswer = (b: Block) => b.type === "paragraph" && /^\*\*(Answers?|Solutions?|Homework \d+ — (Sample )?(Answer|Commands|Final File)|Homework 4 — Sample Recovery)\b/.test(b.text);

function toItem(task: PyTask, id: string, label: string, q: string, a: string): PracticeItem {
  return { ...task, id, label, q: task.q ?? q, a: task.a ?? a };
}

/** Replaces the practice list with question cards, and folds the written answers away. */
function pythonPractice(blocks: Block[], slug: string, tasks: PyTask[]): Block[] {
  const out: Block[] = [];
  for (let i = 0; i < blocks.length; ) {
    const h = blocks[i++];
    out.push(h);
    if (h.type !== "heading") continue;
    const start = i;
    while (i < blocks.length && blocks[i].type !== "heading" && !isEnd(blocks[i])) i++;
    const section = blocks.slice(start, i);
    const under = tasks.find((t) => t.under && h.text.includes(t.under));

    if (under) {
      const at = section.findIndex((b) => b.type === "python");
      const code = section[at];
      const n = tasks.indexOf(under) + 1;
      out.push(...section.slice(0, at), {
        type: "practice",
        items: [toItem(under, `${slug}:${n}`, "Mee turn", "", code?.type === "python" ? code.code : "")],
      });
      const rest = section.slice(at);
      const tail = rest.findIndex((b) => b.type === "quote" || b.type === "hr");
      const answer = tail < 0 ? rest : rest.slice(0, tail);
      out.push({ type: "fold", label: "Answer and explanation", blocks: answer }, ...(tail < 0 ? [] : rest.slice(tail)));
    } else if (/^Day \d+ Practice$/.test(h.text)) {
      const mine = tasks.filter((t) => !t.under);
      const questions = section.flatMap((b) => (b.type === "list" && b.ordered ? b.items.map((it) => it.text) : []));
      const answers = answersIn(section);
      out.push({
        type: "practice",
        items: mine.map((t, k) => {
          const n = t.n ?? k + 1;
          return toItem(t, `${slug}:${n}`, `Question ${n}`, questions[n - 1] ?? "", answers.get(n) ?? "");
        }),
      });
      const written = section.filter((b) => !(b.type === "list" && b.ordered) && !(b.type === "paragraph" && /^\*\*Extra practice/.test(b.text)));
      out.push({ type: "fold", label: "Anni answers, explanation tho", blocks: written });
    } else out.push(...section);
  }
  return out;
}

/** Homework queries that can be checked: "-- 2" above a single SELECT answers question 2. */
function sqlAnswers(blocks: Block[]) {
  const found = new Map<number, string>();
  for (const b of blocks) {
    if (b.type !== "code" || !isRunnable(b.code, b.lang)) continue;
    const parts = b.code.split(/^-- (\d+)(?=[.:]|\s*$)[^\n]*$/m);
    for (let i = 1; i < parts.length; i += 2) {
      const query = parts[i + 1].trim();
      const bare = query.replace(/--[^\n]*/g, "").trim();
      if (/^(SELECT|WITH)\b/i.test(bare) && bare.replace(/;\s*$/, "").indexOf(";") < 0) found.set(Number(parts[i]), query);
    }
  }
  return found;
}

/** Folds answers away, and gives SQL homework an editor for each question. */
function foldAnswers(blocks: Block[], slug: string): Block[] {
  const out: Block[] = [];
  let homework = -1; // where the homework list sits in `out`
  const addTasks = (solutions: Block[]) => {
    const list = out[homework];
    const answers = sqlAnswers(solutions);
    if (list?.type !== "list" || !answers.size) return;
    const items: SqlTask[] = list.items.map((it, k) => ({
      id: `${slug}:${k + 1}`,
      label: `Homework ${k + 1}`,
      q: [it.text, ...it.children.map((c) => c.text)].join(" · "),
      solution: answers.get(k + 1),
    }));
    out[homework] = { type: "sqlPractice", items };
    homework = -1;
  };
  for (let i = 0; i < blocks.length; ) {
    const b = blocks[i++];
    const isSolutions = b.type === "heading" && /^(Homework|Capstone) Solutions/.test(b.text);
    if (isSolutions || isAnswer(b)) {
      // "**Answers:** 1. ... 2. ..." keeps its answers in the same paragraph
      const inline = b.type === "paragraph" && /:\*\*\s+\S/.test(b.text);
      const start = i;
      while (
        i < blocks.length &&
        !isEnd(blocks[i]) &&
        !isAnswer(blocks[i]) &&
        !inline &&
        blocks[i].type !== "hr" &&
        !(blocks[i].type === "heading" && (blocks[i] as Heading).level <= 3)
      )
        i++;
      const answer = blocks.slice(start, i);
      if (!inline && !(b.type === "heading" && b.text.startsWith("Capstone"))) addTasks(answer);
      if (isSolutions) out.push(b);
      const label = b.type === "paragraph" ? b.text.match(/^\*\*([^*]+?):?\*\*/)![1] : "Solutions";
      out.push({
        type: "fold",
        label: `${label} chudandi`,
        blocks: inline && b.type === "paragraph" ? [{ type: "paragraph", text: b.text.replace(/^\*\*[^*]+\*\*\s*/, "") }] : answer,
      });
      continue;
    }
    // Interview questions become flash cards
    const card = b.type === "paragraph" ? b.text.match(/^\*\*(Q\d+\. [^*]+)\*\*\s+([\s\S]+)$/) : null;
    if (card) {
      const more: Block[] = [];
      while (i < blocks.length && blocks[i].type === "code") more.push(blocks[i++] as Code);
      out.push({ type: "fold", label: card[1], blocks: [{ type: "paragraph", text: card[2] }, ...more] });
      continue;
    }
    if (b.type === "list" && b.ordered) {
      const before = blocks.slice(0, i - 1).findLast((x) => x.type === "heading") as Heading | undefined;
      if (before && /^Day \d+ Homework/.test(before.text)) homework = out.length;
    }
    out.push(b);
  }
  return out;
}

/** Turns a plain lesson into one students can run, answer and check. */
export function interactive(blocks: Block[], slug: string, made: number, tasks?: PyTask[]): Block[] {
  const joined = joinOutputs(blocks, made);
  return foldAnswers(tasks ? pythonPractice(joined, slug, tasks) : joined, slug);
}

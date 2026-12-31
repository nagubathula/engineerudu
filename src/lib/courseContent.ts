import { readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import { coursesData, type Course } from "@/lib/coursesData";
import { parseMarkdown, type Block } from "@/lib/markdown";
import { isRunnable } from "@/lib/sqlPlayground";
import { activities } from "@/lib/activities";
import type { QuizQuestion } from "@/lib/activities/types";
import { fileMakers, interactive } from "@/lib/courseInteractive";
import type { FileMaker } from "@/lib/pythonRunner";

/** One day of a course, as shown in menus. */
export type DayLink = {
  slug: string; // "day-12"
  num: string;
  title: string;
  /** Key used for saved progress in the browser. Don't change how it is made, or students lose their ticks. */
  doneId: string;
};
export type Phase = { title: string; days: DayLink[] };
export type Day = DayLink & { phase: string; blocks: Block[]; setupSql: string[]; makers: FileMaker[]; quiz: QuizQuestion[] };
export type CourseContent = { course: Course; intro: Block[]; phases: Phase[]; days: Day[] };

const DAY_RE = /^day\s*(\d+)\s*[—–:-]?\s*(.*)$/i;
const FINAL_DAY_RE = /^(.*?)\s*[—–-]\s*day\s*(\d+)\s*:?\s*(.*)$/i;
const CREATES_RE = /\bCREATE\s+(?:TEMP(?:ORARY)?\s+)?(?:TABLE|VIEW)\b/i;
const plain = (s: string) => s.replace(/\*\*/g, "").trim();

/**
 * Splits a course's markdown file into days. A day starts at "## Day 3 — Topic", or at an H1 that
 * names a day ("# FINAL DAY — Day 30: Capstone"). Other H1s are phases.
 */
export const getCourseContent = cache(async (id: string): Promise<CourseContent | null> => {
  const course = coursesData.find((c) => String(c.id) === id);
  if (!course) return null;
  const lesson = course.modules[0].lessons[0];
  const source = lesson.overviewUrl
    ? await readFile(path.join(process.cwd(), "public", lesson.overviewUrl), "utf8")
    : lesson.overview;

  const intro: Block[] = [];
  const days: Day[] = [];
  let phase = "";
  let day: Day | null = null;
  let needsKey = false;

  const blocks = parseMarkdown(source);
  for (const b of blocks.slice(blocks[0]?.type === "heading" ? 1 : 0)) {
    if (b.type === "heading" && b.level <= 2) {
      const text = plain(b.text);
      const finalDay = b.level === 1 ? text.match(FINAL_DAY_RE) : null;
      const m = b.level === 2 ? text.match(DAY_RE) : null;
      if (b.level === 1) {
        phase = finalDay ? finalDay[1] : text;
        day = null;
      }
      const found = finalDay ? { num: finalDay[2], title: finalDay[3] } : m ? { num: m[1], title: m[2] } : null;
      if (found) {
        day = { slug: `day-${found.num}`, num: found.num, title: found.title || text, doneId: b.id, phase, blocks: [], setupSql: [], makers: [], quiz: [] };
        days.push(day);
        needsKey = !!finalDay;
      }
      if (found || b.level === 1) continue;
      // Progress for a day named in an H1 has always been saved under its first H2
      if (day && needsKey) {
        day.doneId = b.id;
        needsKey = false;
      }
    }
    if (day) day.blocks.push(b);
    else if (!days.length) intro.push(b);
  }

  // The file separates days with a rule; on its own page a day doesn't need it
  for (const d of days) while (d.blocks.at(-1)?.type === "hr") d.blocks.pop();

  const phases: Phase[] = [];
  for (const { slug, num, title, doneId, phase: name } of days) {
    if (phases.at(-1)?.title !== name) phases.push({ title: name, days: [] });
    phases.at(-1)!.days.push({ slug, num, title, doneId });
  }

  // An SQL example may need a table that an example from an earlier day creates
  const setup: string[] = [];
  for (const d of days) {
    d.setupSql = [...setup];
    for (const b of d.blocks)
      if (b.type === "code" && CREATES_RE.test(b.code) && isRunnable(b.code, b.lang)) setup.push(b.code);
  }

  // Last, because everything above reads the plain lesson
  const extra = activities[id];
  const makers: FileMaker[] = [];
  for (const d of days) {
    const made = makers.length;
    makers.push(...fileMakers(d.blocks));
    // Only send a day the files its own code mentions
    const text = d.blocks.map((b) => (b.type === "code" ? b.code : "")).join("\n");
    d.makers = makers.map((m) => (m.files.some((f) => text.includes(f.replace(/\.py$/, ""))) ? m : { code: "", files: [] }));
    d.quiz = extra?.quiz[d.num] ?? [];
    d.blocks = interactive(d.blocks, d.slug, made, extra?.tasks?.[d.num]);
  }

  return { course, intro, phases, days };
});

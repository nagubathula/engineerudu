/** One check of a student's Python answer. Every part that is given must hold. */
export type PyTest = {
  /** What the student's program reads with input(), in order. */
  in?: string[];
  /** Values to give top-level variables, as Python expressions. Replaces the first assignment of each name. */
  set?: Record<string, string>;
  /** Files that exist before the program runs. */
  files?: Record<string, string>;
  /** Text or numbers the output must contain, in this order. "a|b" accepts either. */
  out?: string[];
  /** Like `out`, in any order. */
  has?: string[];
  /** Text or numbers the output must not contain. */
  no?: string[];
  /** The least number of lines the output must have. */
  lines?: number;
  /** Python that runs after the student's code, for example to make an object. */
  after?: string;
  /** [expression, expected value, message shown when it differs] */
  calls?: [string, string, string?][];
};

export type PyTask = {
  /** Which numbered question of the lesson's practice section this is. */
  n?: number;
  /** Put the task under the heading that contains this text instead (revision days). */
  under?: string;
  /** Question text. Taken from the lesson when missing. */
  q?: string;
  /** Extra help: names to use, wording to print. */
  note?: string;
  starter?: string;
  /** Answer code. Taken from the lesson when missing. */
  a?: string;
  /** "Guess the output" question: the output to type. */
  predict?: string;
  /** Code patterns that must / must not be used: [regular expression, message]. */
  need?: [string, string][];
  ban?: [string, string][];
  tests?: PyTest[];
};

/** A practice question as the page shows it. */
export type PracticeItem = PyTask & { id: string; label: string; q: string; a: string };

export type QuizQuestion = {
  q: string;
  code?: string;
  /** Multiple choice: the first option is the right one. The page shows them in a fixed shuffled order. */
  options?: string[];
  /** Typed answer instead: every spelling that counts as right. */
  accept?: string[];
  why: string;
};

export type SqlTask = { id: string; label: string; q: string; solution?: string };

export type CourseActivities = {
  quiz: Record<string, QuizQuestion[]>;
  tasks?: Record<string, PyTask[]>;
};

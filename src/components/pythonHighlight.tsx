import React from "react";

// Strings and comments come first so keywords and digits inside them stay uncoloured.
const TOKENS =
  /([fr]?"(?:[^"\\\n]|\\.)*"|[fr]?'(?:[^'\\\n]|\\.)*'|#[^\n]*|\b\d+(?:\.\d+)?\b|\b(?:False|None|True|and|as|assert|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|not|or|pass|raise|return|try|while|with|yield)\b)/g;

/** Lightweight Python syntax colouring for code blocks (keywords, strings, numbers, comments). */
export function highlightPython(code: string): React.ReactNode {
  return code.split(TOKENS).map((t, i) => {
    if (i % 2 === 0) return <React.Fragment key={i}>{t}</React.Fragment>;
    const cls = t.startsWith("#")
      ? "text-zinc-500 italic"
      : /["']$/.test(t)
        ? "text-amber-300"
        : /^\d/.test(t)
          ? "text-sky-300"
          : "text-brand-light";
    return (
      <span key={i} className={cls}>
        {t}
      </span>
    );
  });
}

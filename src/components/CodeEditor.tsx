"use client";

import { useRef } from "react";
import { highlightPython } from "@/components/pythonHighlight";

/** A small Python editor: a transparent textarea over the highlighted code. */
export default function CodeEditor({
  value,
  onChange,
  onRun,
  minLines = 1,
  label = "Python editor. Press Ctrl+Enter to run.",
}: {
  value: string;
  onChange: (value: string) => void;
  onRun: () => void;
  minLines?: number;
  label?: string;
}) {
  const area = useRef<HTMLTextAreaElement>(null);

  const insert = (text: string) => {
    const el = area.current!;
    const { selectionStart: s, selectionEnd: e } = el;
    onChange(value.slice(0, s) + text + value.slice(e));
    requestAnimationFrame(() => {
      el.selectionStart = el.selectionEnd = s + text.length;
    });
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      onRun();
    } else if (e.key === "Enter" && !e.shiftKey) {
      // Keep the indent, and go one level in after a line that ends with ":"
      const line = value.slice(0, e.currentTarget.selectionStart).split("\n").at(-1)!;
      const indent = line.match(/^ */)![0] + (/:\s*(#.*)?$/.test(line) ? "    " : "");
      if (!indent) return;
      e.preventDefault();
      insert("\n" + indent);
    } else if (e.key === "Tab" && !e.shiftKey) {
      e.preventDefault();
      insert("    ");
    }
  };

  return (
    <div className="overflow-x-auto thin-scrollbar">
      <div className="relative w-max min-w-full">
        <pre
          aria-hidden="true"
          style={{ minHeight: `calc(${minLines} * 1.7em + 2rem)` }}
          className="p-4 font-mono text-[13.5px] leading-[1.7] text-zinc-200 whitespace-pre print:text-zinc-900"
        >
          <code>{highlightPython(!value || value.endsWith("\n") ? value + " " : value)}</code>
        </pre>
        <textarea
          ref={area}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          wrap="off"
          aria-label={label}
          className="absolute inset-0 h-full w-full resize-none overflow-hidden bg-transparent p-4 font-mono text-[13.5px] leading-[1.7] whitespace-pre text-transparent caret-white outline-none selection:bg-white/25 print:hidden"
        />
      </div>
    </div>
  );
}

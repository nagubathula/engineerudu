import React from "react";

const SQL_KW =
  /\b(SELECT|FROM|WHERE|AND|OR|NOT|NULL|IS|IN|AS|ON|JOIN|LEFT|RIGHT|INNER|OUTER|FULL|CROSS|GROUP|BY|ORDER|HAVING|LIMIT|OFFSET|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|DROP|ALTER|ADD|COLUMN|PRIMARY|KEY|FOREIGN|REFERENCES|UNIQUE|CHECK|DEFAULT|INDEX|VIEW|DISTINCT|UNION|ALL|CASE|WHEN|THEN|ELSE|END|BETWEEN|LIKE|EXISTS|ASC|DESC|WITH|OVER|PARTITION|BEGIN|COMMIT|ROLLBACK|TRANSACTION|GRANT|REVOKE|TRUNCATE|RENAME|PROCEDURE|FUNCTION|TRIGGER|RETURNS|DECLARE|IF|INT|INTEGER|VARCHAR|CHAR|TEXT|DATE|DECIMAL|BOOLEAN|FLOAT|TIMESTAMP|AUTO_INCREMENT|CONSTRAINT|CASCADE|COUNT|SUM|AVG|MIN|MAX|ROUND|COALESCE)\b/gi;

/** Lightweight SQL syntax colouring for code blocks (keywords, strings, numbers, comments). */
export function highlightSql(code: string, lang: string): React.ReactNode {
  if (lang && lang.toLowerCase() !== "sql") return code;
  const lines = code.split("\n");
  return lines.map((line, li) => {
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
        {li < lines.length - 1 ? "\n" : null}
      </React.Fragment>
    );
  });
}

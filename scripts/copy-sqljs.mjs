// Copies the sql.js browser build (SQLite compiled to WebAssembly) into public/sql
// so the course SQL playground can load it at runtime. Runs on postinstall.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const from = join(root, "node_modules", "sql.js", "dist");
const to = join(root, "public", "sql");

mkdirSync(to, { recursive: true });
for (const f of ["sql-wasm-browser.js", "sql-wasm-browser.wasm"]) {
  copyFileSync(join(from, f), join(to, f));
}
console.log("sql.js copied to public/sql");

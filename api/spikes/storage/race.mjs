// "Two saves at the same time": save 20 different words at once and count how many are left.
// Part 1: inside one process (like two HTTP requests in one API server).
// Part 2: in 4 processes at the same time (like two API servers on the same file).
import { rmSync, mkdirSync } from "node:fs";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { TMP_DIR } from "./paths.mjs";
import * as json from "./json-spike.mjs";
import * as jsonl from "./jsonl-spike.mjs";
import * as sqlite from "./sqlite-spike.mjs";

const run = promisify(execFile);
const ids = (prefix, n) => Array.from({ length: n }, (_, i) => `${prefix}-${String(i + 1).padStart(3, "0")}`);
const reset = () => { rmSync(TMP_DIR, { recursive: true, force: true }); mkdirSync(TMP_DIR); };
const count = async (name) => {
  if (name === "sqlite") { const db = sqlite.open(); const n = sqlite.getRatings(db).length; db.close(); return n; }
  return Object.keys(await (name === "json" ? json : jsonl).getRatings()).length;
};

// A child process saves its words one after another.
if (process.argv[2] === "child") {
  const [, , , name, prefix] = process.argv;
  const words = ids(prefix, 25);
  if (name === "sqlite") { const db = sqlite.open(); for (const w of words) sqlite.saveRating(db, w, "HARD"); db.close(); }
  else { const mod = name === "json" ? json : jsonl; for (const w of words) await mod.saveRating(w, "HARD"); }
  process.exit(0);
}

console.log("Part 1: 20 saves at once in one process (expected: 20)");
for (const name of ["json", "jsonl"]) {
  reset();
  const mod = name === "json" ? json : jsonl;
  await Promise.all(ids("fi", 20).map((w) => mod.saveRating(w, "HARD")));
  console.log(`  ${name.padEnd(6)} ${await count(name)} of 20`);
}
reset();
{ const db = sqlite.open(); ids("fi", 20).forEach((w) => sqlite.saveRating(db, w, "HARD")); db.close(); }
console.log(`  sqlite ${await count("sqlite")} of 20  (better-sqlite3 is synchronous, so the saves cannot overlap)`);

console.log("Part 2: 4 processes save 25 words each at the same time (expected: 100)");
for (const name of ["json", "jsonl", "sqlite"]) {
  reset();
  if (name === "sqlite") sqlite.open().close(); // create the table before the children start
  const results = await Promise.allSettled(["a", "b", "c", "d"].map((p) => run(process.execPath, ["race.mjs", "child", name, p])));
  const failed = results.filter((r) => r.status === "rejected").length;
  console.log(`  ${name.padEnd(6)} ${await count(name)} of 100${failed ? `  (${failed} process(es) crashed)` : ""}`);
}
reset();

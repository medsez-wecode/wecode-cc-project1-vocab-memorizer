// Option B: JSON Lines, append-only. Every line is one rating; for a word, the last line wins (BR03).
// Saving the same difficulty again does not add a line (BR04).
import { readFile, appendFile } from "node:fs/promises";
import { join } from "node:path";
import { TMP_DIR } from "./paths.mjs";

export const FILE = join(TMP_DIR, "ratings.jsonl");

async function readText() {
  try {
    return await readFile(FILE, "utf8");
  } catch (err) {
    if (err.code === "ENOENT") return ""; // no file yet = no ratings
    throw err;
  }
}

function parse(text) {
  const all = {};
  for (const line of text.split("\n")) {
    if (!line.trim()) continue;
    try {
      const r = JSON.parse(line);
      all[r.wordId] = r; // a later line replaces an earlier one
    } catch {
      // half a line after a crash: skip it
    }
  }
  return all;
}

export async function getRatings() {
  return parse(await readText());
}

// Returns true if a line was added, false if the rating was already the same.
export async function saveRating(wordId, difficulty) {
  const text = await readText();
  if (parse(text)[wordId]?.difficulty === difficulty) return false;
  const rating = { wordId, difficulty, ratedAt: new Date().toISOString() };
  // After a crash the file can end with half a line. Start on a new line, or our line is glued to it and lost.
  const start = text && !text.endsWith("\n") ? "\n" : "";
  await appendFile(FILE, start + JSON.stringify(rating) + "\n");
  return true;
}

if (process.argv[1]?.endsWith("jsonl-spike.mjs")) {
  const cmd = process.argv[2];
  if (cmd === "save") {
    const added = await saveRating("fi-001", "EASY");
    console.log(`jsonl saved (${added ? "line added" : "same value, skipped"}):`, (await getRatings())["fi-001"]);
  } else if (cmd === "read") {
    console.log("jsonl read after restart:", (await getRatings())["fi-001"]);
  } else {
    console.log("usage: node jsonl-spike.mjs save|read");
  }
}

// Option A: one JSON file with an object: { "<wordId>": rating }.
// Step 1: `node json-spike.mjs save`, step 2+3: `node json-spike.mjs read` (a new process = a restart).
import { readFile, writeFile, rename } from "node:fs/promises";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { TMP_DIR } from "./paths.mjs";

export const FILE = join(TMP_DIR, "ratings.json");

export async function getRatings() {
  try {
    return JSON.parse(await readFile(FILE, "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") return {}; // no file yet = no ratings
    throw err;
  }
}

export async function saveRating(wordId, difficulty) {
  const all = await getRatings(); // read ...
  all[wordId] = { wordId, difficulty, ratedAt: new Date().toISOString() }; // ... change ...
  const tmp = `${FILE}.${process.pid}.${randomUUID()}.tmp`; // unique: two saves must not share one temp file
  await writeFile(tmp, JSON.stringify(all, null, 2)); // ... write a temporary file ...
  await rename(tmp, FILE); // ... and swap it in one step, so a crash never leaves half a file
}

if (process.argv[1]?.endsWith("json-spike.mjs")) {
  const cmd = process.argv[2];
  if (cmd === "save") {
    await saveRating("fi-001", "EASY");
    console.log("json  saved:", (await getRatings())["fi-001"]);
  } else if (cmd === "read") {
    console.log("json  read after restart:", (await getRatings())["fi-001"]);
  } else {
    console.log("usage: node json-spike.mjs save|read");
  }
}

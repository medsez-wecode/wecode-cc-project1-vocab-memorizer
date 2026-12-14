// Option C: SQLite with better-sqlite3. One table, wordId is the primary key, save = upsert.
import Database from "better-sqlite3";
import { join } from "node:path";
import { TMP_DIR } from "./paths.mjs";

export const FILE = join(TMP_DIR, "ratings.db");

export function open(file = FILE) {
  const db = new Database(file);
  db.pragma("busy_timeout = 5000"); // wait for a lock instead of failing at once
  db.exec(`
    CREATE TABLE IF NOT EXISTS ratings (
      word_id    TEXT PRIMARY KEY,
      difficulty TEXT NOT NULL CHECK (difficulty IN ('EASY', 'MEDIUM', 'HARD')),
      rated_at   TEXT NOT NULL
    )
  `);
  return db;
}

export function saveRating(db, wordId, difficulty) {
  db.prepare(`
    INSERT INTO ratings (word_id, difficulty, rated_at) VALUES (?, ?, ?)
    ON CONFLICT(word_id) DO UPDATE SET difficulty = excluded.difficulty, rated_at = excluded.rated_at
  `).run(wordId, difficulty, new Date().toISOString());
}

export function getRatings(db) {
  return db.prepare("SELECT word_id AS wordId, difficulty, rated_at AS ratedAt FROM ratings").all();
}

if (process.argv[1]?.endsWith("sqlite-spike.mjs")) {
  const db = open();
  const cmd = process.argv[2];
  if (cmd === "save") {
    saveRating(db, "fi-001", "EASY");
    console.log("sqlite saved:", getRatings(db).find((r) => r.wordId === "fi-001"));
  } else if (cmd === "read") {
    console.log("sqlite read after restart:", getRatings(db).find((r) => r.wordId === "fi-001"));
  } else {
    console.log("usage: node sqlite-spike.mjs save|read");
  }
  db.close();
}

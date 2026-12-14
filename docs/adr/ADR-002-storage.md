# ADR-002: Storage: JSON Lines for ratings, a JSON file for words

- **Status:** Proposed
- **Date:** 2026-12-14
- **Decided by:** medsez-wecode, in [M2-04](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/11); the team discusses it in the PR review

## Context

[ADR-001](ADR-001-platform-and-stack.md) says the API stores its data in "a JSON file or SQLite". We must choose before M2-05 (load the words) and M3-01 (save the ratings).

What we store ([domain-model.md](../domain-model.md)):

- **Words:** loaded once from `data/sample-words.csv` by a seed script, then only read. At most **2 languages × 1,000 words**.
- **Ratings:** one per word: `{ "wordId": "fi-001", "difficulty": "EASY", "ratedAt": "..." }`. Rating again replaces it (BR03); the same rating twice is still one rating (BR04); ratings stay after a restart (BR09).

Limits: one learner, one API process, everyone runs it on their own laptop (Mac, one Windows with WSL), free, about 2 hours per week.

## Options

We tried all three in a tiny experiment: [`api/spikes/storage/`](../../api/spikes/storage/README.md). Each one saves one rating, reads it, then starts again and reads it again. All three pass.

- **A. One JSON file:** an object `{ "<wordId>": rating }`. Every save reads the whole file, changes it, writes a temporary file and renames it.
- **B. JSON Lines (append-only):** one rating per line. A save adds one line at the end; for a word, the last line wins.
- **C. SQLite** with `better-sqlite3`: one `ratings` table, `word_id` is the primary key, save = upsert.

| | A. JSON file | B. JSON Lines | C. SQLite |
|---|---|---|---|
| Setup on every laptop | nothing to install | nothing to install | an npm package with native code. On our Mac: 2 s, ready binaries also for Windows. It depends on the Node version and the OS; WSL and Windows need their own `node_modules` |
| Reading the data by hand | open in any editor, easy | open in any editor; for a word, look at its last line | needs the `sqlite3` tool or a DB viewer |
| Two saves at the same time | **loses data**: 1 of 20 in one process, 25 of 100 in 4 processes | no loss: 20 of 20, 100 of 100 | no loss: 20 of 20, 100 of 100 |
| Crash during a save | safe with temp file + rename | half a last line: skip it when reading, start the next save on a new line | safe (transactions) |
| Changing the data shape later | add a field | add a field | a schema: `ALTER TABLE` or a migration |
| Tests | a temp folder per test | a temp folder per test | `:memory:` database per test, easy |
| Extra things to learn | none | the JSON Lines format | SQL, schema, a native package |

At our size, **speed and file size do not decide**: 2,000 words, and even 10 ratings per word is about 1.6 MB, read in a few milliseconds.

## Decision

We chose **B for ratings and a plain JSON file for words**:

- **Ratings:** `ratings.jsonl`, append-only JSON Lines.
  - Save: if the word already has the same difficulty, add nothing (BR04). Otherwise add one line.
  - Read: read all lines; a later line for a word replaces an earlier one (BR03). Skip a line that is not valid JSON.
  - If the file does not end with a newline (a crash), start the new line with `\n`.
- **Words:** `words.json`, written by the seed script with a temporary file + rename. Nothing else writes it.
- **Reset (M3-03):** replace `ratings.jsonl` with an empty file; `words.json` stays.
- Both files are in one folder that git ignores. All file code stays in `api/src/storage/`, so the rest of the app does not know about files.

## Why

- **No setup:** only `node:fs`. Nothing can fail on `npm install`, on any Node version, on Mac, Windows or WSL.
- **No schema and no migrations:** a new field (for example `learnerId` later) is just a new field in the line.
- **Less to learn at once:** with about 2 hours per week, we spend the time on the API, the rules and the tests, not on SQL and a native package.
- **A save only adds a line**: no rewriting the whole file, no temporary file. Two saves at the same time are rare for one learner, but real on demo day (many phones, one API) or when `reset` runs while the API runs. JSON Lines handles this without extra code; one JSON file would need a queue.
- **Easy to check by hand:** we open the file and see every rating, also in a review or while debugging.
- A **rating history** for free: the old lines stay (see "Later" in the domain model).

## Consequences

- **Good:** nothing to install; easy to read and debug; no lost saves; free history of ratings.
- **Good:** the storage functions (`getWords`, `getRatings`, `saveRating`) hide the files, so a change to SQLite later stays inside `api/src/storage/`.
- **Bad:** every read and every save reads the whole ratings file. Fine for 2,000 words; not for much more.
- **Bad:** the file only grows. If it gets big, we need a "compact" step: write only the last line per word to a new file and rename it.
- **Bad:** saving the same value again keeps the old `ratedAt`. We do not use `ratedAt` yet.
- **Bad:** no database rules: the code must check EASY, MEDIUM or HARD (BR02) before it saves.
- **Bad:** less database practice than SQLite, which was one of our learning goals in ADR-001.
- **Bad:** appends from several processes at once are safe on Mac and Linux in our test; we did not test Windows. We run only one API process, so this is fine for now.

## Revisit when

- we add learners (a rating becomes learnerId + wordId) or many more words or languages,
- we need queries that are slow or hard in plain code,
- we run more than one API process, or put the app online for real users,
- or the team wants SQL and database practice in a later milestone.

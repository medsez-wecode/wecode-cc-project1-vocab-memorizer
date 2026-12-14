# Storage experiment (M2-04)

A tiny experiment for [ADR-002](../../../docs/adr/ADR-002-storage.md). It is **not** app code: the real storage code comes in M2-05 and M3-01.

Each option does the same 3 steps with one rating (`fi-001` = EASY): save it, read it back, then stop, start again (a new `node` process) and read it again.

| File | Option |
|---|---|
| `json-spike.mjs` | A. One JSON file, saved with a temporary file + rename |
| `jsonl-spike.mjs` | B. JSON Lines, append-only; the same value again adds no line |
| `sqlite-spike.mjs` | C. SQLite with `better-sqlite3`, one table, upsert |
| `race.mjs` | Saves many words at the same time and counts how many are left |

## Run it

```bash
cd api/spikes/storage
npm install
npm run json
npm run jsonl
npm run sqlite
npm run race
npm run clean      # deletes tmp/
```

The data goes to `tmp/` (ignored by git). Open `tmp/ratings.json` or `tmp/ratings.jsonl` in your editor; for `tmp/ratings.db` you need `sqlite3 tmp/ratings.db "SELECT * FROM ratings;"`.

## Results (macOS, Node 23.10, 2026-12-14)

- `npm install better-sqlite3` (v13.2): 2 seconds, no build. The package ships ready binaries for macOS, Linux and Windows (x64 and arm64).
- All three options pass the 3 steps.
- `npm run race`, the same result in 3 runs:

  | | 20 saves at once in one process | 4 processes × 25 saves |
  |---|---|---|
  | JSON file | **1 of 20** | **25 of 100** |
  | JSON Lines | 20 of 20 | 100 of 100 |
  | SQLite | 20 of 20 | 100 of 100 |

- JSON Lines after a crash: half a last line is skipped when reading. A bug we found: the next append was glued to that half line, and the new rating was lost. Fix: if the file does not end with `\n`, start the new line with `\n`.
- JSON file: two saves at once crashed when they used the same temporary file name. Every save needs its own temporary file.
- The built-in `node:sqlite` also works on Node 23.10, but prints "ExperimentalWarning: SQLite is an experimental feature".

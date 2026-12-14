# Storage Cheat Sheet: JSON, JSON Lines, SQLite

> WeCode Coding Club · Our choice and the reasons: [ADR-002](../adr/ADR-002-storage.md)

## 1. Why do we need storage?

The API keeps data in memory (variables). When the API stops, memory is empty again. To keep the ratings after a restart (BR09), we must write them to a **file on the disk**.

## 2. JSON

**JSON** (JavaScript Object Notation) is text that looks like a JavaScript object. The **whole file is one value**: one object or one array.

```json
{
  "fi-001": { "wordId": "fi-001", "difficulty": "EASY", "ratedAt": "2026-12-14T10:00:00Z" },
  "fi-002": { "wordId": "fi-002", "difficulty": "HARD", "ratedAt": "2026-12-14T10:01:00Z" }
}
```

```js
JSON.parse('{"a":1}');                  // text → object
JSON.stringify({ a: 1 }, null, 2);      // object → text (2 = indent, easier to read)
```

**To save one rating:** read the whole file → change the object → write the whole file again.

| 👍 Good | 👎 Bad |
|---|---|
| Nothing to install | Every save writes the **whole file** |
| Open and read it in any editor | Two saves at the same time: one can **overwrite** the other |
| You already know it from JavaScript | A crash while writing can leave **half a file** (broken JSON) |

**Safer saving:** write to a temporary file, then `rename` it. A rename happens in one step, so the file is always complete.

## 3. JSON Lines (`.jsonl`)

**JSON Lines** = **one JSON object per line**. The file itself is *not* one JSON value; every line is.

```
{"wordId":"fi-001","difficulty":"EASY","ratedAt":"2026-12-14T10:00:00Z"}
{"wordId":"fi-002","difficulty":"HARD","ratedAt":"2026-12-14T10:01:00Z"}
{"wordId":"fi-001","difficulty":"MEDIUM","ratedAt":"2026-12-15T09:00:00Z"}
```

Here `fi-001` has two lines: **the last line wins**, so fi-001 is now MEDIUM.

```js
await appendFile(file, JSON.stringify(rating) + "\n");      // save: add one line at the end
text.split("\n").filter(Boolean).map((l) => JSON.parse(l)); // read: one object per line
```

| 👍 Good | 👎 Bad |
|---|---|
| Nothing to install | The file only **grows** (old lines stay) |
| A save only **adds a line**: it never rewrites other data | To find the current value, you read **all** lines |
| Two saves at the same time: both lines stay | A crash can leave **half a last line**: skip it when you read |
| Old lines = a free **history** | No rules in the file: the code must check the values |

## 4. JSON vs JSON Lines

| | JSON | JSON Lines |
|---|---|---|
| The file is | one object or array | many objects, one per line |
| Is the whole file valid JSON? | yes | **no**, only each line |
| Save one item | rewrite the whole file | add one line (`appendFile`) |
| Change an item | change it in the object | add a new line; the last one wins |
| Good for | data that rarely changes (our **words**) | data that is added often (our **ratings**) |

## 5. SQLite

**SQLite** is a **database in one file** (for example `app.db`). There is no database server to start: your code opens the file with a library (for example `better-sqlite3`) and talks to it in **SQL**.

```sql
CREATE TABLE ratings (
  word_id    TEXT PRIMARY KEY,                                    -- one row per word
  difficulty TEXT NOT NULL CHECK (difficulty IN ('EASY','MEDIUM','HARD')),
  rated_at   TEXT NOT NULL
);

INSERT INTO ratings (word_id, difficulty, rated_at) VALUES ('fi-001', 'EASY', '2026-12-14T10:00:00Z')
  ON CONFLICT(word_id) DO UPDATE SET difficulty = excluded.difficulty;  -- "upsert": insert or replace

SELECT * FROM ratings WHERE difficulty = 'HARD';
```

| 👍 Good | 👎 Bad |
|---|---|
| Changes only **one row**, not the whole file | An npm package with **native code**, tied to your Node version and OS |
| Two saves at the same time are safe (locks, transactions) | The `.db` file is **binary**: you need a tool to look inside |
| **Rules** in the database (`PRIMARY KEY`, `CHECK`) | You plan a **schema** first; changing it later needs a **migration** |
| **Queries** with SQL: filter, sort, count | One more language to learn: SQL |
| Fast, even with millions of rows | |

## 6. Words you will hear

| Word | Meaning |
|---|---|
| **Schema** | The plan of a table: its columns and their types |
| **Migration** | A script that changes the schema, for example adds a column |
| **Upsert** | Insert a row, or update it if it already exists |
| **Transaction** | Many changes that happen all together, or not at all |
| **Append** | Add to the end of a file without changing the rest |
| **Atomic** | Happens in one step: never half done |
| **Lost update** | Two saves read the same old data; the second save deletes the change of the first |

## 7. Which one when?

- **JSON file:** small data that rarely changes, written by one script. *Example: our words after the seed.*
- **JSON Lines:** data that is added often, logs and history. *Example: our ratings.*
- **SQLite:** more data, many users, searches and filters, or when the rules must be safe in the database.

## 8. Look inside the files

```bash
cat ratings.jsonl                                   # JSON / JSON Lines: any editor works too
tail -5 ratings.jsonl                               # the last 5 saves
sqlite3 app.db "SELECT * FROM ratings;"             # SQLite (macOS has sqlite3; Windows: DB Browser for SQLite)
```

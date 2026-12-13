# Architecture

How the parts of the first version fit together. Keep this page short and up to date.

## The parts

```mermaid
flowchart TB
    U["Phone or laptop browser"] --> W["web/ · React + Vite + TypeScript<br/>shows the screens"]
    W -->|"HTTP + JSON, /api/..."| A["api/ · Node.js + Express + TypeScript<br/>owns the rules"]
    A --> S[("storage · JSON file or SQLite<br/>ADR-002")]
    D["data/sample-words.csv"] -->|"seed script"| S
```

## Folders

| Folder | What is inside | Created in |
|---|---|---|
| `web/` | the website | M2-01 |
| `api/` | the server, the rules and the storage code | M2-02 |
| `api/src/domain/` | the rules as plain functions, with tests | M2-03, M3-02 |
| `data/` | the sample words | M1-03 |
| `docs/` | our documents | |

## API

All answers are JSON. The web app calls `/api/...`; while we develop, Vite forwards these calls to the API (M2-08).

| Method and path | What it does | Answer | Issue |
|---|---|---|---|
| `GET /api/health` | Is the API running? | `{ "ok": true }` | M2-02 |
| `GET /api/words` | All words | a list of words | M2-06 |
| `GET /api/practice` | The next practice set: at most 10 words, in order (BR07, BR08) | a list of words | M3-04 |
| `PUT /api/ratings/:wordId` | Save a rating. Body: `{ "difficulty": "EASY" }` | 204; 400 for a wrong value; 404 for an unknown word | M3-05 |
| `GET /api/ratings` | All ratings | `[{ "wordId": "fi-001", "difficulty": "EASY" }]` | M3-05 |
| `GET /api/progress` | Progress (BR05, BR06) and the count of each rating | `{ "easy": 3, "medium": 2, "hard": 1, "unseen": 14, "total": 20, "percent": 15 }` | M3-06 |

A word looks like this:

```json
{ "id": "fi-001", "language": "fi", "text": "kirja", "translation": "book", "partOfSpeech": "noun", "level": "A1" }
```

## Where the rules live

- The **API** owns the rules (BR01–BR09 in [requirements.md](requirements.md)). They are plain functions in `api/src/domain/`, with tests.
- The **web app** shows data and sends the learner's choices. It does not calculate progress.
- The **storage** code only saves and reads. It has no rules.

## Ports

- web app: http://localhost:5173 (the Vite default)
- API: http://localhost:3000

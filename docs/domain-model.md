# Domain model

## Starting point (whiteboard)

- **User**: name, mother language
- **Language**: name
- **Word**: text, description, language, source, level
- **Difficulty**: user, word, difficulty level
- **Progress**: user, language, percentage

First relations: one user → many progress records / languages; one language → many words.

## Our model (first version)

The first version has **one learner**, so we store only **words** and **ratings**.

```mermaid
erDiagram
    WORD ||--o| RATING : "has 0 or 1"
    WORD {
        string id PK "fi-001"
        string language "fi"
        string text "kirja"
        string translation "book"
        string partOfSpeech "noun"
        string level "A1"
        string source "wecode-sample"
    }
    RATING {
        string wordId PK, FK "fi-001"
        string difficulty "EASY, MEDIUM or HARD"
        string ratedAt "2026-12-13T18:00:00Z"
    }
```

| Entity | Identity | Fields | Rules |
|---|---|---|---|
| **Word** | id (never changes) | language, text, translation, partOfSpeech, level, source | The text is not unique (BR01). |
| **Rating** | wordId (one learner, so one rating per word) | difficulty, ratedAt | Only EASY, MEDIUM or HARD (BR02). Rating again replaces it (BR03, BR04). |

### Stored and calculated

| Stored | Calculated, never stored |
|---|---|
| words, ratings | progress (BR05, BR06), the practice list (BR07, BR08), *unseen* (a word without a rating) |

Progress is calculated from the words and the ratings, so it can never be out of date.

### The four scenarios

1. **Two learners rate the same word differently.** A rating belongs to a learner *and* a word, not to the word. The first version has one learner. When we add learners, a rating gets a learnerId, and its identity becomes learnerId + wordId. The word does not change.
2. **One learner studies two languages.** Later we add a *Learning* record: learner, language and level. We do not need it now, because the first version is Finnish → English only.
3. **The same spelling has two meanings.** They are two words with two ids: fi-015 *kuusi* = six and fi-016 *kuusi* = spruce. Each one has its own rating. Both are in our sample words.
4. **250 new words are added to a list of 1,000.** Progress is calculated, so it changes by itself: 500 EASY of 1,000 words = 50%, then 500 of 1,250 = 40%. We also show the numbers ("500 of 1,250 words"), so the drop is easy to understand.

**Example from the M1-01 notes:** Alex marks *kirja* EASY, another learner marks it HARD, and the next day *kirja* becomes MEDIUM for Alex. With learners (later) there are two ratings: Alex + kirja and the other learner + kirja. The next day only Alex's rating changes to MEDIUM. The word *kirja* never changes.

## Later (not in the first version)

```mermaid
erDiagram
    LEARNER ||--o{ LEARNING : studies
    LANGUAGE ||--o{ LEARNING : "is studied in"
    LANGUAGE ||--o{ WORD : has
    LEARNER ||--o{ RATING : gives
    WORD ||--o{ RATING : gets
```

- **Learning** = learner + language + level.
- The identity of a **Rating** becomes learnerId + wordId.
- A rating history can keep every old rating (when, what).

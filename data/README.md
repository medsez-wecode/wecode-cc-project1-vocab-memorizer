# Data

## sample-words.csv

The 20 words for the first version (Finnish → English).

| Column | Meaning | Example |
|---|---|---|
| id | Stable id of the word. It never changes and is never reused. | fi-001 |
| language | Language of the word (two-letter code) | fi |
| text | The word as the learner sees it | kirja |
| translation | The meaning in English | book |
| partOfSpeech | noun, verb, adverb, number or expression. The card shows it, for example "FINNISH · NOUN". | noun |
| level | Our own estimate of the level (A1–C2) | A1 |
| source | Where the word comes from | wecode-sample |

- **Same text, two meanings:** fi-015 *kuusi* (six) and fi-016 *kuusi* (spruce) are two words with two ids (rule BR01).
- **Source and licence:** `wecode-sample` means our own list, written by the team, so we can use it freely. For bigger lists (1,000 words) we must check the licence first.
- **Levels** are our own estimate, not an official list.
- **Adding a word:** add a new row with the next free id. Never change or reuse an id.
- The file is UTF-8, because Finnish has letters like ä and ö.

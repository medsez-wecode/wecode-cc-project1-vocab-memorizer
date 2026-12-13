# Requirements

## What we know

- **Product:** Vocab Memorizer, a flashcard app for learning words.
- **Languages:** Finnish and English.
- **Core idea:** the learner sees a word, tries to remember the meaning, reveals it and rates it **EASY**, **MEDIUM** or **HARD** by their own feeling.
- **Progress:** the share of words rated EASY.
- **Example users (whiteboard):** Alex, 23, a student; and a 41-year-old working professional.

### Whiteboard notes (input, not final decisions)

| ID | Whiteboard note |
|---|---|
| R01 | App should be accessible easily and ready to teach. |
| R02 | Users define difficulty levels of words. |
| R03 | Users should be prompted for their language levels. |
| R04 | App should be word limited. |
| R05 | Progress percentage = easy-tagged words / all words. |
| R06 | App should cover 1,000 words per language. |
| R07 | App should cover Finnish & English languages. |

Other ideas mentioned: easy start, word-level tagging, progress tracking, reminders, a repetition algorithm, timing / entry tests.

## 1. Problem and users

**Problem.** Adults who learn Finnish words in short breaks often lose track of which words they really know. Paper lists and big learning apps do not let them mark words by their own feeling, so they repeat easy words and forget the hard ones. Vocab Memorizer shows one word at a time, lets the learner check the meaning and mark how easy it was. The progress number shows how many words already feel easy. The app helps if learners can finish a short practice without help and say that the number matches how they feel.

**Users**

| | Alex, 23, student | Working professional, 41 |
|---|---|---|
| **Goal** | Learn everyday Finnish words for studies and life in Finland | Understand common Finnish words at work |
| **When and where** | On the phone between lectures or on the bus, 5–10 minutes | At home in the evening, on a phone or laptop, 10–15 minutes |
| **Needs** | Start with one tap, big buttons | Continue where they stopped, clear progress |

**How we check the idea**

When the first working version runs (end of M3), two real learners try it: one like Alex and one like the working professional. We watch, we do not help, and we write down where they get stuck. They should be able to:

1. finish 5 cards without help,
2. change a rating,
3. explain what the % number means.

## 2. First version scope

**In the first version**

- Finnish → English only
- the 20 sample words in [data/sample-words.csv](../data/sample-words.csv)
- one learner, no login
- practice in **sets of up to 10 words**: see a word, show the meaning, rate it HARD / MEDIUM / EASY, next word
- a **No cards left** screen at the end of a set, with the counts of that set
- progress as text, for example "3 of 20 words easy, 15 %"
- a **cards collection**: every word with its rating
- ratings are saved by the API and kept after a refresh and a restart
- a mobile-first website that also works with a keyboard
- it runs on our laptops; phones in the same Wi-Fi can open it

**Not in the first version**

- login, accounts or several learners
- sync between devices
- other languages, or English → Finnish
- choosing a language or a level (A1–C2)
- pronunciation, pictures and example sentences on the card
- 1,000 words per language
- rating history, smart repetition, reminders
- a native app (we only research app-like use in M3-10)
- online hosting

## 3. Business rules

**What EASY means:** EASY = "I knew the meaning right away." MEDIUM = "I knew it, but I had to think." HARD = "I did not know it." It is the learner's own feeling, not a test result. The buttons say: **HARD** Need more practice, **MEDIUM** Took a moment, **EASY** Knew it right away.

| ID | Rule | Test example |
|---|---|---|
| BR01 | Every word has a stable id. The text alone is not unique. | kuusi (six) and kuusi (spruce) are two words |
| BR02 | A rating is EASY, MEDIUM or HARD. Nothing else is accepted. | "VERY EASY" → rejected |
| BR03 | A word has at most one current rating. Rating again replaces the old one. A word without a rating is *unseen*. | HARD, then EASY → the word is EASY |
| BR04 | Saving the same rating twice still gives one rating. | EASY twice → one rating |
| BR05 | Progress = EASY words ÷ all words × 100, rounded to a whole number. | 3 of 10 → 30; 1 of 3 → 33; 10 of 10 → 100 |
| BR06 | With no words, progress is 0. | 0 of 0 → 0 |
| BR07 | A practice set has at most 10 words that are not EASY: unseen words first, then HARD, then MEDIUM. Inside each group the words keep the word list order. | kirja unseen, talo HARD, koira MEDIUM → kirja, talo, koira; 20 unseen words → fi-001 … fi-010 |
| BR08 | When every word is EASY, the practice set is empty and the app says that all words are EASY. | 20 of 20 EASY → empty set |
| BR09 | Ratings are kept after a page refresh and after an API restart. | rate a word, restart the API → the rating is still there |

## 4. Open questions

Answered for the first version (see above): what EASY means, the scope, one direction, one learner, no login, and what happens when nothing is left to practise.

Still open, for after the first version:

- Should progress count all words, or only the words of the learner's level?
- Is the level (A1–C2) a filter or only a suggestion?
- Do we keep the rating history (when, what)?
- Do we want a smarter order, for example spaced repetition?
- Where do we get 1,000 words per language, with a licence that allows reuse?
- Do we add English → Finnish as a second direction?

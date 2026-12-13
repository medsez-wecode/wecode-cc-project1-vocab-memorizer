# UI design

The team's **first design draft** is the reference for the screens and the style. The team is still improving it. When the draft changes, update this page.

## Screens of the draft, and what the first version uses

| # | Draft screen | In the first version |
|---|---|---|
| 0 | Sign in with Google, or continue as a guest | **Later.** No login in the first version ([ADR-001](adr/ADR-001-platform-and-stack.md)). |
| 1 | Choose language and level | A simple **Start** screen: "Ready to study?" and the button **Start 10-word Finnish set**. No language or level choice yet. |
| 2 | Word card (front) | **Yes** (M3-07) |
| 3 | Revealed meaning and rating | **Yes** (M3-07, M3-08). The pronunciation, the picture and the example sentence come later. |
| 4 | No cards left | **Yes** (M3-08). "Change language or level" comes later. |
| 5 | Cards collection | **Yes** (M2-08, M3-09) |

## Flow (first version)

```mermaid
flowchart LR
    S["Start"] -->|"Start 10-word Finnish set"| C["Word card"]
    C -->|"Reveal meaning"| R["Meaning + rating"]
    R -->|"HARD / MEDIUM / EASY"| N{"More cards in the set?"}
    N -->|yes| C
    N -->|no| F["No cards left"]
    F -->|"Start a fresh 10-word set"| C
    F -->|"Restart this set"| C
    S -->|"Collection"| L["Cards collection"]
    L -->|"Practice these cards"| C
```

## What is on each screen

**Start**
- "Ready to study?" and one line about the set
- the button **Start 10-word Finnish set**; a link or chip to the **Collection**

**Word card (front)**
- top: a back button (←), a **Finnish** chip and the counter, for example "4 / 10"
- the progress card: "3 of 20 words easy, 15 %", a bar, and "Your own rating — not a test score."
- the card: a header "FINNISH · NOUN" (language and part of speech), the word in big Lora text, and "Try to recall the meaning in your head, then reveal the answer."
- the button **Reveal meaning** with a small **Space** key label

**Revealed meaning and rating**
- a **MEANING** box with the translation
- "How well did you know this word?" and three buttons: **HARD** Need more practice (1), **MEDIUM** Took a moment (2), **EASY** Knew it right away (3)

**No cards left**
- "You finished all 10 words in this set."
- the progress card, and the counts of this set: EASY · 7, MEDIUM · 2, HARD · 1
- **Start a fresh 10-word set** (a new set from the API) and **Restart this set** (the same words again)

**Cards collection**
- the progress card
- filter chips with counts: All, EASY, MEDIUM, HARD
- every word with its part of speech, its translation and a badge with its rating (no badge if it is not rated yet)
- extra: **Practice these cards** starts a set with the filtered words

> The draft shows "3 of 10 words easy" (one set). In the first version the progress card counts all 20 words (rule BR05).

## Design tokens (draft 1)

| Token | Value | Used for |
|---|---|---|
| primary | #005BAD | main buttons, links, the selected chip |
| primary container | #5DA2FF | the card header |
| secondary | #974128 | |
| tertiary | #006855 | |
| accent | #E07A5F | |
| background / surface | #F6F6FF | the page |
| surface container | #E2E7FF | panels and the progress card |
| outline | #68769E | borders |
| outline variant | #9EACD7 | light borders |
| success | #1B6B3A | EASY |
| warning | #8F4F00 | MEDIUM |
| error | #B31B25 | HARD |
| error container | #FFDAD6 | the HARD button background |

**Fonts:** Lora 700 for big words and titles, Source Sans 3 for normal text, Fira Code for small labels like "Card #04" or "4 / 10".

## Keyboard

- **Tab** and **Enter**: choose and start
- **Space** or **Enter**: reveal the meaning
- **1** = HARD, **2** = MEDIUM, **3** = EASY

The draft shows these hints at the bottom of each screen, for example "Keyboard: Press 1, 2, or 3 to rate".

## Notes for everyone

- One column. Buttons at least 44 px high, text at least 16 px.
- Colour is never the only signal: every rating button and badge also has the word HARD, MEDIUM or EASY.
- Progress is always written as text, so screen readers can read it.
- If the API does not answer, show a short message and a **Try again** button.

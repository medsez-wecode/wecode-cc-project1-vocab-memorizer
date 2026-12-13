# UI sketches

Simple sketches of the first version. They are **mobile-first**: drawn for a phone screen about 360 px wide. The real design can look nicer, but the content and the flow should stay.

## Flow

```mermaid
flowchart LR
    A["Word card"] -->|Show meaning| B["Meaning + rating buttons"]
    B -->|Easy / Medium / Hard| C{"More words?"}
    C -->|yes| A
    C -->|no| D["Round finished"]
    D -->|Practice again| A
    D -->|See progress| E["Progress"]
```

The bottom bar switches between **Practice** and **Progress** at any time.

## 1. Word card

~~~
┌────────────────────────────┐
│ Vocab Memorizer            │
│                            │
│                            │
│           kirja            │
│                            │
│        Word 3 of 17        │
│                            │
│    [   Show meaning   ]    │
│                            │
├─────────────┬──────────────┤
│  Practice   │   Progress   │
└─────────────┴──────────────┘
~~~

## 2. Meaning and rating

~~~
┌────────────────────────────┐
│ Vocab Memorizer            │
│                            │
│           kirja            │
│           book             │
│                            │
│  How easy was it?          │
│  [ Easy ] [Medium] [ Hard ]│
│                            │
├─────────────┬──────────────┤
│  Practice   │   Progress   │
└─────────────┴──────────────┘
~~~

## 3. Round finished, and nothing left to practise

~~~
┌────────────────────────────┐
│  Round finished!           │
│  You practised 17 words.   │
│                            │
│  [   Practice again   ]    │
│  [   See progress     ]    │
└────────────────────────────┘

┌────────────────────────────┐
│  All words are EASY.       │
│  Well done!                │
│                            │
│  [   See progress     ]    │
└────────────────────────────┘
~~~

## 4. Progress

~~~
┌────────────────────────────┐
│ Progress                   │
│                            │
│ 3 of 20 words are EASY     │
│ (15%)                      │
│ ███░░░░░░░░░░░░░░░░░       │
│                            │
│ Based on your own ratings, │
│ not a test.                │
├─────────────┬──────────────┤
│  Practice   │   Progress   │
└─────────────┴──────────────┘
~~~

## 5. Later: choose a language (not in the first version)

~~~
┌────────────────────────────┐
│ What do you want to learn? │
│                            │
│ [  Finnish → English  ]    │
│ [  English → Finnish  ]    │
└────────────────────────────┘
~~~

## Notes for everyone

- One column. Buttons at least 44 px high, text at least 16 px.
- Keyboard: **Space** or **Enter** shows the meaning; **1**, **2** and **3** mean Easy, Medium and Hard.
- Colour is never the only signal: every button has text.
- Progress is always written as text, so screen readers can read it.
- If the API does not answer, show a short message and a **Try again** button.

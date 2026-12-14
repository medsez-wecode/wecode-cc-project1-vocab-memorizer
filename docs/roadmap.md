# Roadmap

We open issues only for the next steps. Later milestones are opened when we get there.

## What comes first

Some issues need another issue to be finished first. An arrow means: **finish the first one, then start the second one**.

```mermaid
flowchart LR
  classDef m2 fill:#E2E7FF,stroke:#005BAD,color:#1B1B1F
  classDef m3 fill:#FFE8DF,stroke:#E07A5F,color:#1B1B1F
  M201["M2-01 Web app"]:::m2
  M202["M2-02 API and health check"]:::m2
  M203["M2-03 Progress rule"]:::m2
  M204["M2-04 Choose the storage"]:::m2
  M205["M2-05 Load the sample words"]:::m2
  M206["M2-06 API: list all words"]:::m2
  M207["M2-07 App frame and design tokens"]:::m2
  M208["M2-08 Collection screen"]:::m2
  M301["M3-01 Save and read ratings"]:::m3
  M302["M3-02 Practice order rule"]:::m3
  M303["M3-03 Reset command"]:::m3
  M304["M3-04 API: practice list"]:::m3
  M305["M3-05 API: save and read ratings"]:::m3
  M306["M3-06 API: progress"]:::m3
  M307["M3-07 Start screen and practice card"]:::m3
  M308["M3-08 Rating buttons"]:::m3
  M309["M3-09 Cards collection with progress"]:::m3
  M310["M3-10 Work like an app (PWA)"]:::m3
  M311["M3-11 Demo day"]:::m3
  M202 --> M203
  M202 --> M204
  M204 --> M205
  M203 --> M206
  M205 --> M206
  M201 --> M207
  M206 --> M208
  M207 --> M208
  M205 --> M301
  M203 --> M302
  M301 --> M303
  M301 --> M304
  M302 --> M304
  M301 --> M305
  M203 --> M306
  M301 --> M306
  M207 --> M307
  M304 --> M307
  M305 --> M308
  M307 --> M308
  M208 --> M309
  M305 --> M309
  M306 --> M309
  M201 --> M310
  M303 --> M311
  M308 --> M311
  M309 --> M311
  M310 --> M311
```

Blue boxes are **M2 · Skeleton**, orange boxes are **M3 · Learn loop**. Demo day needs **all** other M3 issues; the diagram shows only the last arrows, so it stays readable.

**On GitHub:** every issue page has a **Relationships** box. **Blocked by** lists the issues that must be closed first. In the issue list, these issues have a red **Blocked** mark. An issue is **ready** when everything under **Blocked by** is closed.

**[Show only the ready issues](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues?q=is%3Aissue%20is%3Aopen%20-is%3Ablocked)** (the search is `is:open -is:blocked`).

## Done

- **M0 · Foundation:** the problem, the users, the first version and its rules, the platform and stack ([ADR-001](adr/ADR-001-platform-and-stack.md))
- **M1 · Design:** the [domain model](domain-model.md), the [UI sketches](ui-sketches.md), the [20 sample words](../data/sample-words.csv) and this plan

## M2 · Skeleton (now)

Every part starts and the parts talk to each other. At the end, everyone can run the whole app and see the 20 words on the page.

| Code | Issue | Area | Needs first |
|---|---|---|---|
| [M2-01](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/8) | Set up the web app | setup, frontend | — |
| [M2-02](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/9) | Set up the API with a health check | setup, backend | — |
| [M2-03](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/10) | Progress rule with tests | backend | M2-02 |
| [M2-04](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/11) | Choose the storage: JSON file or SQLite (ADR-002) | database | M2-02 |
| [M2-05](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/12) | Load the sample words into storage | database | M2-04 |
| [M2-06](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/13) | API: list all words | backend | M2-03, M2-05 |
| [M2-07](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/14) | App frame and design tokens | frontend | M2-01 |
| [M2-08](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/15) | Show the words on the Collection screen | frontend | M2-06, M2-07 |

## M3 · Learn loop (next)

A learner can practise, rate words and see progress, and the ratings are kept. It ends with the demo.

| Code | Issue | Area | Needs first |
|---|---|---|---|
| [M3-01](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/16) | Save and read ratings in storage | database | M2-05 |
| [M3-02](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/17) | Practice order rule with tests | backend | M2-03 |
| [M3-03](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/18) | Reset command for ratings | database | M3-01 |
| [M3-04](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/19) | API: practice list | backend | M3-01, M3-02 |
| [M3-05](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/20) | API: save and read ratings | backend | M3-01 |
| [M3-06](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/21) | API: progress | backend | M2-03, M3-01 |
| [M3-07](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/22) | Start screen and practice card | frontend | M2-07, M3-04 |
| [M3-08](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/23) | Rating buttons and "No cards left" | frontend | M3-05, M3-07 |
| [M3-09](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/24) | Cards collection with progress | frontend | M2-08, M3-05, M3-06 |
| [M3-10](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/25) | Work like an app (PWA): research and first step | frontend | M2-01 |
| [M3-11](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/26) | Demo day | everyone | all other M3 issues |

**When M3 is done, the first version is finished.**

## Later (not planned now)

- choose the language and the level; English → Finnish
- rating history and a smarter order
- more words, from a source whose licence allows reuse
- online hosting, accounts, sync between devices

## Definition of Done

The issue's **Done when** list is checked, someone else reviewed the PR, it is merged to `main`, and you can explain your change.

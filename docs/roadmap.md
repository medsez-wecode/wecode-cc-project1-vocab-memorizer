# Roadmap

We open issues only for the next steps. Later milestones are opened when we get there.

## Done

- **M0 · Foundation:** the problem, the users, the first version and its rules, the platform and stack ([ADR-001](adr/ADR-001-platform-and-stack.md))
- **M1 · Design:** the [domain model](domain-model.md), the [UI sketches](ui-sketches.md), the [20 sample words](../data/sample-words.csv) and this plan

## M2 · Skeleton (now)

Every part starts and the parts talk to each other. At the end, everyone can run the whole app and see the 20 words on the page.

| Code | Issue | Area |
|---|---|---|
| [M2-01](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/8) | Set up the web app | setup, frontend |
| [M2-02](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/9) | Set up the API with a health check | setup, backend |
| [M2-03](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/10) | Progress rule with tests | backend |
| [M2-04](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/11) | Choose the storage: JSON file or SQLite (ADR-002) | database |
| [M2-05](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/12) | Load the sample words into storage | database |
| [M2-06](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/13) | API: list all words | backend |
| [M2-07](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/14) | App frame and design tokens | frontend |
| [M2-08](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/15) | Show the words on the Collection screen | frontend |

## M3 · Learn loop (next)

A learner can practise, rate words and see progress, and the ratings are kept. It ends with the demo.

| Code | Issue | Area |
|---|---|---|
| [M3-01](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/16) | Save and read ratings in storage | database |
| [M3-02](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/17) | Practice order rule with tests | backend |
| [M3-03](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/18) | Reset command for ratings | database |
| [M3-04](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/19) | API: practice list | backend |
| [M3-05](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/20) | API: save and read ratings | backend |
| [M3-06](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/21) | API: progress | backend |
| [M3-07](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/22) | Start screen and practice card | frontend |
| [M3-08](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/23) | Rating buttons and "No cards left" | frontend |
| [M3-09](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/24) | Cards collection with progress | frontend |
| [M3-10](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/25) | Work like an app (PWA): research and first step | frontend |
| [M3-11](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/26) | Demo day | everyone |

**When M3 is done, the first version is finished.**

## Later (not planned now)

- choose the language and the level; English → Finnish
- rating history and a smarter order
- more words, from a source whose licence allows reuse
- online hosting, accounts, sync between devices

## Definition of Done

The issue's **Done when** list is checked, someone else reviewed the PR, it is merged to `main`, and you can explain your change.

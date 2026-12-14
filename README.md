# Vocab Memorizer

> WeCode Coding Club Project 1

A flashcard app for learning **Finnish and English** words. The learner sees a word, tries to remember its meaning, reveals it and marks it **EASY**, **MEDIUM** or **HARD**. Progress shows how many words are marked EASY.

We build it step by step. Every step is a small GitHub issue that one Pull Request closes.

## How we work

1. Pick an open issue from the current milestone that is **not blocked**: everything under **Blocked by** (in the issue's **Relationships** box) is closed. [Show only the ready issues](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues?q=is%3Aissue%20is%3Aopen%20-is%3Ablocked). The [roadmap](docs/roadmap.md#what-comes-first) shows the order as a diagram.
2. Assign it to yourself and move it to **In progress** on the project board (repo → *Projects* tab).
3. Make the change on a branch and open **one Pull Request** that closes the issue.
4. Someone else reviews it. When it is merged, the issue is **Done**.
5. Take **one issue at a time**, and next time try a **different area**: frontend, backend or database.
6. Be ready to **explain your PR** in the session. You may use AI, but you must understand your code.

Details: [CONTRIBUTING.md](CONTRIBUTING.md)

## Issue numbers

Every issue title starts with a short code: **milestone + number**.

| Code | Meaning |
|---|---|
| `M2-01` | Milestone 2, first issue |
| `M3-04` | Milestone 3, fourth issue |

Use the code in your branch name, e.g. `m2-01-web-app`.

## Milestones

| Milestone | Goal | Issues |
|---|---|---|
| **M0 · Foundation** (done) | We understood the problem and chose the platform and stack. | M0-01 … M0-03 |
| **M1 · Design** (done) | We designed the data, the screens and the coding plan. | M1-01 … M1-04 |
| **M2 · Skeleton** | Every part starts; the page shows the 20 words from the API. | M2-01 … M2-08 |
| **M3 · Learn loop** | Practise, rate and see progress. Ends with the demo. | M3-01 … M3-11 |

When M3 is done, the first version is finished. See [docs/roadmap.md](docs/roadmap.md).

## Run the app

Coming soon: the setup issue M2-01 (web app) adds the commands here.

### Run the API

You need [Node.js](https://nodejs.org/).

```bash
cd api
npm install
npm run dev
```

Open http://localhost:3000/api/health. It shows `{"ok":true}`. The server restarts when you save a file. Stop it with `Ctrl+C`.
## Run the web app

Install Node.js 24 LTS with npm.

Check your Node.js version:

```bash
node -v
```

From the repository root, run:

```bash
cd web
npm ci
npm run dev
```

Open http://localhost:5173 in your browser.
You should see the Vocab Memorizer title.

Press Ctrl+C in the terminal to stop the development server.

## Docs

- [docs/requirements.md](docs/requirements.md): the problem, users, scope and rules
- [docs/domain-model.md](docs/domain-model.md): our data model
- [docs/ui-sketches.md](docs/ui-sketches.md): the screens and the design (from the team draft)
- [docs/architecture.md](docs/architecture.md): the parts of the app and the API
- [docs/adr/](docs/adr/README.md): important decisions and why we made them
- [docs/roadmap.md](docs/roadmap.md): what comes next
- [data/README.md](data/README.md): the sample words
- [docs/slides/project-journey.pdf](docs/slides/project-journey.pdf): workshop slides, from idea to product

# ADR-001: Platform and technology stack

- **Status:** Accepted
- **Date:** 2026-12-13
- **Decided by:** the project team (discussion in [M0-01](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/1))

## Context

We build the first working version of Vocab Memorizer. From our answers in [M0-01](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues/1):

- Most of us want to use the app on a **phone**. We develop on laptops (mostly Mac, one Windows with WSL).
- Everything must be **free**: tools, data storage and the demo.
- Each of us has about **1–2 hours per week**.
- Skills are mixed. Most of us know some **JavaScript or TypeScript**; some also know Python, Java, PHP or Dart.
- We want to learn **backend, databases, testing and architecture**, and some of us frontend.
- In the first version **one device is enough**: no login and no sync between devices.

## Options

We compared three options (scores from M0-01, maximum 100):

| Option | Score | Main downside |
|---|---|---|
| A. React + TypeScript (Vite), web first | 88 | It runs in the browser, so app-like use needs extra work |
| B. Flutter (web first) | 75 | Heavier web app and the most setup |
| C. Laravel (PHP) | 76 | Free hosting with a database is hard |

Two members also suggested Python.

## Decision

- **Language:** TypeScript everywhere.
- **Web app:** React + Vite, **mobile-first**: designed for a phone screen first, and it also works on a laptop.
- **API:** a small Node.js server in TypeScript, with Express.
- **Storage:** on the server, a JSON file or SQLite. We choose between them in **ADR-002** (issue M2-04).
- **Tests:** Vitest.
- **One learner, no login and no sync** in the first version.
- **App-like use** on phones (icon on the home screen, full screen, offline): we research it in issue M3-10.

## Why

- One language for the web app and the API: easier to learn and easier to help each other.
- Most of us can work in TypeScript from day one.
- The rules (progress, practice order) are plain functions, so we can test them without a browser or a database.
- Everything is free and runs on our own laptops.
- A small API and real storage give us the backend and database practice we asked for.

## Consequences

- **Good:** one language; the rules are easy to test; free; everyone can run the whole app locally.
- **Good:** the web app and the API are separate, so different people can work on them at the same time.
- **Bad:** there is no native app; it runs in the browser.
- **Bad:** there are two parts to start (web app and API) instead of one.
- **Bad:** free online hosting with a server is harder than for a static website. For the demo we run the app on a laptop and open it on phones in the same Wi-Fi.
- **Bad:** with about 2 hours per week, the scope must stay small.

## Revisit when

- we need a native app or an app store release,
- we need accounts or sync between devices,
- or we want to put the app online for real users.

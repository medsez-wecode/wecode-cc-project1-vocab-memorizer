# Architecture Decision Records (ADR)

An ADR is a short note about an **important decision**: what we chose, what else we considered, and why.

Write an ADR when a decision is long-lived, hard to undo or affects many parts of the app. Do **not** write one for small things like a button colour or a variable name.

If we change our mind later, we keep the old ADR, mark it **Superseded** and link the new one.

## How

1. Copy [TEMPLATE.md](TEMPLATE.md) to `ADR-00N-short-title.md`.
2. Fill it in and open a PR. The team discusses it in the review.
3. When merged, the status is **Accepted**.

## Decisions

| ADR | Topic | Status |
|---|---|---|
| [ADR-001](ADR-001-platform-and-stack.md) | Platform and technology stack | Accepted |
| [ADR-002](ADR-002-storage.md) | Storage: JSON Lines for ratings, a JSON file for words | Proposed |

> Good question for every ADR: *What would have to change for us to reconsider this decision?*

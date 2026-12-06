# Contributing

## One issue = one Pull Request

Every issue is small enough to finish with **one PR**. If it feels too big, ask the mentor to split it.

## Before you start

- Read the issue **and its comments**. The comments contain notes from earlier discussions.
- Check the **Depends on** line. Start only when those issues are done.
- Discuss open questions in the issue comments, so everyone can see the answers.

## Step by step

```bash
git switch main
git pull
git switch -c m0-01-choose-stack        # <issue code>-<short-name>
# make your change
git add <changed-files>
git commit -m "Add ADR-001 platform and stack"
git push -u origin m0-01-choose-stack
```

1. Open a Pull Request to `main`.
2. Write `Closes #1` in the PR description (use the GitHub number of the issue). The issue closes automatically when the PR is merged.
3. Move the issue to **In review** on the board.
4. Someone else reviews it.
5. When the review is approved, merge it with **Squash and merge**.

## Reviewing a PR

- Read the issue's **Done when** list first, then the changes.
- Ask "why?" freely. Be kind and specific.
- Never push directly to `main`.

## Rules

- Use your own GitHub account. Never share passwords.
- Never commit secrets or personal data.
- Using AI is OK, but you must understand what you submit. Mention it in the PR if it helped a lot.

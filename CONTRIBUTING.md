# Contributing

## One issue = one Pull Request

Every issue is small enough to finish with **one PR**. If it feels too big, ask the mentor to split it.

## Pick an issue

- Take **one issue at a time**. When your PR is merged, pick the next one.
- Try a **different area** each time: frontend, backend or database (see the labels). Nobody owns a whole area.
- Start with an issue whose **Depends on** items are done. Issues labelled **good first issue** are a good start.

## Before you start

- Read the issue **and its comments**. The comments contain notes from earlier discussions.
- Discuss open questions in the issue comments, so everyone can see the answers.

## Step by step

```bash
git switch main
git pull
git switch -c m2-01-web-app             # <issue code>-<short-name>
# make your change
git add <changed-files>
git commit -m "Set up the web app"
git push -u origin m2-01-web-app
```

1. Open a Pull Request to `main`.
2. Write `Closes #8` in the PR description (use the GitHub number of the issue). The issue closes automatically when the PR is merged.
3. Move the issue to **In review** on the board.
4. Someone else reviews it.
5. When the review is approved, merge it with **Squash and merge**.

## Defend your work

You may use AI tools. But **you** are responsible for your PR, and in the session you will be asked to explain it:

- What does it do? Walk us through the code.
- Why did you do it this way? What else did you try?
- How did you test it?
- The questions under **Be ready to explain** in the issue.

If you cannot explain a line, simplify it, or ask for help in the issue before you open the PR.

## Reviewing a PR

- Read the issue's **Done when** list first, then the changes.
- Ask "why?" freely. Be kind and specific.
- Never push directly to `main`.

## Rules

- Use your own GitHub account. Never share passwords.
- Never commit secrets or personal data.
- Write in the PR if AI helped you a lot.

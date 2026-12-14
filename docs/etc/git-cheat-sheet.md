# Git & GitHub Cheat Sheet

> WeCode Coding Club

## 1. Set up Git (once per computer)

Install Git:

- **macOS:** `xcode-select --install`
- **Windows:** Git for Windows from [git-scm.com](https://git-scm.com/) (it includes Git Bash)
- **WSL / Linux:** `sudo apt install git`

Tell Git who you are. Use the email address of your GitHub account, so your commits link to your profile.

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --global pull.rebase false     # git pull merges: the simplest choice
git --version                             # check that it works
```

## 2. Connect to GitHub with an SSH key (once per computer)

```bash
# 1. Make a key. Press Enter for the default file. A passphrase is optional.
ssh-keygen -t ed25519 -C "you@example.com"

# 2. Start the agent and add the key
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519              # macOS: ssh-add --apple-use-keychain ~/.ssh/id_ed25519

# 3. Copy the PUBLIC key (.pub)
pbcopy < ~/.ssh/id_ed25519.pub         # macOS
clip < ~/.ssh/id_ed25519.pub           # Windows (Git Bash)
cat ~/.ssh/id_ed25519.pub              # WSL / Linux: select the output and copy it
```

4. On GitHub: your profile picture → **Settings** → **SSH and GPG keys** → **New SSH key** → paste → **Add SSH key**.
5. Test it:

```bash
ssh -T git@github.com
# Hi your-name! You've successfully authenticated, but GitHub does not provide shell access.
```

Good to know:

- The key belongs to **your account**, not to one repository. One key works for every repository you can access.
- Never share the private key (`id_ed25519`, the file **without** `.pub`).
- **WSL** counts as a separate computer: make the key inside WSL.
- **macOS:** to keep the key after a restart, add this to `~/.ssh/config`:

  ```
  Host github.com
    AddKeysToAgent yes
    UseKeychain yes
    IdentityFile ~/.ssh/id_ed25519
  ```

- No SSH? `gh auth login` (GitHub CLI) with HTTPS works too.

## 3. Get the project

To push, you need write access: accept the repository invitation first ([invitations](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/invitations)).

```bash
git clone git@github.com:medsez-wecode/wecode-cc-project1-vocab-memorizer.git
cd wecode-cc-project1-vocab-memorizer
```

Cloned with HTTPS before? Switch to SSH:

```bash
git remote set-url origin git@github.com:medsez-wecode/wecode-cc-project1-vocab-memorizer.git
```

## 4. Team flow: one issue = one branch = one PR

1. Pick a [ready issue](https://github.com/medsez-wecode/wecode-cc-project1-vocab-memorizer/issues?q=is%3Aissue%20is%3Aopen%20-is%3Ablocked) (not blocked). Assign it to yourself and move its card to **In progress**.
2. Start from the latest `main`:

   ```bash
   git switch main
   git pull
   git switch -c m2-01-web-app        # <issue code>-<short-name>
   ```

3. Work in small steps:

   ```bash
   git status                         # what did I change?
   git add <files>
   git commit -m "Set up the web app"
   ```

4. Push your branch: `git push -u origin m2-01-web-app` the first time, then just `git push`.
5. On GitHub, open a **Pull Request** and write `Closes #8` (the issue number) in the description.
6. Someone else reviews it. `main` is protected: a PR needs **1 approval**. Then **Squash and merge**. The issue closes and its card moves to **Done**.
7. Clean up after the merge:

   ```bash
   git switch main
   git pull
   git branch -D m2-01-web-app        # capital D: needed after a squash merge
   ```

## 5. Review someone else's PR on your computer

```bash
git fetch
git switch their-branch               # the branch name is at the top of the PR: "... into main from their-branch"
# or, with GitHub CLI: gh pr checkout <PR number>
# run it and test it, then go back:
git switch main
```

Then on GitHub: **Files changed** → comment on lines → submit your review: **Approve** or **Request changes**.

## 6. Keep your branch up to date

```bash
git switch main
git pull
git switch m2-01-web-app
git merge main
```

**Conflict?** Open the file, keep the lines you need, delete the `<<<<<<<`, `=======` and `>>>>>>>` markers, then:

```bash
git add <file>
git commit
```

## 7. Quick fixes

| Problem | Fix |
|---|---|
| Push to `main` rejected ("Repository rule violations") | `git switch -c new-branch` → `git push -u origin new-branch` → open a PR. Then reset your local main: `git branch -f main origin/main` |
| Push rejected: "fetch first" | `git pull`, then `git push` |
| "Permission denied (publickey)" | Run `ssh -T git@github.com`. Is the key on GitHub and in the agent? See step 2. |
| "Permission to … denied" | Accept the repository invitation. |
| Wrong message in my last commit (not pushed yet) | `git commit --amend -m "Better message"` |
| Undo my last commit but keep the changes (not pushed yet) | `git reset --soft HEAD~1` |
| I must switch branch, but my work is not finished | `git stash` → switch → come back → `git stash pop` |
| Throw away my changes in a file | `git restore <file>` |

## Golden rules

- One issue = one branch = one PR.
- `git status` before every commit.
- Small commits with clear messages.
- `git pull` on `main` before you start something new.
- Never commit secrets: passwords, keys, `.env` files.
- You may use AI, but you must be able to explain every line.

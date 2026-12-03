# Local hygiene for long survivor projects

Lessons from several weeks of Hollow Saint work with multiple agents sharing
one machine. None of these are enforced by the workbench; they are habits that
prevented lost work, broken builds and surprise storage bills.

## One editor per project folder

Worktrees and branches isolate source files, not editors. Two agents (or an
agent and a human) opening the same Unity project at once fight over
`Library/`, asset imports and batch builds, and the failure often looks like an
unrelated import or bundle error.

- Run **one Unity instance per project folder** at a time. Serialize bundle
  builds, imports and editor scripts across every task that uses that folder.
- Do the same for Wwise sound-bank builds and Blender batch jobs that write
  into the project.
- When two tasks share a folder, give each its own local branch and agree who
  runs the editor next. Check that no editor is open before starting one.
- If a task parks a folder outside the project to get a clean batch build,
  record where it went and put it back before the next commit or build.

See [runtime ownership](runtime.md) for the wider lease rules.

## Protect Git LFS and repository size

Binary review output piles up fast: renders, GIFs, clip previews, raw audio
takes. On GitHub Free, LFS storage and monthly bandwidth are small, and a $0
budget blocks LFS uploads once exceeded.

- Keep generated review media and raw audio **git-ignored** (an `artifacts/`
  folder works well). Commit only the sources the build actually needs.
- Before adding a new binary type to LFS, ask whether it needs to be versioned
  at all. Plain Git is fine for a few small, final audio files.
- Rewriting history does **not** free LFS storage on GitHub. Only deleting and
  recreating the repository (or a support request) does. Prevention is much
  cheaper than cleanup.
- Cloud `git lfs pull` counts against bandwidth. Pull only the paths a task
  needs with `--include`.
- After a history rewrite or repository rebuild, every older clone and worktree
  still carries the old history. Never push from them; re-clone instead.
- Keep a verified backup (mirror plus the full local LFS store) before any
  prune, garbage collection or history rewrite. The local LFS store may be the
  only copy of unreferenced objects.

## Stage builds with a backup every time

- Stage only when the game is closed.
- Back up the files you are about to replace (DLL, bundles, bank) into a
  timestamped folder first, and tell the playtester where it is and how to roll
  back.
- Stage only to a dedicated development profile, never the player's main one.
- Run the project's checks before copying, and say exactly what changed in the
  staged build, including work from other tasks that shares the same folder.

## Keep the human in the loop cheaply

- The human playtests. Ship build-only feedback loops rather than automating
  the game.
- For visual changes, send before/after images from the same camera so the
  human can react quickly.
- For audio changes, send a short before/after listening file, and use the
  [sound audition page](sound-audition.md) for choices between takes.
- Hold pushes and publishing until the owner says so. Commit locally, summarize
  the change, and ask.
- A log shows that content loaded, not how it looks or sounds. Ask the
  playtester what they saw and heard.

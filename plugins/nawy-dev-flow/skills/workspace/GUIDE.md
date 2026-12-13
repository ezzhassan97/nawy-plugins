---
title: Organize your folders
category: Get started
who: Everyone
---
## What it does
Decides where everything lives on your computer: one folder per product, with `repos/` for the code and `product-workspace/outputs/` for every file the plugins make, sorted by type. It tells any skill where to save, and tidies duplicates like `-v2` or `final` copies after you say yes.
## Use it when
- You can't find a bug report or story Claude made last week
- Your outputs folder is full of `-v2`, `final` and `copy` files
- You are setting up for the first time (setup calls it for you)
- You moved from an old folder layout like `~/dev/ims`
## Say
- "Tidy my workspace"
- "Where do my bug reports go?"
- "Set up my folders for IMS and Listing"
## What you get
- The folder tree `~/nawy/<product>/repos` and `~/nawy/<product>/product-workspace/outputs/<type>/`
- A short `AGENTS.md` in each main folder explaining what goes there
- For tidy: a numbered table of merge / move / delete proposals, done only on your yes
## Example
```text
You: tidy my IMS workspace

Claude: Found 3 things to tidy in ~/nawy/ims/product-workspace
| # | Files                                                | Action | Result                                  |
| 1 | stories/IMS-2561-filters.md + IMS-2561-filters-v2.md | merge  | stories/2026-12-02-IMS-2561-filters.md  |
| 2 | repos/bug-notes.md (a report, not code)              | move   | outputs/bugs/2026-12-01-bug-notes.md    |
| 3 | health/old copy.md (same content as 2026-11-20 one)  | delete | moved to the Trash                      |
Do all, some (e.g. "1 and 2"), or none?
```
## Steps
1. Reads the layout and your config (root folder, products).
2. Setup: creates any missing folders and `AGENTS.md` files, never touching what exists.
3. Where: answers with the exact folder and file name pattern for a type of output.
4. Tidy: scans for versions of one thing, misplaced files and empty folders.
5. Shows a numbered table of proposals and waits for your yes.
6. Does only the ones you picked and reports before → after.
## Good to know
- Deleting means moving to the Trash, never a permanent delete, and only exact duplicates.
- It never touches code, `.env` files, `.worktrees/` copies or git history.
- Old clones stay where they are (moving them breaks the copies); only outputs move.
- Related: `setup`.

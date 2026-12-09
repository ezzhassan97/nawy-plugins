---
title: Start a story
category: Build
who: PM
---
## What it does
Gives a story its own private, running copy of the product's code to build in. It reads (or drafts) the Jira story, names a branch after it, copies every repo from the latest base branch, starts the apps and proves real data shows before saying "ready". Your main folders are never switched, so several stories can run side by side.
## Use it when
- You are about to build a story, like a new filter or a fix
- You want to pick up yesterday's work on the same story
- You have an idea with no ticket yet and want it drafted and started
- You need a second story running next to the first
## Say
- "/nawy-dev-flow:start filters IMS-2561"
- "Resume my filters work"
- "Start a copy for bulk unit upload, there's no ticket yet"
## What you get
- The Jira story read or drafted (created only on your yes) and moved to its start status
- A branch like `IMS-2561-Unit-Filters` and copies in `repos/.worktrees/filters-frontend`, `-backend`
- The apps running on free ports, with preview buttons, and a report of which database they use
- The repo's rules loaded (`conventions`) before any code is written
## Example
```text
You: /nawy-dev-flow:start filters IMS-2561

Claude: Story IMS-2561 "Unit filters by delivery date" → moved to Development Started
Branch IMS-2561-Unit-Filters (new)
| Repo     | From → PR into   | Reviewer   | Address               |
| frontend | main → staging   | lead-login | http://localhost:9001 |
| backend  | main → staging   | lead-login | http://localhost:3001 |
Pruned: old copy "units-export" (its PRs are merged)
Database: local MySQL on 3307
Checks: database ✓ backend ✓ frontend ✓ data ✓ — ready. Tell me what to build.
```
## Steps
1. Reads your setup and the story (or drafts one and waits for your yes).
2. Picks or reuses the branch named after the story.
3. Makes a copy of each repo from the latest base branch, on free ports.
4. Opens the tunnels or local database and runs the safety guards.
5. Starts the backend and frontend and checks a list page returns data.
6. Reports, loads the repo's rules, and you start building in plain words.
## Good to know
- It never says "ready" until database, backend, frontend and data all pass; otherwise it shows ✓/✗ and the next step.
- Branches and PR targets come only from your setup, never guessed.
- A database structure change needs the owner's yes first; it never deploys or touches staging data.
- Done building → `end`. How it all works → `help-dev`.

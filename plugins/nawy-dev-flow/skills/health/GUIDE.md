---
title: Code health check
category: Review and quality
who: PM
---
## What it does
A read-only check-up of a product's repos: where the structure is tangled, likely bugs in recently changed code, refactors worth doing and dead code (unused files and dependencies). It writes one plain-language report per repo with a short "do next" list.
## Use it when
- You are planning a cleanup or tech-debt sprint
- You want to know "how healthy is the backend?"
- Bugs keep coming from the same area
## Say
- "Health check of the IMS backend"
- "What dead code do we have?"
- "Give me a tech debt list for E-realty"
## What you get
- One report per repo at `outputs/health/<date>-<repo>.md`
- "In one minute" bullets and a "Do next" table (at most 8 rows) in the chat
- Each finding with what it means for the product, then the file
## Example
```text
You: health check of the IMS backend

Claude: ims-backend health — 2026-12-09 (read at main @ 4f2a9c1, nothing changed)
In one minute
- Units and reservations change most and break most
- 2 likely bugs in recently changed code
- 14 unused files, 3 unused dependencies (safe to delete after a check)
Do next
| # | What                                  | Why it matters             | Size | Type    |
| 1 | add a limit to the reservations query | slow page on big projects  | S    | bug     |
| 2 | delete 9 unused export files          | less to read and maintain  | S    | cleanup |
Report: outputs/health/2026-12-09-ims-backend.md
```
## Steps
1. Reads the repo at the latest base branch (your own branch is never switched).
2. Surveys the structure for tangled or shallow modules.
3. Reviews the most-changed files for real bugs; unproven ones are marked "to check".
4. Lists dead code (after your OK to download the tool) and refactor candidates.
5. Writes the report and shows the "do next" table.
## Good to know
- Read-only: never edits, formats, commits or files anything.
- A row becomes work only when you pick it (a story through `start`).
- Planning a refactor in detail is `architecture`; testing a feature is `bug-scan`.

---
title: Clean up the backlog
category: Plan
who: PM
---
## What it does
Grooms a Jira board: finds stale and duplicate tickets, tickets with no epic, release or assignee, and junk epics like "Enhancements". It proposes a clean epic structure where each epic is a product module, shows every change as a table, and applies only the rows you approve.

## Use it when
- The board is a mess and nobody knows what is still real.
- Old bugs pile up without priority or environment.
- Epics are catch-alls instead of product modules.
- Before quarter planning, so the plan starts from a clean board.

## Say
- "Groom the IMS backlog"
- "Clean up Jira for E-realty, only tickets from this year"
- "Reorganize our epics into product modules"

## What you get
- A summary of counts per finding, then one table per finding with a proposed action per row.
- A proposed epic list (new epic → which epics merge into it).
- The approved changes applied in Jira, and a report in `product-workspace/outputs/backlog/<date>-<board>.md`.

## Example
```text
You: Groom the IMS backlog.

Claude: Stale 34 · Duplicates 6 · No epic 21 · Junk epics 2 · Bugs unlinked 9
Duplicates:
| Key      | Summary                 | Finding          | Proposed action           | Why            |
|----------|-------------------------|------------------|---------------------------|----------------|
| IMS-2203 | Price sync from sheet   | Duplicate        | Close as Duplicate of IMS-2561 | Same scope |
| IMS-1987 | Floor plan upload bug   | No epic          | Move to "Floor plans"     | Topic match    |
Approve all / some rows by number / none?
```

## Steps
1. You pick the board, the period and what "stale" means (default: no update for 90 days).
2. Claude pulls every open ticket and epic, quietly.
3. It shows the findings, each with a proposed action.
4. It proposes a clean epic structure.
5. You approve rows; it applies only those, one at a time, and reports what failed.
6. It saves the full before/after report.

## Good to know
- Nothing changes in Jira until you approve a table; new or renamed epics need their own yes.
- Delete only for obvious junk, and only after you approve that exact list in a separate message.
- Does not write new stories (`story`) or build the roadmap page (`roadmap`).
- A good first step before `quarter-plan`.

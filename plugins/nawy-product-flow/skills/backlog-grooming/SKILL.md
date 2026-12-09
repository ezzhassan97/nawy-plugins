---
name: backlog-grooming
description: Grooms any Jira board - the whole backlog or a period - finding dead and stale stories and bugs, duplicates, tickets with no epic, release or assignee, and junk epics ("Enhancements", "General tasks"); proposes a clean epic structure where each epic is a product module or topic, links bugs to their story and marks them prod vs non-prod with a priority; shows every proposed change as a table and applies only what the person approves (move, relabel, link, close; delete only on explicit approval of that exact list). Use when someone says groom the backlog, clean up Jira, backlog hygiene, "our board is a mess", reorganize epics, triage old bugs, or before quarter planning. Not for creating new stories (story) or the roadmap page (roadmap).
argument-hint: "[board or project] [period]"
---

# Backlog grooming

Read everything, change nothing until the person approves a table. Then apply exactly the approved rows, one at a
time, and report. Rules and JQL: `references/checks.md`. Jira tools: `../../references/jira.md`.

## 1. Scope (one message)

Board or project (default: the config's), whole backlog or a period (created/updated since), include bugs (yes),
and what "stale" means for them (default: no update for 90 days, not in an active sprint or release).

Jira not reachable → say so and stop. Over ~500 issues → say so and offer to go one epic or one period at a time.

## 2. Pull (quietly)

All open issues in scope with: key, type, summary, status, assignee, parent (epic), fix versions, created, updated,
priority, labels, environment fields, description's first 200 chars, links. And all epics with their child counts.

## 3. Findings (one screen, then detail)

Summary first: a table of counts per finding (stale, duplicates, no epic, no release, no assignee, junk epics, bugs
unlinked, bugs without env/priority). Then each finding as its own table with a **proposed action** per row:

| Key | Summary | Finding | Proposed action | Why |

Proposed actions are only: **move** to epic X, **set** release / assignee / priority / label, **link** bug → story,
**close** as Won't Do / Duplicate of X (with a comment saying why), **keep** (explicitly reviewed), **delete** (only
for obvious junk: empty tests, accidental copies).

## 4. Epic structure

Propose the clean epic list: each epic = one product module or topic (e.g. "Masterplans", "Floor plans", "Developer
sync"), 2–4 words, one-line description. Map every junk-epic child to a real epic. Show it as: new epic → which
existing epics merge into it → children count. Creating or renaming epics needs its own yes.

## 5. Apply (only approved rows)

The person approves per table (all / some rows by number / none). Apply with `editJiraIssue`,
`transitionJiraIssue`, issue links, comments; `executeDestructive` for delete only after they approve that exact
delete list in a separate message. After each table: what was done, what failed and why. Save the full report to
`<workspace>/outputs/backlog/<date>-<board>.md` (before/after counts, every change with its key).

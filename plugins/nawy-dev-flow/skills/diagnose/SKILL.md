---
name: diagnose
description: Finds the root cause of a bug in a Nawy product before anything is fixed - reproduces it (on staging read-only, or in a local worktree copy), traces it through the screen, the API call, the code and the data, and writes a short diagnosis with the cause at file:line, the fix options and the smallest one, then hands the fix to the start skill as a story. Use when the user reports a bug, something broken, wrong data on a screen, an error, "why does X happen", or a bug ticket to investigate. Read-only until the user picks a fix.
argument-hint: "[KEY-n or description]"
---

# Diagnose a bug

Read-only until the user picks a fix: no code changes, no data changes, no tickets moved. A production bug is looked
at only in the browser, read-only; never production data writes or queries.

## 1. Pin it down

From the ticket (`getJiraIssue`) or the user: where (environment, screen, record), steps, expected, actual, since
when. Missing a piece → ask once, multiple choice. Screenshots or a recording → read them.

## 2. Reproduce

- On staging (the deployed app, browser pane; the user signs in): do the steps, `read_network_requests` for the
  failing call (status, payload, response), `read_console_messages` for errors.
- Or locally: `start <folder> <KEY>` gives a copy; reproduce there. Data: `db` skill, SELECT only.
- Can't reproduce → say so with what was tried; ask for a record id or a recording.

## 3. Find the root cause

Use `/diagnosing-bugs` (mattpocock-skills) when installed. Otherwise: follow the failing call from the frontend
handler → the API route → the service → the query/data; read the code at the **deployed** branch (a UAT copy:
`node scripts/dev-flow.mjs uat-start <name>`, or `git show origin/<uat branch>:<file>`). Check recent changes there
(`git log -p --since=30.days -- <file>`). The cause is a line, not a guess: confirm it explains every symptom.
Grep every caller of the function at fault: the fix belongs where all callers route through.

## 4. Diagnosis (in chat; save to `<product-workspace>/outputs/bugs/<date>-<slug>.md` if they want it kept; paths: `../../references/workspace-layout.md`)

```
<Title>
Cause: <one sentence> — <repo>/<file>:<line>
Why it shows up as: <the symptom, traced>
Since: <commit / PR, if found>
Fix options:
1. <smallest fix at the root> (recommended) — <size>
2. <alternative> — <trade-off>
Also affected: <other callers / screens>
Test after the fix: <steps>
```

## 5. Hand over

The user picks: a bug story (the product plugin's `story` skill, or `start` files it), they fix it themselves
(`start <folder> <KEY>` then build the recommended fix test-first where the repo has tests), or it goes to the tech
lead as is. Never fix without that choice.

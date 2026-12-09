---
name: bug-fix
description: Fixes reported bugs end to end - takes Jira bug links, reproduces each one, finds the root cause with the diagnose skill, fixes it test-first in its own worktree copy, verifies, moves the ticket to code review and opens the PR through the end skill. Never merges. Use when the user says "fix IMS-2330", "fix these bugs", "fix the bugs from UAT", or gives bug ticket links to fix. Not for only explaining why a bug happens (diagnose) or finding new bugs (bug-scan).
argument-hint: "<KEY-n …> [folder]"
---

# Bug fix

One bug or a small related group per folder and PR. The fix goes into each repo's PR branch from `dev-flow.json`,
through `end`; nothing is merged or deployed here.

## 1. Read the bugs

`getJiraIssue` for each: steps, expected, actual, environment (prod / non-prod label), screenshots, comments, the
parent or linked story (the fix belongs to its intent). Missing steps → ask once. Several bugs → group the ones in
the same area; propose the grouping (one folder each), the user confirms.

## 2. A copy to work in

The bug's story branch still open (not merged) → `start <folder> <story branch>` to fix it there. Otherwise a new
branch named after the bug: `start <folder> <BUG-KEY>` (the `start` skill reads the ticket; it never re-files it).
Production bug → base from the branch production runs only if `dev-flow.json` says how (a hotfix flow); otherwise
ask the tech lead before anything — never target `main`/`prod` on your own.

## 3. Reproduce and find the cause

Run the `diagnose` skill (`../diagnose/SKILL.md`) for each bug: reproduce (locally in the copy, or on staging
read-only), trace to the cause at file:line, grep every caller, choose the smallest fix at the root. Can't reproduce
→ stop and report what was tried; don't fix a guess.

## 4. Fix (on the user's yes to the diagnosis)

1. The repo has tests → write the failing test that shows the bug first (`/mattpocock-skills:tdd`), then the fix.
2. The smallest change at the root (`ponytail`), in the repo's style (`conventions`). No refactors on the side.
3. Commit `<KEY>-<n>: fix <what>`. Then walk the bug's own steps again in the running copy: expected now happens.
4. Also check the siblings the diagnosis listed under "Also affected".
5. Stop and ask when the fix grows past the bug (another feature, shared code, > ~100 lines) or needs a schema change
   (the owner's yes, then the `db` skill's migration steps, local only).

## 5. Ship

1. Move the bug ticket(s) to the project's code-review status (`jira.statuses.review`; list the transitions, step
   through) and comment `Fixed in <branch>: <cause in one line>. PR to follow.` — on the user's yes.
2. `/nawy-dev-flow:end <folder>`: it runs `review`, opens the PR into each repo's PR branch with the bug keys in the
   title and "How to test" = the bug's steps, and messages the reviewer, all after the user's yes.
3. Report: per bug — cause, fix, test added (or why not), PR link, ticket status.

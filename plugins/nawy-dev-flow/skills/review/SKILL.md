---
name: review
description: Reviews and verifies a change in a Nawy repo before it ships - the repo's own rules, a correctness code review, a spec check against the Jira story, simplification, a security pass when the change touches logins, permissions, uploads or user data, and a real verification run (checks pass, the app runs, the feature works with data) - then a short verdict with what must be fixed. Orchestrates Claude Code's /code-review, /simplify and /security-review, mattpocock-skills code-review and ponytail-review; adds Nawy rules. Run by the end skill before any PR; also when the user says "review my change", "is this ready", "check before I open the PR". Not for a whole-repo health check (health) or someone else's merged PR.
argument-hint: "[folder or path]"
---

# Review before shipping

Runs on a worktree copy (`.worktrees/<folder>-<repo>`) or a path. The diff is `origin/<base>...HEAD` with `base` =
`repos[].base` from `dev-flow.json` (else `branches.base`). Read-only except the fixes the user agrees to. Never
pushes, never opens or merges a PR (that is `end`, and merging is the reviewer's).

## 1. Scope

`git diff --stat origin/<base>...HEAD` and the story (`getJiraIssue` on the key in the branch name). Say in two lines
what changed and against which story. Nothing changed → stop.

## 2. Rules first

The `conventions` skill's checklist for this repo (run it if this session hasn't). Every line of the checklist is
checked against the diff: structure, data, UI/design system, repo rules (IMS backend: `CODE-STANDARDS.md` R1–R18),
don'ts (no new dependency without a reason, formatters only on the branch's own files).

## 3. The reviews (use what is installed; say which ran)

1. **Correctness**: `/code-review` (Claude Code built-in) on the diff. Real bugs only: wrong condition, unhandled
   error, race, query without a limit, missing permission check.
2. **Spec**: `/mattpocock-skills:code-review` against the story (its Standards + Spec axes), when installed.
   Without it: check each requirement and acceptance criterion of the story against the diff yourself.
3. **Simpler**: `/simplify`, then `/ponytail-review` when installed. Accept only what keeps behaviour identical.
4. **Security** (only when the diff touches auth, roles, uploads, payments, secrets, user data or raw SQL):
   `/security-review`.
5. **Frontend** with `impeccable` installed and UI changed: `/impeccable audit` on the changed screens, design system
   only (never invent components).

Merge the findings into one list; drop duplicates and style nits the repo's linter already enforces.

## 4. Verify (proof, not opinion)

1. The repo's `checks` from `dev-flow.json` in the copy (lint, type-check, test, build). A check already failing on
   the base branch → note it, don't fix unrelated code.
2. The app runs: backend health route → 200; frontend preview loads the changed screen.
3. The feature works: walk the story's acceptance criteria in the running copy (browser pane: `read_page`,
   `read_network_requests` for the calls → 200 with the expected data). Screenshots of changed screens for the PR.
4. A schema change → confirm it ran down and up on the **local** database (`db` skill); never elsewhere.

A step that can't run (the app won't start, no data, no access) → the verdict says "not verified: <what, why>";
never "Ready: yes" without step 4.

## 5. Verdict

```
Review: <folder> (<repo> <base>…<branch>, <n> files)
Ready: yes / after fixes
Must fix: 1. <file:line> <what> — <why it matters for users>
Should fix: …
Left as is (goes in the PR's Notes for the reviewer): … — <why>
Verified: checks ✓ · app ✓ · acceptance 4/4 ✓ · screenshots: <where>
Ran: conventions, /code-review, /mattpocock-skills:code-review, /simplify, /security-review (or why not)
```

Fix "must fix" items on the user's yes, commit `<KEY>-<n>: review fixes`, run step 4 again. Keep the verdict in the
chat; save it to `<product-workspace>/outputs/code-reviews/<date>-<KEY>-<slug>.md` only if asked
(`../../references/workspace-layout.md`). Called by `end` → hand back the verdict and the notes for the PR.

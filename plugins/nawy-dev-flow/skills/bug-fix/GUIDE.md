---
title: Fix reported bugs
category: Test and fix
who: Everyone
---
## What it does
Fixes Jira bugs end to end. It reads each bug, reproduces it, finds the root cause with `diagnose`, writes a failing test first where the repo has tests, makes the smallest fix in its own copy, verifies it, and opens the PR through `end`.
## Use it when
- UAT or a bug scan filed bugs on your story
- A bug ticket is assigned to you
- A few small bugs sit in the same area
## Say
- "Fix IMS-2590"
- "Fix the bugs from UAT on IMS-2561"
- "Fix these bugs: IMS-2590, IMS-2591"
## What you get
- A diagnosis per bug to approve before any fix
- The fix and a test on a branch, in a copy under `repos/.worktrees/`
- The bug ticket moved to code review with a comment (on your yes)
- A PR through `end`, with the bug's steps as "How to test"
## Example
```text
You: fix IMS-2590

Claude: IMS-2590 belongs to IMS-2561, whose branch is still open → fixing there (copy "filters")
Reproduced locally ✓. Cause: units.service.ts:142 uses "from" twice.
Fix: use "to" (1 line) + a test that fails today. Go ahead? (yes/no)
You: yes
Claude: Test fails before ✓ passes after ✓ · walked the bug's steps: only units in range ✓
Also checked: units export now correct too
Next: move IMS-2590 to Code Review and run end for the PR? (yes/no)
| Bug      | Cause                     | Test added | PR    | Status      |
| IMS-2590 | wrong date in the query   | yes        | #815  | Code Review |
```
## Steps
1. Reads each bug and its story; groups bugs in the same area (you confirm).
2. Starts a copy: the story's open branch, or a new branch named after the bug.
3. Reproduces and diagnoses each bug; stops if it can't reproduce.
4. On your yes: failing test, smallest fix, re-walks the bug's steps.
5. Moves the ticket and opens the PR through `end`, both on your yes.
## Good to know
- Never merges and never targets main or prod; a production hotfix waits for the tech lead.
- Stops and asks if the fix grows past the bug or needs a database change.
- No refactors on the side.
- Only want the cause? Use `diagnose`. Looking for new bugs? `bug-scan`.

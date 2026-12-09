---
title: Check the release
category: Test and fix
who: PM
---
## What it does
After a release, it opens each released story on the live production app and checks its acceptance criteria on screen, without changing any data. Stories that pass move to Done; a story that fails gets a Production Bug filed on it.
## Use it when
- A release just went out and you want proof it works live
- A story is in Released and should not go to Done unchecked
- Someone asks "is it working on production?"
## Say
- "Release check for what went live today"
- "Check IMS-2561 on production"
- "Verify release 4.12 on prod"
## What you get
- A check plan to approve first, then a pass / fail table per story
- The report at `outputs/bugs/<date>-release-check-<slug>.md`, screenshots next to it
- On your yes: passed stories moved to Done with a comment; a Production Bug per failure, linked to its story
## Example
```text
You: release check for what went live today

Claude: 3 stories are in Released since yesterday. Plan: 13 checks, 2 need a write (skipped unless you say yes).
... after your yes ...
Release check on production — 2026-12-09
| Story    | Checks | Result                                   | Next                 |
| IMS-2561 | 5/5    | Passed                                   | move to Done?        |
| IMS-2570 | 3/4    | Failed: export ignores the date filter   | file Production Bug? |
| IMS-2574 | 2/4    | Incomplete: 2 checks need a write        | you check them       |
Move IMS-2561 to Done and file the bug on IMS-2570?
```
## Steps
1. Finds the released stories (keys, a fix version, or the last 3 days) and confirms they are really on prod.
2. Shows the check plan: one row per acceptance criterion, marked read-only or needs a write.
3. You sign in to production; it walks each check in the browser and reads the calls and console.
4. Reports pass / fail / not checked per story and saves the report.
5. On your yes: moves passed stories to Done and files a Production Bug for each failure.
## Good to know
- Production is read-only: it never creates, edits, deletes or submits anything unless you approve that exact check.
- A story with a failed or unchecked item is never moved to Done.
- Customer names, phones and emails are masked in the report.
- Testing before release is `uat-start` and `bug-scan`; fixing the bug is `bug-fix`.

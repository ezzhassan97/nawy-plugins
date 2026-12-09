---
title: Hunt for bugs
category: Test and fix
who: PM
---
## What it does
Tests a feature or a set of stories for bugs, on staging (what testers see) or in a local copy. It checks the screens, the API calls behind them and the data, writes a bug report, and files Jira bugs only for the findings you approve.
## Use it when
- A feature is on staging and you want it shaken out before UAT
- You suspect a story is broken somewhere
- You want reported bugs re-tested
## Say
- "Bug scan IMS-2561 on staging"
- "Find bugs in the units export"
- "Is IMS-2440 broken anywhere?"
## What you get
- A test plan to approve first, then a numbered findings list with severity
- The report at `outputs/bugs/<date>-bug-scan-<slug>.md`, screenshots next to it
- Jira bugs (only on your yes), each linked to its story and labelled `prod` or `non-prod`
## Example
```text
You: bug scan IMS-2561 on staging

Claude: Bug scan: IMS-2561 on staging @ 9c1e2b7 — 2026-12-09
Passed: 1, 2, 4–9
1. [High] Units list: delivery-date filter ignores the end date
   Env: non-prod: staging · Story: IMS-2561 · Steps: Units → Filters → pick a range → Apply
   Expected: only units in range · Actual: units after the end date show · Cause: units.service.ts:142
2. [Low] Filters: Arabic project names overflow the chip
Which are real, and their priority? I'll file only those.
```
## Steps
1. Reads the stories (or finds the feature's screens in the code) and picks staging or local.
2. Shows a numbered test plan: each requirement, then edge cases.
3. Tests each check on screen, in the network calls and in the data.
4. Reports the findings and saves the report.
5. You pick the real ones; it shows each Jira draft and files it on yes.
## Good to know
- Never changes code. Test records on staging are named `BUGSCAN-TEST …`.
- Production is only looked at in the browser, read-only, when you say the bug is there.
- You sign in to staging yourself.
- Next: `bug-fix` to fix the filed bugs; the formal story test is `uat-start`.

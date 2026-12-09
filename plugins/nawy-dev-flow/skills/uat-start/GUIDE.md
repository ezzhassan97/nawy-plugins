---
title: Run UAT on staging
category: Test and fix
who: PM
---
## What it does
Runs user acceptance testing (UAT: checking a story does what was asked) on the deployed staging app. It confirms the story is really deployed, tests every requirement in the browser, the API calls and the data, reports findings, and files the bugs you approve as Jira sub-tasks with screenshots.
## Use it when
- Stories are waiting in the product-testing status
- A story came back from fixes and needs a re-test
- You want to test a specific story on staging
## Say
- "UAT IMS-2561"
- "Test the stories waiting for product testing"
- "Re-test IMS-2561 on staging"
## What you get
- A test plan to approve first
- Findings in the chat, numbered, with steps, expected, actual and the cause when visible
- Jira `[Bug]` sub-tasks under the story, only for findings you approve
- Kept as a file in `outputs/uat/` only if you ask
## Example
```text
You: UAT IMS-2561

Claude: IMS-2561 is on staging (PR #812 merged, deployed at 9c1e2b7) ✓
Test plan
1. Filter by delivery date → only units in range (API /units?deliveryFrom=…)
2. Clear filters → full list, page 1
3. Arabic project name in a filter chip
… (11 checks) — add or cut anything?

You: go
Claude: 1. [High] Units list: end date ignored
   Req 2.1 · Steps: Units → Filters → range → Apply · Expected: in range · Actual: later units shown · Cause: units.service.ts:142
Passed: 2–11. Which are real bugs, and their priority?
```
## Steps
1. Checks staging answers and opens it; you sign in.
2. Picks the stories (given, or the ones waiting for UAT).
3. Makes read-only copies of the staging code and confirms each story is deployed.
4. Reads the story and what was built; shows a test plan.
5. Tests each check; test data is named `UAT-TEST …`.
6. Reports; files the approved bugs as sub-tasks.
## Good to know
- Never changes code, not one character; the copies are read-only.
- Not merged or not deployed → the story is skipped, with the reason.
- Nothing is filed before you say which findings are real.
- Finish with `uat-end`. One known bug's cause → `diagnose`.

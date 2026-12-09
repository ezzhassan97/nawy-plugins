---
title: Find a bug's cause
category: Test and fix
who: Everyone
---
## What it does
Finds the real reason a bug happens before anyone fixes it. It reproduces the bug (on staging read-only, or in a local copy), follows it from the screen through the API and code to the data, and writes a short diagnosis with the exact line at fault and the smallest fix.
## Use it when
- A screen shows wrong data and nobody knows why
- You got a bug ticket and want to understand it first
- You need to tell the tech lead how big a fix is
## Say
- "Why does the units page show 0 available?"
- "Diagnose IMS-2590"
- "Investigate this error on the reservations page"
## What you get
- A diagnosis in the chat: cause at file:line, why it shows up, since when, fix options
- Other screens affected by the same cause
- Saved to `outputs/bugs/<date>-<slug>.md` if you want it kept
## Example
```text
You: diagnose IMS-2590

Claude: End date ignored in the delivery-date filter
Cause: the query uses "from" twice instead of "to" — ims-backend/src/units/units.service.ts:142
Why it shows up as: units delivered after the end date stay in the list
Since: PR #812 (IMS-2561)
Fix options:
1. use the "to" value in the query (recommended) — 1 line + a test
2. filter again on the frontend — hides it, leaves the API wrong
Also affected: the units export uses the same query
Test after the fix: Units → Filters → pick a range → only units in range
What next: a bug story, you fix it (start), or send to the tech lead?
```
## Steps
1. Pins down where, steps, expected and actual (asks once if something is missing).
2. Reproduces it on staging or in a local copy.
3. Traces the failing call to the line at fault and checks every caller.
4. Writes the diagnosis with the smallest fix first.
5. You choose: a bug story, fix it yourself, or hand to the tech lead.
## Good to know
- Read-only until you pick a fix: no code, data or ticket changes.
- Can't reproduce → it says what it tried and asks for a record id or recording.
- Production is looked at only in the browser, read-only.
- To fix it end to end → `bug-fix`.

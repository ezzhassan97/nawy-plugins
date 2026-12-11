---
title: File a bug
category: Discover and define
who: PM | PO
---
## What it does
Turns something broken you saw, or a user's complaint, into one clear Jira bug: steps to reproduce, expected vs actual, environment, severity and the screenshot. It checks first that the bug isn't already filed.

## Use it when
- You found something broken in the app.
- A user or the sales team reported a problem.
- You have a screenshot or recording of something wrong.

## Say
- "File a bug: the units filter resets when I change page"
- "A user says the brochure upload fails, log it"
- "This is broken" (with a screenshot)

## What you get
- A duplicate check against open Jira bugs.
- A bug write-up in `product-workspace/outputs/bugs/`.
- The Jira Bug with screenshots, created on your yes, and its link.

## Example
```text
You: File a bug: the units filter resets when I change page (screenshot)

Claude: Checked open bugs: no match.
Units table: filter resets after paging (High: sales lose their filter many times a day)
1. Open Inventory → Units, filter Compound = "Mountain View"
2. Go to page 2
Expected: the filter stays. Actual: all units show, filter chip gone.
Env: production, Chrome. File it in IMS, unassigned for triage?
```

## Steps
1. Reads what you saw and asks only what is missing to reproduce it.
2. Searches Jira for the same bug.
3. Writes the report and shows it.
4. On your yes: creates the Jira Bug with the evidence.

## Good to know
- One bug per ticket.
- Never puts passwords or customer personal data in the ticket.
- To test a whole story use `uat-start` or `bug-scan`; to find the cause in code use `diagnose` (dev flow).

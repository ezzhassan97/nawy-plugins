---
title: Meeting notes to action items
category: Plan
who: PM | PO
---
## What it does
Turns meeting notes or a transcript into clear decisions, action items with owners and dates, and open questions. On your yes it files the action items as Jira tasks and drafts the recap message.

## Use it when
- You just left a meeting and have rough notes or a transcript.
- You need to know what was decided and who does what.
- You want tickets made from what was agreed.

## Say
- "Turn these notes into action items"
- "What did we decide in this meeting?"
- "Make Jira tasks from this transcript"

## What you get
- A Markdown summary in `product-workspace/outputs/meetings/`: decisions, action items table, open questions.
- Jira tasks for the items you approve.
- A short recap message for Slack or WhatsApp, as a draft.

## Example
```text
You: Turn these notes into action items (pastes notes)

Claude: # Units pricing sync, 11 Dec
Decisions: 1. Show price per m² on the unit card (sales asked twice).
| # | What                       | Owner  | Due    |
| 1 | Story for price per m²     | Sara   | 15 Dec |
| 2 | Check the data in 3 compounds | Omar | 14 Dec |
Open: who owns the old price field? → tech lead
File #1 and #2 as Jira tasks?
```

## Steps
1. Reads the notes and asks only what blocks the summary.
2. Writes decisions, action items and open questions.
3. Saves and shows it.
4. On your yes: Jira tasks, then a recap draft.

## Good to know
- Never invents an owner or a date: unclear items say "(to confirm)".
- Nothing is filed or sent without your yes.

---
name: meeting-notes
description: Turns a meeting's notes, transcript or recording summary into decisions, action items (owner, due date) and open questions, saved in the product workspace; on a yes files the action items as Jira tasks and drafts the recap message for Slack or WhatsApp. Use when someone pastes or shares meeting notes, a transcript or a Fireflies/Meet summary, or says "turn these notes into action items", "what did we decide", "recap the meeting", "make tickets from this meeting". Not for one detailed ticket (story) or a full spec (prd).
argument-hint: "[notes, transcript or file]"
---

# Meeting notes → decisions and tasks

Product: from the config's `products` (first one) unless named. Never invent a decision, owner or date: unclear →
write "(to confirm)" and list it under open questions.

## 1. Read

Notes pasted, a file (txt, md, docx, pdf), or a transcript. Long transcript → skim for decisions ("we'll", "agreed",
"let's"), owners ("X will"), dates, numbers and disagreements. Ask once, in one message, only what blocks the
summary (who "he" is, which product).

## 2. Write

```markdown
# <Meeting name>, <date>
People: <names>

## Decisions
1. <decision>, <why in a few words>

## Action items
| # | What | Owner | Due | Jira |
|---|---|---|---|---|

## Open questions
- <question> → <who answers>
```

Save to `<productWorkspace>/outputs/meetings/<YYYY-MM-DD>-<slug>.md` and show it.

## 3. On yes only

- **Jira**: one Task per action item the person picks, with `../../references/jira.md` (assignee = owner, due =
  the date or the defaults, no epic unless asked). Show the list first; create only the ones they approve.
- **Recap**: a short message (decisions, who does what by when) for Slack or WhatsApp, in the person's language.
  Draft only; they send it, or Claude sends it with the Slack connector after a second explicit yes.

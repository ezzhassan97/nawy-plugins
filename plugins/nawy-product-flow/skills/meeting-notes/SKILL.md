---
name: meeting-notes
description: Turns a meeting's notes, transcript or recording summary into decisions, action items (owner, due date) and open questions, saved in the product workspace; on a yes files the action items as Jira tasks and drafts the recap message for Slack or WhatsApp. Use when someone pastes or shares meeting notes, a transcript or a Fireflies/Meet summary, or says "turn these notes into action items", "what did we decide", "recap the meeting", "make tickets from this meeting". Not for one detailed ticket (story) or a full spec (prd).
argument-hint: "[notes, transcript or file]"
---

# Meeting notes → decisions and tasks

Product: the one named, else the first in the config's `products` (`../../references/nawy-config.md`); no config →
ask the product (IMS, E-realty or Listing) and go on, and suggest `setup` once at the end. Never invent a decision, owner or date:
unclear → write "(to confirm)" and list it under open questions. Relative dates ("by Sunday", "Thursday") → real
dates from the meeting date (Cairo week starts Sunday).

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

Save to `<workspace>/outputs/meetings/<YYYY-MM-DD>-<slug>.md` (`../../references/workspace-layout.md`; create the
folder if missing) and show it.

## 3. On yes only

- **Jira**: one Task per action item the person picks (`../../references/jira.md` for the project's Task type id):
  summary, a 2-line description naming the meeting and date, assignee, due date. No story template, reviewer or
  release. No epic unless they pick one (without it the Task stays in Open). Owner names: search Jira users; several
  or no matches → show the candidates (people active in the project first) and ask, never pick one. No date → suggest
  today + 7 days. Show the list first; create only the ones they approve, then write the keys in the Jira column and
  save again. A "task" that is really a feature → offer `story` instead.
- **Recap**: a short message (decisions, who does what by when) for Slack or WhatsApp, in the person's language.
  Draft only; they send it, or Claude sends it with the Slack connector after a second explicit yes.

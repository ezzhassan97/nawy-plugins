---
title: Write a user story
category: Discover and define
who: PM
---
## What it does
Writes one user story in the squad's format (Objective, Requirements, References, Testing) from screenshots, a screen recording, a description or a mix. It describes what the feature does, precisely enough that a developer builds it and a tester checks it without asking, and then offers to file it in Jira.

## Use it when
- You have design screenshots or a recording and need the ticket written.
- You need a backend or data story with no design (a cleanup, a migration).
- A developer needs clear requirements and acceptance criteria.
- You want the story filed in Jira with assignee, release and epic.

## Say
- "Write a story from these screenshots"
- "Story for a Resync button on the developers page in IMS"
- "Write requirements for cleaning duplicate compounds"

## What you get
- The full story in the chat and saved to `product-workspace/outputs/stories/<date>-<title>.md`.
- A list of "(to confirm)" questions.
- On your yes, a Jira story with assignee, code reviewer, due date, release, epic and screenshots.

## Example
```text
You: Story from these 3 screenshots of the new Developers page.

Claude: # Developers Page
## 1. Objective
Ops can find any developer and see its compounds in one place ...
## 2. Requirements
### 2.1 Entry Point
1. Sidebar → `Developers`.
### 2.2 Table
| Column    | Shows             | Behaviour            |
| Name      | Developer name    | Click opens details  |
## 4. Testing
- [ ] Search "Palm" shows only matching developers.
(to confirm) Default sort: name or last updated?
File it in Jira? Assignee? Release: [1] January 2027 ... Epic: [1] Developer sync ...
```

## Steps
1. Claude reads what you gave: each screenshot, the recording's frames, or your description.
2. It writes the story: objective, numbered requirements, references, acceptance criteria.
3. It shows it, saves it and lists the open questions.
4. It asks in one message: file in Jira, with assignee, release, epic and due date.
5. Only on yes, it files the story and gives you the link.

## Good to know
- Never describes colours or fonts; the look lives in the design (`design`).
- A big story (over ~10 acceptance criteria) gets an offer to split it.
- Not `prd` (a whole feature) or `visual-spec` (a flow as a page).
- Nothing reaches Jira without your yes.

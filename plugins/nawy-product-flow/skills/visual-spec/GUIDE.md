---
title: Explain a flow visually
category: Design
who: Everyone
---
## What it does
Turns requirements, a flow or a system into one interactive page you understand in a skim: a few "In short" bullets, then diagrams that move (a flow you click step by step, states, before → after, where data goes), then detail tables and open questions.

## Use it when
- A flow has branches or states that words explain badly.
- You want to show management or the squad how a process changes, before → after.
- Developers need to see how an integration or pipeline works.
- A PRD or story needs a picture to link to.

## Say
- "Visual spec of the data issue reporting flow"
- "Explain the developer price sync visually for the squad"
- "Show the listing approval states as a page"

## What you get
- A short proposal in the chat: the question it answers and 2-4 views (tabs).
- One page in `product-workspace/outputs/visual-specs/<topic>/index.html`, each step linkable.
- On your yes, the page on the site's References section through `publish`.

## Example
```text
You: Visual spec of how wrong data gets reported and fixed in IMS. Source: the PRD.

Claude: Question: how does a data issue go from reported to fixed? Readers: ops and squad.
Views:
1. Flow: Report → Triage → Fix → Verify → Closed (click each step)
2. States: Open, In review, Fixed, Rejected
3. Before → After: chats and sheets vs one-click report
4. Rules: who can report, who fixes, SLA (to confirm)
Build these 4?
```

## Steps
1. Claude proposes the question, readers, views and sources in one message.
2. You agree the views (it never draws a flow from guesses).
3. It fills the page template: steps, states, before/after, rules.
4. It checks every step and tab on desktop and mobile.
5. It gives you the path; the same topic later updates the same page.

## Good to know
- Explains how things work; it does not design screens (that is `design`).
- Not `prd` (the spec in words) or `story` (one Jira ticket).
- Facts come only from the sources you give; unknowns go to Open questions.
- Sharing goes through `publish`.

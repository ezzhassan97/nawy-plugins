---
title: Plan the next sprint
category: Plan
who: PM | PO
---
## What it does
Proposes the next sprint: a goal, what fits the squad's capacity (must, should, if time), what carries over, what isn't ready, and the risks. On your yes it puts the tickets into the sprint in Jira.

## Use it when
- Sprint planning is coming up.
- You want to know how much the squad can take.
- You need a sprint goal management understands.

## Say
- "Plan next sprint for IMS"
- "What should go in the sprint?"
- "We have 4 devs and Thursday off, plan the sprint"

## What you get
- A sprint plan in `product-workspace/outputs/sprints/`: goal, capacity, must/should/if time, carry-over, risks.
- On your yes: the tickets moved into the sprint.
- A short message for the squad channel, as a draft.

## Example
```text
You: Plan next sprint for IMS, 4 devs, Thursday off

Claude: Sprint 24, 14–25 Dec. Goal: sales can filter units by delivery date.
Capacity 4 × 8 days; last 3 sprints did 14, 12, 15 tickets → plan 12.
Must: IMS-2601, IMS-2604 (carry-over), Bug IMS-2610 · Should: IMS-2612 · If time: IMS-2615
Not ready: IMS-2620 (no design). Move these into Sprint 24?
```

## Steps
1. Reads the sprint, backlog, bugs and quarter plan from Jira.
2. Asks capacity in one message.
3. Proposes goal and scope with ~20% slack.
4. On your yes: moves the tickets into the sprint.

## Good to know
- Never starts or closes a sprint.
- Stories without acceptance criteria stay out of Must.
- To clean the backlog first use `backlog-grooming`.

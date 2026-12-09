---
title: Write a PRD
category: Discover and define
who: PM
---
## What it does
Writes a PRD (product requirements document) for a feature bigger than one ticket: the problem, the metric to move, flows, requirements, data rules, edge cases and rollout. It is grounded in the product's real screens, Jira and code, and marks anything unknown "(to confirm)" instead of guessing.

## Use it when
- A feature spans several screens or stories and needs one shared definition.
- Developers, testers and management each need to find their part fast.
- You picked an option in `ideate` and now need it written up.
- You want the feature split into stories afterwards.

## Say
- "Write a PRD for the floor plan library in IMS"
- "Spec out developer price sync properly"
- "Turn this idea note into product requirements"

## What you get
- A PRD in `product-workspace/outputs/prds/<feature>/prd.md`, shown in the chat.
- A list of "(to confirm)" questions, each with who should answer it.
- On your yes, the split into stories (each written with `story`).

## Example
```text
You: PRD for developer price sync in IMS. Deadline: January release.

Claude: # Developer price sync — PRD
## In short
- Prices go stale because ops copy them from developer sheets by hand.
- We sync prices from each developer's feed daily.
- Worked if 90% of prices are under 24 h old (Assumed target).
## Requirements
1. Sync (Must) 1.1 Daily job per developer feed ...
## Open questions
- Which developers send feeds today? (to confirm, ops lead)
Split it into stories?
```

## Steps
1. Claude asks once: the problem and who has it, the metric, deadline, out of scope.
2. It reads the idea note, related Jira tickets, current screens and code (read-only).
3. It writes the PRD in the standard sections.
4. It saves it, shows it and lists the open points.
5. Optional: it proposes a story split and waits for your yes.

## Good to know
- Not `story` (one buildable ticket) and not `visual-spec` (the same knowledge as a clickable picture); it can link both.
- Never invents a number or a behaviour.
- Later rounds update the same file.
- Sharing goes through `publish`.

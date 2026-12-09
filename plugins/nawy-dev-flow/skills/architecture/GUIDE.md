---
title: Map the code
category: Review and quality
who: Everyone
---
## What it does
Explains how a repo or one module is built, in plain language: the parts, how a request flows from the screen to the database, and the riskiest spots. If you want a refactor, it plans it as a ladder of small, safe PRs that each ship on their own, never a big rewrite.
## Use it when
- You are about to build a big feature that touches shared code
- The squad says "this module is a mess" and you want a plan
- You want to understand how a screen gets its data
## Say
- "Map the IMS backend"
- "How is the units module structured?"
- "Plan a refactor of the listing import"
## What you get
- A short map in the chat: parts, one traced flow with file:line, the 3 riskiest spots
- A refactor ladder table (PR, what changes, risk, proof it's safe, size)
- Saved to `outputs/architecture/<date>-<repo>-<module>.md`; an optional diagram
## Example
```text
You: map how a unit gets saved in IMS

Claude: Flow: Unit form (UnitForm.tsx:120) → PUT /units/:id → units.controller.ts:45
        → units.service.ts:210 → units table (MySQL)
Riskiest: units.service.ts (changed 38 times in 90 days, used by 14 files)
Plan
| # | PR                                   | Changes    | Risk | Proof            | Size |
| 1 | add tests around unit save           | tests only | none | pass on main     | S    |
| 2 | move price rules out of the service  | internal   | low  | same tests pass  | S    |
Saved: outputs/architecture/2026-12-09-ims-backend-units.md. Pick a step to turn into a story?
```
## Steps
1. Reads the repo's rules, folder tree, entry points and data layer.
2. Traces one real flow end to end with file and line at each hop.
3. Names the problems and what they cost the squad, with evidence.
4. Plans the top 1–3 problems as a ladder of small PRs.
5. Saves the map and plan; a step you pick becomes a story through `start`.
## Good to know
- Read-only; it never starts a step, files tickets or opens PRs without your yes.
- A database change is always its own step and needs the owner's yes.
- The tech lead sees the whole ladder before step 1.
- A quick health or dead-code report is `health`.

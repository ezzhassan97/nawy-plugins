---
title: Design screens
category: Design
who: PM
---
## What it does
Product design without a designer. It learns the product's own design language from the real frontend, keeps one design artifact per product with the Design System as its first page, and designs new screens, flows and clickable prototypes with every state side by side. An audit mode scores how consistently the product follows its design system.

## Use it when
- You need a screen, table, drawer or pop-up mocked up before writing the story.
- You want a clickable prototype of a flow for review.
- You want the product's design system written down as a page.
- You want to know how consistent the UI is and what to fix first.

## Say
- "Design the developers page for IMS"
- "Make a clickable prototype of the report-an-issue flow"
- "Run a design audit on the IMS frontend"

## What you get
- A scope message first: the flow's steps, the states and the format (prototype, boards or prototype repo).
- A new page in the product's design artifact (or `product-workspace/outputs/designs/<name>/`).
- In audit mode: `product-workspace/outputs/designs/audit-<date>.md` with a 0-100 score and a fix list.

## Example
```text
You: Design the developers page for IMS.

Claude: Scope:
1. Sidebar → Developers → table → click a row → details drawer
States: empty, loading, filled, long names, error.
Format: [A] clickable prototype (recommended) / [B] boards side by side / [C] prototype repo PR

(after you pick A)
Done: page "Developers" added to the IMS design artifact.
Reused: ImsTable, ImsDrawer, filter chips. New: "Sync status" pill (called out).
Next: `story` to write it up with this design linked.
```

## Steps
1. Claude reads the design rules learned so far and the frontend repo (read-only).
2. It agrees the flow, states and format with you.
3. It builds the screens with the product's own components and real-looking Nawy data.
4. It clicks through every step on desktop and mobile.
5. It hands over the link with what is new and what is reused.

## Good to know
- Never invents what the design system already has; anything new is called out.
- Your corrections are saved as design rules for next time.
- Not `visual-spec` (how a flow works as a diagram page); `story` links the design.
- Production code changes are for developers (nawy-dev-flow), not this skill.

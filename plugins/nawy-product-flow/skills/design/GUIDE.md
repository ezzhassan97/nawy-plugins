---
title: Design screens
category: Design
who: PM
---
## What it does
Product design without a designer. It learns the product's own design language from its repo skill and the design artifact's Design System page, then designs new screens, flows and clickable prototypes with every state side by side, as new pages of that artifact.

## Use it when
- You need a screen, table, drawer or pop-up mocked up before writing the story.
- You want a clickable prototype of a flow for review.
- You want a new page or flow to look like the rest of the product.

## Say
- "Design the developers page for IMS"
- "Make a clickable prototype of the report-an-issue flow"
- "Prototype the bulk upload drawer"

## What you get
- A scope message first: the flow's steps, the states and the format (prototype, boards or prototype repo).
- A new page in the product's design artifact (or `product-workspace/outputs/designs/<name>/`).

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
- The design system page, a design audit, the component library and guardrails: `nawy-design-flow`.

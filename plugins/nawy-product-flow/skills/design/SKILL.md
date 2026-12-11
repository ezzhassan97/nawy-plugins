---
name: design
description: Designs new screens, flows and clickable prototypes in the product's own design system, in Claude artifacts instead of Figma - adds them as pages of the product's ONE design artifact, built from its Design System page, every state side by side, real-looking Nawy data; and updates the product's design rules as it learns. Use when someone asks to design, mock up, wireframe or prototype a screen, flow, table, drawer or pop-up, or uplift a page's UI. Not for the design system itself, a design audit, the component library or guardrails (nawy-design-flow), production code changes (nawy-dev-flow) or a flow explainer (visual-spec).
argument-hint: "[screen or flow]"
---

# Design

**What the screens look like**, in the product's own design language. Not `visual-spec` (how a flow works, as a
diagram page) or `story` (the behaviour in words for Jira, which links this design).

Rule one: **never invent what the design system has.** New screens use the product's components, patterns and
tokens; anything new is called out as new. The design system itself (the artifact's Design System page, a design
audit, the component library, the repo guardrails) belongs to `nawy-design-flow`: no Design System page yet → offer
`/nawy-design-flow:setup` first.

## Learn the product's design language (read-only)

1. `<workspace>/references/design-rules.md` (the rules learned so far) and the design artifact
   (`productFlow.<product>.designArtifact`), if they exist.
2. The frontend repo (`productFlow.<product>.frontendRepo`; IMS `nawy-inventory-frontend` React + MUI, E-realty
   `3d-model-building` Next.js, mobile `nawy-suite-mobile` Flutter): the repo design skill first (made by
   `nawy-design-flow:guard`; IMS: `.agents/skills/ims-design-system`), tokens, the shared component folder, and the
   closest existing screen as the template.
3. No repo access → ask for 3 screenshots of existing screens and copy their patterns.

## Design a screen

1. **Scope (one message)**: the flow as numbered steps, the screens and states (empty, loading, filled, error, long
   values, Arabic/RTL where it matters), and the format: **A** clickable prototype (recommended for flows), **B**
   boards side by side (for review), **C** changes in the product's prototype repo (on a branch, via a PR).
2. **Build**: the product's own look, real-looking Nawy data (compounds, developers, prices in EGP), never lorem. Built only from the artifact's DS-* boards; a missing piece is called out (and belongs in `nawy-design-flow:library`).
   Best practice by default: one primary action per area, clear empty states, labels above fields, tables with
   search/filter/sort where lists exceed ~20 rows, destructive actions last and confirmed. Wrappers and boards use
   the Nawy artifact style (`../../references/design-style.md`). Add it as a page in the design artifact (or
   `<workspace>/outputs/designs/<kebab-name>/index.html`).
3. **Check**: click every step at 1440 and 390 px, no console errors, nothing overflowing. `/impeccable critique` then
   `/impeccable polish` when installed; keep fixes inside the design system.
4. **Hand over**: path or link, 3 lines (what's new vs reused). Next: `story` (it links the design).

## Learning

Whenever the person corrects a design ("tags are pills", "dates go in the body, not the footer"), add one line to
`<workspace>/references/design-rules.md` with the date, and say so. A rule that applies to every product → offer
`improve-flow`.

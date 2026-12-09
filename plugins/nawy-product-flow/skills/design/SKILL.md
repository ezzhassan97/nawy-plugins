---
name: design
description: Product design without a designer, in Claude artifacts instead of Figma - keeps ONE design artifact per product whose first page is the Design System (tokens, components, patterns, learned from the real frontend); designs new screens, flows and clickable prototypes in the product's own design language and best practice, every state side by side; "design audit" mode scans the frontend repo (read-only) and scores how coherently the product follows its design system with a prioritized fix list; and updates the product's design rules as it learns. Use when someone asks to design, mock up, wireframe or prototype a screen, flow, table, drawer or pop-up, make or update the design system page, run a design audit or UI consistency check, or uplift a page's UI. Not for production code changes (nawy-dev-flow) or a flow explainer (visual-spec).
argument-hint: "[screen | system | audit]"
---

# Design

**What the screens look like**, in the product's own design language. Not `visual-spec` (how a flow works, as a
diagram page) or `story` (the behaviour in words for Jira, which links this design).

Rule one: **never invent what the design system has.** New screens use the product's components, patterns and
tokens; anything new is called out as new. Modes: **design** (default), **system**, **audit**.

## Learn the product's design language (every mode, read-only)

1. `<workspace>/references/design-rules.md` (the rules learned so far) and the design artifact
   (`productFlow.<product>.designArtifact`), if they exist.
2. The frontend repo (`productFlow.<product>.frontendRepo`; IMS `nawy-inventory-frontend` React + MUI, E-realty
   `3d-model-building` Next.js, mobile `nawy-suite-mobile` Flutter): theme/tokens file, shared component folder, a
   repo design skill if present (IMS: `.agents/skills/ims-design-system` with its `ims-tokens.ts` and `Ims*`
   components), and the closest existing screen as the template.
3. No repo access → ask for 3 screenshots of existing screens and copy their patterns.

## Mode: system (one artifact per product)

Build or update the product's design artifact with `references/design-system-page.md`: page 1 Design System
(tokens, type scale, components with live examples and do/don't, patterns), then one page per design. Publish it as a
Claude artifact when the artifact tools are available (else one HTML file in `<workspace>/outputs/designs/system/`),
save its link in `productFlow.<product>.designArtifact`. Updating = the same artifact, new version; never a copy.

## Mode: design

1. **Scope (one message)**: the flow as numbered steps, the screens and states (empty, loading, filled, error, long
   values, Arabic/RTL where it matters), and the format: **A** clickable prototype (recommended for flows), **B**
   boards side by side (for review), **C** changes in the product's prototype repo (on a branch, via a PR).
2. **Build**: the product's own look, real-looking Nawy data (compounds, developers, prices in EGP), never lorem.
   Best practice by default: one primary action per area, clear empty states, labels above fields, tables with
   search/filter/sort where lists exceed ~20 rows, destructive actions last and confirmed. Wrappers and boards use
   the Nawy artifact style (`../../references/design-style.md`). Add it as a page in the design artifact (or
   `<workspace>/outputs/designs/<kebab-name>/index.html`).
3. **Check**: click every step at 1440 and 390 px, no console errors, nothing overflowing. `/impeccable critique` then
   `/impeccable polish` when installed; keep fixes inside the design system.
4. **Hand over**: path or link, 3 lines (what's new vs reused). Next: `story` (it links the design).

## Mode: audit

Scan the frontend repo read-only with `references/design-audit.md`: count shared vs hand-made per component type,
hard-coded colours and font sizes, token usage, by page area. Output
`<workspace>/outputs/designs/audit-<date>.md` (and a page on request): the score (0–100) and its parts, the 5 worst
areas, the fix list ordered by impact ÷ effort, and stories offered per fix (`story`). Re-run = compare with the last
audit's numbers.

## Learning

Whenever the person corrects a design ("tags are pills", "dates go in the body, not the footer"), add one line to
`<workspace>/references/design-rules.md` with the date, and say so. A rule that applies to every product → offer
`improve-flow`.

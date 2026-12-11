---
name: system
description: Builds or updates a product's ONE design artifact (the Figma replacement, a Claude design canvas) - page 1 is the Design System with DS-* boards (colour, type, spacing, radius, icons, raw components, entity cards and drawers with their variants, patterns), then login, the shell (sidebar, navbar, page header) and home, then one page per menu item with its lists, tabs, drawers and pop-ups. Learns it from the repo, Figma or screenshots; for a product not launched yet or being revamped, proposes 2-3 directions to pick from first. Use when someone says "design system page", "design artifact", "make our Figma", "document our design", "design system for <product>", "revamp the look", or as step 2 of the design flow. Not for one new screen (nawy-product-flow design).
argument-hint: "[product] [from-code | new | revamp]"
---

# System: the product's one design artifact

Rules: `../../references/lessons.md` ("The design artifact"). One artifact per product, never a second one; updating
= the same artifact, a new version.

## 1. Source

| State (from setup) | Source of truth |
|---|---|
| live, has or lacks a design system | the code first (tokens, theme, shared components, real screens), Figma second, screenshots third. Document what IS, list gaps as "missing" |
| not launched | 2–3 directions (type, colour, density, radius, one sample screen each) as one comparison board; the person picks; that becomes the system. Use `/impeccable` when installed for the directions' quality |
| revamp | the current screens (from `scan`) redrawn in 2–3 directions; same pick |

Start from Nawy defaults when nothing better exists: flat surfaces, radius 8, one primary blue, Inter or the
product's font, the IMS type scale (`../../templates/react-mui/tokens.ts`).

## 2. Page 1: Design system (DS-* boards)

Sections and rules: `references/design-system-page.md`. Boards, each lean (components + ≤ 5 one-line rules):
- **Foundations**: DS-Colour, DS-Type, DS-Icons, DS-Size (control and row heights, spacing), DS-Layout (page, card,
  13-inch rules).
- **Raw components**: DS-Buttons, DS-Inputs, DS-Selects, DS-Toggles, DS-Tags (status pills, tags, count tag),
  DS-Tabs, DS-Tables (filter card + list card + bulk bar), DS-Dialogs (sizes and tones), DS-Drawers, DS-Feedback
  (empty, loading shimmer, error, toast), DS-Cards, plus what the product needs (charts, timeline, chat…).
- **Entity components**: one board per record type (card + drawer + each variant side by side: compact, read-only,
  picker…).
Every board names its code component (`<Prefix>Button` from `@/ui-component/design-system`), so code and canvas
match one to one.

## 3. Then the screens

- Page 2: Login, shell (sidebar, top bar, page header, breadcrumbs) and home. These three set the look; get the
  person's OK on them before more pages.
- Then one page per menu item (`Inventory · Developers`): the list, its tabs, drawers, pop-ups and the details page,
  states side by side (data, empty, loading, error). Built ONLY from DS-* boards; a missing piece gets its DS board
  first.
- Shared canvas components for repeated pieces (header, shell, table, drawer frame). Limits: 512 boards, 40 pages.

## 4. Publish and save

Publish as a Claude artifact when the artifact tools are available (else one HTML file per page in
`<productWorkspace>/outputs/designs/system/`). Save the link in `productFlow.<product>.designArtifact`. Read before
every update (someone may have edited a board by hand); send only changed files with the version read.

Hand over: the link, the boards made, what is "missing" (input to `library`), next step `library`.

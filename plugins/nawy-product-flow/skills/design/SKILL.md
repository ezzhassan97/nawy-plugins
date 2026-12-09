---
name: design
description: Designs screens and clickable prototypes for a Nawy product using the product's own design system (the real frontend's components and theme, or the product prototype), and presents design boards in the unified Nawy artifact style (Poppins only, compact, short text, no filler). Reads the frontend repo read-only to reuse its components, builds the prototype or boards, shows every state side by side, checks it, and hands it to a story. Use when someone asks to design, mock up, wireframe, prototype a screen, flow, table, drawer or pop-up, make a design board, or uplift a page's UI. Not for production code changes (that is nawy-dev-flow).
argument-hint: "[screen or flow]"
---

# Design and prototype

Rule one: **never invent what the design system has.** New screens are built from the product's existing components,
patterns and tokens; anything new is called out as new.

## 1. Learn the design system (read-only)

- The frontend repo for the product (from `nawy-dev-flow` profiles: IMS `ims-frontend` = React + MUI, E-realty
  `3d-model-building` = Next.js; mobile `nawy-suite-mobile` = Flutter): its theme (colours, type, spacing), shared
  components (page tabs with icons, breadcrumbs, menus, cards, tables, drawers, dialogs, filters), and a repo design
  skill if present (e.g. `*-design-system`). The closest existing screen is the template.
- The product prototype when there is one (IMS: https://ims-nawy-prototype.vercel.app, Next.js + shadcn, mocked data):
  new IMS flows are designed there first; follow the owner's rules in that repo's own `CLAUDE.md`.
- No repo access → ask for screenshots of 2–3 existing screens and copy their patterns.

## 2. Agree the scope (one message)

The flow as numbered steps, the screens and states to show (empty, loading, filled, error, long values, Arabic/RTL
where it matters), and the format: **A** a clickable HTML prototype (recommended for flows), **B** design boards
(screens side by side, for review), **C** changes in the product prototype repo (on a branch, through a PR — the
`nawy-dev-flow` rules apply).

## 3. Build

- Screens: the product's own look (its tokens and components), real-looking Nawy data (compounds, developers, units
  in EGP), never lorem.
- Boards and any wrapper around them: the Nawy artifact style (`../../references/design-style.md`): Poppins only,
  compact, short labels, no filler. One board per screen with its states side by side; a piece used on several boards
  is one shared component.
- A UI uplift keeps existing components and changes only what was asked.
- One self-contained HTML file per prototype in `<productWorkspace>/designs/<kebab-name>/index.html` (+ `assets/`).
- `/impeccable critique` then `/impeccable polish` when installed; keep fixes inside the design system.

## 4. Check and hand over

Open it in the browser pane, click through every step at 1440 and 390 px, no console errors, nothing overflowing.
Give the path and a 3-line summary (what's new vs reused). Next: `story` (it references the prototype), or `publish`
to share it on the product workspace site.

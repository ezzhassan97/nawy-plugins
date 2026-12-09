---
name: visual-spec
description: Turns requirements, a flow or a system into ONE self-contained interactive, animated HTML page you grasp in a skim - "In short" bullets, then diagrams that move (a flow you click step by step, states and transitions, before → after, where the data goes), then detail tables and open questions - in the Nawy style, like the References pages of the product workspace site; publishable with publish. Use when someone asks for a visual spec, a visual explainer, "explain this flow visually", requirements as a page, a flow or state diagram for the squad or management, how a pipeline or integration works, or a before/after of a process. Not for a user story (story), a full written spec (prd), screen designs (design) or numbers and charts (analytics).
argument-hint: "[flow or feature]"
---

# Visual spec

**How something works, as one moving picture page.** Not `prd` (the spec in words), `story` (one Jira ticket) or
`design` (what the screens look like); it explains flows and rules, it does not design screens.

A page a developer, tester or manager opens once and understands. Conclusion first, then the moving diagrams, then
the detail. Facts only from the sources given; unknowns go to Open questions.

## 1. Agree the page (one message, before drawing)

- The question it answers, in one line, and who reads it.
- 2–4 views, each a tab, proposed with its type: **Flow** (steps, branches, who does what), **States** (a record's
  lifecycle), **Before → After** (old process vs new), **Data** (where it's stored and read), **Rules** (tables).
- Sources: the PRD, story, Jira epic, notes, a recording, or a repo path (read-only).

Build only after they agree the views. No source at all → ask for one; never draw a flow from guesses.

## 2. Build from the template

Copy `assets/visual-spec.html` to `<workspace>/outputs/visual-specs/<kebab-topic>/index.html` and fill only its data
block (`PAGE`, `POINTS`, `VIEWS`): each flow step has a title, who/what does it, a one-line detail, and optional
branch; the page draws the nodes, the animated path between them, a detail panel for the clicked step, and the
before/after toggle. Every view and step gets a `#hash` so a link opens it. For a diagram the template can't draw
(sequence, ERD, architecture from code), use `diagram-design` or `archify` when installed and embed its SVG in a view;
else a Mermaid block.

## 3. Rules

- Design style `../../references/design-style.md`: Poppins only, compact, labels ≤ 4 words on nodes, one Orange
  highlight per view, teal/cyan fills for AI or automatic steps, navy for people.
- Motion explains, never decorates: the path draws in step order, the active step pulses once; respects
  `prefers-reduced-motion`.
- Detail lives in the panel or a fold, not on the diagram. Sources and date as the last line.

## 4. Check and hand over

Open at 1440 and 390 px: click every step and tab, no console errors, no sideways scroll. Give the path. Same topic
later → update this page in place. Sharing → `publish` (section References).

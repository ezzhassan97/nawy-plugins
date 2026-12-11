# Lessons from IMS (IMS-2561, Dec 2026): rules every design-flow skill follows

Learned the hard way while moving the whole IMS frontend onto one design system. Product-neutral; the product's own
repo skill may add to them, never loosen them.

## How the work is done
1. **Swap, don't redesign.** "Use our library" means replacing a piece with its shared twin in place. Layout,
   alignment, columns and what a screen shows stay. A redesign is a separate, named decision.
2. **Behaviour never changes.** A design pass changes how a screen looks, never what it does: same requests, same
   validation, same order of steps.
3. **Shared components never break.** New props are optional and default to today; one caller at a time, each
   checked live; stop on any difference you didn't intend.
4. **Library first.** A piece two screens could use is built in the library (with a gallery board and a DS-* board)
   before any page uses it. Nothing invented on a single page.
5. **One record, one card, one drawer.** Compact, launch, read-only and picker versions are variants (props) of the
   one component, never copies, so a change reaches every place.
6. **Ask before a new token or a new component.** A colour, size or radius the tokens lack is a design decision.
7. **Colour sweeps keep highlights.** Replacing hex values with tokens keeps highlight and status colours exact;
   check previews that colour data (sheets, charts, maps).
8. **Done means everything.** Every page, tab, drawer and pop-up on shared components and checked live in the
   browser; a checklist item is ticked only when its whole board is built and tested.
9. **Sweep, don't wait.** Small inconsistencies found on the way (like-for-like swaps) are fixed in the same pass.

## What the look settles once (then never per page)
- Flat surfaces: white, 1px border, no shadows; one page background.
- A radius scale (8 / 6 / 4 / round) and a type scale with few sizes (IMS: 11, 12, 13, 14, 16, 20).
- One primary button per bar, pop-up or card; destructive actions last and confirmed.
- Status = pills with fixed tones (success, warning, danger, info, ai, neutral); categories = tags; a total = one
  count tag style.
- Every list: the same filter card (search, filters, all filters, clear, sort, group by, columns) and list card
  (header with title, count and the list's actions, then rows).
- Every selection: a bulk bar with Select all N and Clear.
- Tabs: one tab strip style with icons.
- Empty, loading (shimmer) and error states from the library, never ad hoc.
- Numbers ≥ 1,000 with thousands commas; one date-time format everywhere.
- Fits a 13-inch screen (1280 × 800) with no sideways scroll.

## The design artifact (Figma replacement)
- ONE artifact per product. Page 1 Design system (DS-* boards), then login / shell / home, then one page per menu
  item holding its list, tabs, drawers, pop-ups and details page.
- Boards are built only from DS-* boards and what the code really shows. A component changed on one board changes
  on every board.
- Lean boards: components and ≤ 5 one-line rules; no explanation paragraphs. A screen's states side by side on one
  board. Repeated pieces are shared canvas components.
- Limits (Claude design canvas): 512 boards, 40 pages; aim for ~8 boards a page.
- The artifact mirrors the code: a screen changed in code changes its boards in the same piece of work.

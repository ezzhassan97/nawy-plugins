---
title: Migrate pages
category: Build
who: Engineer | PM
---
## What it does
Moves existing screens onto the shared library one at a time. Plain controls, raw colours and sizes, and hand-made record cards are swapped for library components and tokens. Layout and behaviour stay the same. Each screen is checked live before it is ticked, and the end is a PR write-up with before/after and the numbers.

## Use it when
- The library and guardrails are in place and the backlog is long.
- A page looks different from the rest of the product.
- You are preparing the big "one design system" PR.

## Say
- "Migrate the units page to the design system"
- "Clear the design-check backlog in pages/compounds"
- "Move everything onto the shared components"

## What you get
- A checklist in `outputs/designs/migration-<product>.md`, one row per screen.
- Each screen swapped and checked at 1440 and 1280 px, with data, empty, loading and error states.
- Before/after numbers and a write-up (login, shell, home before/after) for the PR and the product site.

## Example
```text
You: Migrate the units page to the design system.

Claude: Units page: list + 2 tabs + 3 drawers + 2 pop-ups.
Swapped: 41 controls, 66 colours → tokens, 3 unit cards → ErUnitCard (compact variant).
Missing: a range filter. Propose ErRangeFilter in the library. OK?
(after OK) Checked live at 1440 and 1280; nothing behaves differently. Ticked.
Backlog: 1,840 → 1,612.
```

## Steps
1. Plans the order from the backlog and how often screens are used.
2. Per screen: before shots, like-for-like swap, a missing piece goes into the library first.
3. Checks types, lint, the design check and the screen live.
4. Ticks it only when every tab, drawer and pop-up is done.
5. Finishes with a full review, numbers and the PR write-up.

## Good to know
- Never a redesign: layout, copy and behaviour stay.
- Stops and asks before adding anything to the library.
- Ends in a PR for the tech lead; never merges.

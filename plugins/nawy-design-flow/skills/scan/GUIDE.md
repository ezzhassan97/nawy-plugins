---
title: Scan the frontend
category: Understand
who: PM | Engineer
---
## What it does
Reads your frontend repo (never edits it) and any Figma links or design artifacts, then measures how consistent the UI is. It counts plain controls and raw colours in pages against uses of the shared library, gives a 0–100 score, and lists the fixes that matter most.

## Use it when
- Before building a design system, to get a baseline.
- You want to know how far the product has drifted.
- After a migration, to see the numbers move.

## Say
- "Scan the E-realty frontend"
- "Design audit of IMS"
- "How consistent is our UI?"

## What you get
- `outputs/designs/design-scan-<date>.md`: stack, where things live, screens by menu item, Figma links found.
- The score and its parts, compared with the last scan.
- Numbers: plain imports, raw hex, files on the library; the worst 5 areas; a fix list by impact ÷ effort.

## Example
```text
You: Scan the E-realty frontend.

Claude: Next.js + MUI, 41 screens, 2 Figma links found in the README.
Score 48 (two design languages).
- 1,120 plain MUI controls in pages, 3,410 raw hex, 0 files on a shared library
- Worst: pages/units (212), pages/compounds (180), components/forms (150)
Fixes: tokens file (S), shared Button + Dialog (M), one unit card (M).
Report: product-workspace/outputs/designs/design-scan-2026-12-11.md. Next: `system`.
```

## Steps
1. Finds the stack, tokens, shared folders, routes, Figma links and artifacts.
2. Counts plain controls, raw colours, sizes and library uses.
3. Scores and compares with the last scan.
4. Writes the report and recommends the next step.

## Good to know
- Read-only: it never writes inside the repo.
- Counts are approximate (±5%).
- If the repo already has a design check, its numbers are used.

---
name: scan
description: Read-only scan of a product's frontend and design sources - finds the stack, theme and tokens, shared component folders, routes and screens, Figma links in the repo (and reads Figma through its connector when connected), existing design artifacts; counts plain-library controls and raw colours, font sizes and radii in pages vs uses of the shared library; scores design consistency 0-100 with a prioritized fix list, and compares with the last scan. Use when someone says "scan the frontend", "design audit", "how consistent is our UI", "baseline before the design system", "what design do we have", or as step 1 of the design flow. Never edits the repo.
argument-hint: "[product]"
---

# Scan: what design does the product have today?

Read-only. Never write inside the repo. Use a fresh `git pull` of `main` in the person's clone only if they agree;
otherwise scan what is checked out and say which branch.

## 1. Find the parts

From `designFlow.<product>` / `productFlow.<product>.frontendRepo` in `~/.claude/nawy/config.json` (no config →
`setup` first, or ask for the repo path).

| Look for | How |
|---|---|
| Stack | `package.json` (react, next, @mui/material, tailwind, shadcn) or `pubspec.yaml` (Flutter); see `../../references/stacks.md` |
| Theme / tokens | `src/theme*`, `src/themes/`, `tailwind.config.*`, `globals.css` variables, `lib/theme/` |
| Shared components | folders named `components/ui`, `ui-component`, `design-system`, `common`, `shared`; their import counts |
| Screens | the router (`routes/`, `app/` pages, `GoRouter`), plus the menu config; list them by menu item |
| Figma | `grep -rhoE "figma.com/(file|design|proto)/[A-Za-z0-9]+[^\"' )]*" .` in repo, README, docs; links from setup. Figma connector connected → read the files' pages, components and variables (read-only) |
| Existing artifacts | `productFlow.<product>.designArtifact`; `.agents/skills/*design*` in the repo |
| Live product | the product URL from setup: open it in the browser, screenshot login, shell and home (no sign-in typed by Claude) |

## 2. Count (approximate, ±5%; method: `references/design-audit.md`)

- Plain library controls imported in pages (React+MUI: `Button`, `TextField`, `Select`, `Dialog`, `Drawer`, `Chip`,
  `Table`, `Tabs`… from `@mui/material`), outside the shared folders.
- Raw colours (`#…`, `rgb(`), raw font sizes, raw radii, shadows in pages; distinct values of each.
- Files importing the shared library and number of uses.
- Duplicates: two components for one job (two tables, several dialog widths, several card versions of one record).
- If a design check already exists (`check:design-system`), run it with `--all` and use its numbers.

## 3. Write the report

`<productWorkspace>/outputs/designs/design-scan-<YYYY-MM-DD>.md`:
1. Stack, where tokens / library / router live, screens count by menu item, Figma and artifact links found.
2. Score 0–100 and its parts (from `references/design-audit.md`), and vs the last scan if one exists.
3. The numbers table (the same rows IMS used: plain imports, raw hex, files on the library, uses).
4. Worst 5 areas (most hand-made per file), with paths.
5. Fix list ordered by impact ÷ effort (S/M/L): missing shared components, a token sweep, a component type to move.
6. Recommended next step: usually `system`.

Show the summary in chat (score, 3 numbers, top 3 fixes) and the file path. Offer stories for fixes
(`nawy-product-flow:story`) only if asked.

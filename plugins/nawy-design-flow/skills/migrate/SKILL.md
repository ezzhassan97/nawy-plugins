---
name: migrate
description: Moves a product's existing pages onto its shared design-system library, page by page - swaps plain controls, raw colours, sizes and hand-made cards for the shared components and tokens without changing layout or behaviour, one caller at a time, each checked live; tracks progress on a checklist, keeps before/after numbers, and prepares the PR write-up (before/after of login, shell and home plus counts). Use when someone says "migrate the <page> to the design system", "swap this page to our library", "move everything onto the shared components", "clear the design-check backlog", or as step 5 of the design flow. Never a redesign; works on a branch, ends in a PR.
argument-hint: "[product] [page or folder | all]"
---

# Migrate: pages onto the library

**Where the work goes:** build in a `nawy-dev-flow:start` copy (its own branch) and finish with `nawy-dev-flow:end`, which opens the PR into the repo's PR branch from the product profile (IMS → `staging`, E-realty → `testing`), never the default branch, never merged by Claude.

Rules, all binding: `../../references/lessons.md` ("How the work is done"). The repo skill (`guard`) says which
component replaces what.

## 1. Plan the order

- Source: `yarn check:design-system --all` (the backlog) grouped by page folder, plus the scan's worst areas.
- Order by use: the screens people open most first (ask, or read the menu order), shared drawers and pop-ups with
  the first page that opens them.
- Write a checklist in `<productWorkspace>/outputs/designs/migration-<product>.md`: one row per screen (page, tabs,
  drawers, pop-ups), columns: swapped / checked live / notes. Record the start numbers (from `scan`).

## 2. Per screen (repeat)

1. Read the screen and every component it renders. Take a "before" screenshot of each state you can reach.
2. Swap like for like: plain control → its `<Prefix>` twin; raw colour → the token with the same meaning (keep
   highlight and status colours exact); raw size → a type style; a hand-made card or drawer of a record → the
   record's library component with a variant prop. Layout, columns, copy and order of steps stay.
3. Missing shared piece → stop, tell the person what is missing and propose the library addition; after the OK,
   build it with `library` (library + gallery + DS board) first.
4. Check: `tsc`, eslint and `yarn check:design-system --all -- <files>` clean for the screen; open it in the
   browser at 1440 × 900 and 1280 × 800 with data, empty, loading and error; click its actions up to (not
   including) anything that saves, sends or costs money; compare with "before". Any change you didn't intend → fix
   before moving on.
5. Tick the row only when every tab, drawer and pop-up of the screen is swapped and checked.

## 3. Finish

- Full review of the branch diff (`/code-review`), the whole check `--all`, a last look at every screen.
- Numbers after vs before (plain imports, raw hex, files on the library, screens swapped).
- The write-up for the PR and the product site: before/after of login, shell and home only, the counts, what was
  kept on plain components on purpose and why, merge notes for the reviewer. With `nawy-product-flow`, `publish`
  puts it on the product workspace site; the PR links it.
- Never merge; the tech lead reviews.

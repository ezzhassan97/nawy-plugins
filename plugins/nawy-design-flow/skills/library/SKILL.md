---
name: library
description: Builds the product's design system in its frontend repo - one tokens file, a theme that reads it, a shared component folder with one import point holding raw components (button, fields, select, dialog, drawer, tags, status pill, count tag, card, tabs, empty state, shimmer, toast) and entity components (one card and one drawer per record, variants by prop, never copies), login, shell and home on the library, and an optional in-app gallery page behind a permission. React + MUI in depth from templates; other stacks adapted. Use when someone says "build the component library", "create shared components", "add design tokens", "make the design-system folder", "gallery page", or as step 3 of the design flow. Works on a branch, ends in a PR, never merges.
argument-hint: "[product] [tokens | components | entities | shell | gallery]"
---

# Library: the design system in code

**Where the work goes:** build in a `nawy-dev-flow:start` copy (its own branch) and finish with `nawy-dev-flow:end`, which opens the PR into the repo's PR branch from the product profile (IMS → `staging`, E-realty → `testing`), never the default branch, never merged by Claude.

Rules: `../../references/lessons.md`. Where things go per stack: `../../references/stacks.md`. Work in the repo the
team's way: with `nawy-dev-flow` installed, `/nawy-dev-flow:start design-system <ticket>` gives a branch and a
running copy; otherwise a branch from the latest `main`. Never commit to `main`, never merge.

Placeholders in templates: `{{Product}}` (IMS), `{{product}}` (ims), `{{Prefix}}` (Ims), `{{prefix}}` (ims),
`{{PREFIX}}` (IMS), `{{GalleryMenu}}`, `{{galleryRoute}}`, `{{artifactUrl}}`, `{{font}}`, `{{dateFormat}}`.
Agree the prefix with the person first (short product name, e.g. `Er` for E-realty).

## Order (each step checked in the browser before the next)

1. **Tokens**: `../../templates/react-mui/tokens.ts` → `src/themes/<product>-tokens.ts`, values from the design
   system page (or the scan's most-used colours). Ask before any value the system page doesn't have.
2. **Theme reads tokens**: `../../templates/react-mui/theme-from-tokens.md`. Then open a list, a details page and a
   form: the look may shift, nothing may break.
3. **Raw components** in `src/ui-component/design-system/` (`<Prefix><Thing>.tsx`, thin wrappers over MUI with the
   tokens; one export point `index.ts` from `../../templates/react-mui/design-system-index.ts`). Build only what the
   design system page and the scan's fix list need, in this order: Button, IconButton, TextField / NumberField /
   DateField, Select / MultiSelect, Checkbox / Radio / Switch, Tag, StatusPill, CountTag, Card, Dialog (S/M/L/XL),
   Drawer (S/M/L), Tabs, EmptyState, Shimmer, Toast, PageHeader, Breadcrumbs, then the list pieces (filter card,
   list header, bulk bar) around the product's existing table. Reuse what the repo already has: promote a good
   existing component into the folder (old path kept as a re-export) instead of writing a new one.
4. **Entity components**: for each record type, find its existing cards and drawers (`grep` the record name),
   pick the best, move it to the library as `<Prefix><Record>Card` / `Drawer`, and turn the others into variants
   (props), never copies. Old names stay as thin wrappers so callers don't change.
5. **Login, shell, home** on the library (sidebar, top bar, page header). These are the only screens redesigned in
   this skill; match the artifact's page 2 exactly.
6. **Gallery** (only if setup said yes): `../../templates/react-mui/gallery/` → `src/pages/<menu>/design-system/`,
   one board per DS-* board (live components, the board's rules underneath), a route behind the permission chosen
   in setup, a menu entry only for that role.

## Each component is done when

- Props: the smallest set the screens need; new props optional; `loading` on anything that calls the server.
- Uses tokens only (it may use MUI directly: the library is exempt from the check).
- Exported from `index.ts`, shown on the gallery (if any) and on its DS-* board.
- `tsc` and eslint pass on the files.

## Hand over

What was built (table: component, replaces, boards), screenshots of login, shell, home and two gallery boards, the
branch. Next: `guard` (before anyone migrates pages).

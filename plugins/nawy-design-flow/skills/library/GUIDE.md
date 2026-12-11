---
title: Build the component library
category: Build
who: Engineer | PM
---
## What it does
Builds the design system in your frontend repo, on a branch. It creates one tokens file, a theme that reads it, and a shared component folder with one import point. The folder holds raw components (buttons, fields, dialogs, drawers, tags, cards, tabs, empty and loading states) and entity components (one card and one drawer per record, variants by prop). It also puts login, shell and home on the library, and adds an optional gallery page behind a permission.

## Use it when
- The design system artifact exists and the code has no shared library yet.
- Different screens draw the same thing in different ways.
- You want a gallery page engineers can open in the app.

## Say
- "Build the component library for E-realty"
- "Add design tokens and a theme"
- "Make one unit card with variants"
- "Add the design system gallery page for admins"

## What you get
- `src/themes/<product>-tokens.ts`, the theme reading it, `src/ui-component/design-system/` with `index.ts`.
- Entity cards and drawers moved into the library; old names kept as thin wrappers.
- Login, shell and home on the library; the gallery page if you asked.
- A branch with the work, screenshots, and a table of what replaces what.

## Example
```text
You: Build the component library for E-realty. Prefix "Er".

Claude: Branch ER-412-Design-System-Library.
1. Tokens + theme: done (list, details, form checked: look shifted, nothing broke)
2. 18 raw components: ErButton, ErTextField, ErDialog, ErDrawer, ErTag, ErStatusPill…
3. ErUnitCard: 3 versions merged; compact and picker are variants
4. Login, shell, home on the library (screenshots)
5. Gallery: /internal/design-system, admins only
Next: `guard`.
```

## Steps
1. Agrees the prefix and the branch.
2. Tokens, then the theme; checks three busy pages.
3. Raw components in order of need, reusing good existing ones.
4. One card and one drawer per record, variants by prop.
5. Login, shell and home; then the gallery if wanted.

## Good to know
- React + MUI from ready templates; Next.js/Tailwind and Flutter follow the same layers.
- Never commits to main or merges; ends in a PR.
- A value the design system doesn't have is asked, not invented.

# Design audit: how coherently the frontend follows its design system

Read-only on the repo (a fresh `git pull` of the prod/main branch in a clone, or the dev-flow workspace clone; never
write inside it). Counts come from grep over source files; say they are approximate (±5%).

## What to count (per component type and per page folder)

| Part | Shared (follows the system) | Hand-made (doesn't) |
|---|---|---|
| Buttons | the system's button component / variants | raw library buttons with inline colours |
| Inputs, selects, search | shared fields | raw `TextField`, `Select`, `Autocomplete`, inputs |
| Tags / status | shared pill/tag components | raw `Chip`s or styled spans |
| Tables | the shared table | raw `Table` |
| Dialogs, drawers | shared frames with standard sizes | raw `Dialog`/`Drawer`, distinct widths |
| Cards | shared card | raw `Card`/`Paper` |
| Tabs, page header, breadcrumbs | shared | hand-built |
| Tokens | colours, sizes, radius from the tokens file | distinct hard-coded hex values, font sizes, radii |

React example greps: `grep -rhoE "<(Button|TextField|Select|Chip|Dialog|Drawer|Table)\b" src | sort | uniq -c`;
hex colours `grep -rhoE "#[0-9a-fA-F]{6}\b" src --include=*.tsx | sort -u | wc -l`; font sizes
`grep -rhoE "fontSize: *['\"]?[0-9.]+(px)?" src | sort | uniq -c`. Adapt to the stack (Vue, Flutter `Widget`s).

## Score (0–100)

- Component adoption, 50: average of shared ÷ (shared + hand-made) across the component rows, weighted by use.
- Tokens, 30: 30 × (1 − min(1, distinct hard-coded colours ÷ 50)) blended with font sizes the same way.
- Consistency, 20: −2 per competing duplicate (two components for one job, several dialog widths, IDs written
  several ways), floor 0.

Bands: 80+ coherent · 60–79 drifting · < 60 two design languages. Show the parts, not just the total.

## Output

1. Score and parts, vs the last audit if any (`audit-<date>.md` in `outputs/designs/`).
2. Component table: Component | Shared | Hand-made | % | Verdict (✓ / ~ / ✗).
3. Worst 5 page areas (most hand-made per file).
4. Fix list ordered by impact ÷ effort: missing shared component to build, a migration of one component type across
   pages, a token sweep. Each with S/M/L and an offer to write the story.

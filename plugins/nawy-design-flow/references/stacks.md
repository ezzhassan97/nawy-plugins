# Where things live, per stack

Nawy's standard is **React + MUI** (IMS). Detect the stack in `scan`; for anything else, keep the same layers and
rules and put them where that stack expects.

| Layer | React + MUI (full recipe: `templates/react-mui/`) | Next.js + Tailwind / shadcn | Flutter (mobile) |
|---|---|---|---|
| Tokens | `src/themes/<product>-tokens.ts` | `tailwind.config` theme + CSS variables in `globals.css` (one file of values) | `lib/theme/<product>_tokens.dart` (`const` colours, `TextStyle`s, radii) |
| Theme | `src/themes/` reads the tokens (`theme-from-tokens.md`) | Tailwind reads the variables; shadcn `components.json` | `ThemeData` built from the tokens |
| Library | `src/ui-component/design-system/` + `index.ts` | `components/ui/` (shadcn base) + `components/<product>/` + `index.ts` | `lib/design_system/` + one barrel file |
| Gallery | a route under the internal tools menu, behind a permission | `app/(internal)/design-system/page.tsx` | a debug-only screen (`kDebugMode`) or Widgetbook |
| Check | eslint config + `check-design-system.mjs` + Stop hook | eslint `no-restricted-imports` (raw `@radix-ui`, `<button>`), `no-restricted-syntax` for arbitrary Tailwind values (`text-[13px]`, `bg-[#…]`) | `custom_lint` / `analysis_options.yaml` rules banning raw `Color(0x…)`, `TextStyle(fontSize:)`; a Stop hook running `dart analyze` on edited files |
| Repo skill | `.agents/skills/<product>-design-system/SKILL.md` + `.claude/skills` link | same | same |

Mobile adds: touch targets ≥ 44 pt, safe areas, one bottom navigation style, platform back behaviour, light and dark
only if the product already ships both.

Unknown stack: write the repo skill and tokens first (they work in any stack), then ask whether to build a check.

# The worked example: IMS (IMS-2561, Dec 2026)

What "done" looks like, so a squad can see the target. Show it in `setup` and `help` when someone asks "why?".

| | Before | After |
|---|---|---|
| Plain MUI controls imported in pages | 2,294 | 6 (kept on purpose, listed in the repo skill) |
| Raw hex colours in pages | 9,583 | 20 |
| Files on the shared library | — | 818 (5,429 uses) |
| Lines of UI code | — | −8,600 |
| Screens | 57 | 3 redesigned (sign-in, shell, home), 54 swapped, 203 drawers and pop-ups, 0 left on the old look |

Pieces, to copy the shape of (Nawy repos, need access):
- Repo skill: `nawy-inventory-frontend` → `.agents/skills/ims-design-system/SKILL.md`.
- Tokens: `src/themes/ims-tokens.ts`; library: `src/ui-component/design-system/` (`Ims*`, ~78 files).
- Gallery: Tech Playground › Design system (`/playground/design-system`), one board per DS-* board.
- Check: `eslint.design-system.config.mjs`, `scripts/check-design-system.mjs`, `scripts/design-system-stop-hook.mjs`,
  `.claude/settings.json`.
- Design artifact: "IMS Design" (Claude artifact, ask the IMS owner for access).
- Write-up with before/after: product workspace site → IMS → References → IMS design system.

Order it was done in: audit → design artifact (DS page, then login, shell, home) → tokens + theme → library +
gallery → guardrails → pages in the order of use (projects → project details → launches → properties → …) → full
review → one PR with before/after.

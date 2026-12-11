---
name: guard
description: Installs the design guardrails in a product's frontend repo so every person and every agent (Claude, Codex, Cursor) builds in the same look - a repo skill <product>-design-system (rules, which component for which need, records and their cards), an AGENTS.md section pointing to it, a design-system lint check on changed lines (plain library controls, raw colours, font sizes, radii, shadows) with a package script, and a Claude Code Stop hook that runs the check on the files edited each turn. Use when someone says "install the design guardrails", "make agents follow our design system", "add the design check", "design system skill in the repo", or as step 4 of the design flow. Works on a branch, ends in a PR.
argument-hint: "[product]"
---

# Guard: keep everyone on the design system

**Where the work goes:** build in a `nawy-dev-flow:start` copy (its own branch) and finish with `nawy-dev-flow:end`, which opens the PR into the repo's PR branch from the product profile (IMS → `staging`, E-realty → `testing`), never the default branch, never merged by Claude.

Templates in `../../templates/react-mui/` (other stacks: the "Check" row of `../../references/stacks.md`). Same
placeholders and branch rules as `library`. Needs the library's `index.ts` and tokens to exist; if not, run
`library` first.

## Install (one commit each, so the PR reads clearly)

1. **Repo skill**: `repo-skill-SKILL.md` → `.agents/skills/<product>-design-system/SKILL.md`, and a link
   `.claude/skills/<product>-design-system` → `../../.agents/skills/<product>-design-system` (follow how the repo
   already shares skills, if it does). Fill: the layers table (paths, gallery route, artifact link), the look, the
   "Which component" table from the real `index.ts` (one row per need), the records table (card + drawer + where).
   Under ~250 lines.
2. **AGENTS.md** (and `CLAUDE.md` pointing to it if the repo uses that): add `AGENTS-section.md` at the top. Change
   nothing else in the file.
3. **Check**: `eslint.design-system.config.mjs` (repo root) and `scripts/check-design-system.mjs`. Adjust
   `MUI_TO_LIBRARY` to the components that really exist (a control with no shared twin is not listed), and
   `DESIGN_SYSTEM_LIBRARY` to the library folders. Add `"check:design-system": "node scripts/check-design-system.mjs"`
   to `package.json` scripts. It needs only eslint, `@typescript-eslint/parser` and `eslint-plugin-react-hooks`,
   which React repos already have; never add a package without asking.
4. **Stop hook**: `scripts/design-system-stop-hook.mjs` and `settings.json` → `.claude/settings.json` (merge with an
   existing file, never overwrite). It runs the check on the files Claude edited in the turn; a failure sends Claude
   back once, a second failure goes to the person.

## Check it works

- `yarn check:design-system` passes on the branch (changed lines only).
- `yarn check:design-system --all` runs and prints the backlog: record its count in the PR (it is `migrate`'s list).
- Make a throwaway edit with a raw `#FF0000` in a page, run the check: it fails naming the token; undo the edit.
- In a new Claude session in the repo, ask "add a button to <page>": it reads the repo skill and uses
  `<Prefix>Button`.

## Hand over

The four pieces, the backlog count, the branch. Tell the person: CI can run the same script later (ask the tech
lead). Next: `migrate`.

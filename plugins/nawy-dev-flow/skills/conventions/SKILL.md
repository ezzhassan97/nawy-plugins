---
name: conventions
description: Loads a repo's own rules before any code is written or reviewed in it - its AGENTS.md / CLAUDE.md, repo skills and rule files (.claude/skills, .cursorrules, CODE-STANDARDS), lint and format config, folder patterns, and its design system - and turns them into a short checklist the change must pass. Use before writing, changing or reviewing code in a Nawy repo (ims-frontend, ims-backend, listing-backend, brochure-extractor, erealty-backend, 3d-model-building, nawy-suite-mobile) or their worktree copies, when the start skill hands over, and again before the end skill opens the PRs. Also when the user asks "how is code written here" or "what are the rules of this repo".
argument-hint: "[repo or path]"
---

# Conventions: read the repo before touching it

The reviewer judges a PR first by "does it look like our code". Read, then write the checklist; never skip this for
"a small change". Read only: this skill changes nothing.

## 1. Read, in this order (in the copy being worked in, else the main clone)

1. `AGENTS.md`, `CLAUDE.md` (root and in the folders the change touches), `README.md` (setup and scripts only).
2. Repo rule files: `.claude/skills/*/SKILL.md` and anything they point to (IMS backend: `.claude/skills/CODE-STANDARDS.md`
   rules R1–R18), `.cursorrules`, `.github/pull_request_template.md`, `CONTRIBUTING.md`, `CODEOWNERS`.
3. The profile's `rules` and `notes` for that repo (`../../profiles/<product>.json`) and `rules` in `dev-flow.json`.
4. Owner-made code references when present on this computer, e.g. the IMS `ims-code-reference` skill (tech lead's
   rules from pre-merge fixes: limits, AI caps, Mongo on DocumentDB, migrations, S3). Read its SKILL.md and the one
   reference the task needs.
5. Tooling: `package.json` scripts, `eslint.config.*`, `.prettierrc*`, `tsconfig.json` strictness, test setup;
   Flutter: `analysis_options.yaml`; Python: `pyproject.toml` (ruff/black/mypy).
6. Patterns, by example: the closest existing feature to the one being built (same kind of page, endpoint, module).
   Note its folder layout, naming, how it fetches data, validates, handles errors, writes tests.
7. Design system (frontends): the theme and shared components (IMS: MUI theme, shared page tabs, breadcrumbs, menus,
   cards, tables, the charts library if one exists; a repo `*-design-system` skill if present). New UI reuses them;
   never invent a component that exists.

## 2. The checklist (show it, keep it short)

```
<repo> conventions (read: AGENTS.md, CODE-STANDARDS.md, eslint, the <closest feature> module)
1. Structure: <where new files go, naming>
2. Data: <how it fetches / validates / errors>
3. UI: <components to reuse, design system rules>
4. Checks before the PR: <lint, type-check, test, build commands>
5. Repo rules that apply to this change: <R7 limits, no update pipelines, …>
6. Don'ts: <format only changed files, no new dependency without asking, …>
```

At most ~12 lines. Point to the files; don't copy them. No rule files at all → say so; the closest existing feature
and the lint config are the rules.

## 3. Use it

- Build to the checklist. A rule that blocks the feature → stop and ask, don't bend it.
- Never add a dependency, a new pattern or a new shared component without saying why the repo's own can't do it.
- The `end` skill checks the diff against this checklist again.

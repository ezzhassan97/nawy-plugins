---
title: Install the guardrails
category: Guard
who: Engineer | PM
---
## What it does
Makes the design system stick. It adds a repo skill that every agent (Claude, Codex, Cursor) reads before touching UI, and an AGENTS.md section pointing to it. It also adds a lint check that flags plain controls and raw colours on changed lines, and a Claude Code hook that runs that check at the end of every turn.

## Use it when
- The library exists and you want people and agents to use it.
- Several squads write code in the same product.
- You want new drift caught before review, not after.

## Say
- "Install the design guardrails in E-realty"
- "Make agents follow our design system"
- "Add the design check"

## What you get
- `.agents/skills/<product>-design-system/SKILL.md` (+ `.claude/skills` link), the AGENTS.md section.
- `eslint.design-system.config.mjs`, `scripts/check-design-system.mjs`, `yarn check:design-system`.
- `.claude/settings.json` Stop hook with `scripts/design-system-stop-hook.mjs`.
- The backlog count from `--all`, which becomes the migration list.

## Example
```text
You: Install the design guardrails in E-realty.

Claude: 4 commits on ER-412:
1. Repo skill er-design-system (rules, which component, records)
2. AGENTS.md section
3. Design check: passes on the branch; backlog 1,840 lines in 96 files
4. Stop hook: tested (a raw #FF0000 was flagged with the token to use)
New session test: "add a button" used ErButton. Next: `migrate`.
```

## Steps
1. Writes the repo skill from the real library.
2. Adds the AGENTS.md section.
3. Adds the check and its script.
4. Adds the Stop hook and tests it.

## Good to know
- Only changed lines are checked, so old code doesn't block anyone.
- No new packages without asking.
- The tech lead can run the same script in CI later.

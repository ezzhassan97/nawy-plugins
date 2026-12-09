---
name: learn
description: Turns something a session just learned (a better template, a rule, a correction the person made twice, a step a skill got wrong) into a proposed edit to the nawy-product-flow skill it belongs to, shows the diff, and after a yes opens a pull request to the nawy-plugins repo for the owner to review. Use when someone says "make this a rule", "remember this for next time", "update the skill", "the story skill should always…", "this template is better, keep it", or when a skill was corrected on the same point twice. Not for one product's own rules (those go in the workspace's references, e.g. design-rules.md) or personal settings (setup).
---

# Learn

Small, precise improvements to the shared skills. One lesson per PR.

## 1. Name the lesson (one message)

- What happened, in one line, and the rule it implies ("Release choices: show the 3 newest unreleased versions").
- Where it belongs, recommended first: **this product only** (its workspace `references/`, e.g. `design-rules.md`,
  `db/README.md`: write it there now, no PR) / **every product** (the plugin skill) / **personal** (`setup` config).
- Which skill and file (`SKILL.md` or one of its `references/`).

## 2. Draft the edit

Find the plugin's repo: a local clone of `ezzhassan97/nawy-plugins` (ask where, or clone it outside any product repo to
`~/dev/nawy-plugins` with `GH_TOKEN` of `github.account`). Make the smallest change that carries the rule: replace a
line rather than add a paragraph; keep `SKILL.md` under ~150 lines and its description's trigger words. Show the diff.

## 3. Pull request (only on yes)

Follow the repo's `CONTRIBUTING.md`: branch `<initials>/<what>` from latest `main`, `sh scripts/validate.sh` passes,
patch version bump in the plugin's `plugin.json` and its `marketplace.json` entry, one `CHANGELOG.md` line, commit,
push the branch, `gh pr create --base main` with what changed, why (the session's example), and how it was tested.
Never merge; the owner reviews. Give the PR link.

No GitHub access → save the diff as `<workspace>/outputs/learn/<date>-<skill>.patch` and tell the person to send it
to the owner.

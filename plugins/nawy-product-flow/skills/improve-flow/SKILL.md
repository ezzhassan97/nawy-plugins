---
name: improve-flow
description: Turns something a session just learned about the product or design side (a better template, a rule, a correction made twice, a step a nawy-product-flow or nawy-design-flow skill got wrong) into a proposed edit to that skill, shows the diff, and after a yes opens a pull request to the nawy-plugins repo for the owner to review. Use when someone says "make this a rule", "remember this for everyone", "the story skill should always…", "this template is better, keep it", or a product or design skill was corrected on the same point twice. Building and repo lessons go to nawy-dev-flow:improve-flow. Not for one product's own rules (the workspace's references) or personal settings (setup).
---

# Improve flow: turn a lesson into a plugin PR

The plugins live in one GitHub repo, `ezzhassan97/nawy-plugins`. This skill turns one lesson from this session into
one small PR there; the owner reviews and merges it, and then everyone gets it. One lesson per PR.

## 1. Name the lesson (one message)

- What happened, in one line, and the rule it implies ("Release choices: show the 3 newest unreleased versions").
- Where it belongs, recommended first: **this product only** (its product-workspace `references/`, e.g.
  `design-rules.md`, `db/README.md`: write it there now, no PR) / **every product** (the plugin skill) /
  **personal** (`setup` config).
- Which skill and file (`SKILL.md` or one of its `references/`). A dev-flow lesson (start, end, access, a repo rule)
  → `nawy-dev-flow:improve-flow`.

## 2. Draft the edit

Find the plugins repo: `<root>/nawy-plugins` (default `~/nawy/nawy-plugins`) or wherever the person has it; else clone
`ezzhassan97/nawy-plugins` there, never inside a product repo, with `GH_TOKEN=$(gh auth token --user
<github.account>)`. Fetch; an open PR on the same thing (`gh pr list --repo ezzhassan97/nawy-plugins --search
"<words>"`) → add to it or stop. Make the smallest change that carries the rule: replace a line rather than add a
paragraph; keep `SKILL.md` under ~150 lines and its description's trigger words. Never secrets (passwords, tokens,
account IDs, `.env` values) or personal data. Show the diff.
A lesson that needs a **new skill**, not an edit → write it with Claude Code's `skill-creator` skill when installed
(draft, test prompts, tune the description so it triggers), else by hand; then add its `GUIDE.md` (`CONTRIBUTING.md`).

## 3. Pull request (only on yes)

Follow the repo's `CONTRIBUTING.md`: branch `<initials>/improve-<slug>` from the latest `origin/main`,
`sh scripts/validate.sh` passes, patch version bump in the plugin's `plugin.json` and its `marketplace.json` entry,
one `CHANGELOG.md` line, commit, push the branch, `gh pr create --repo ezzhassan97/nawy-plugins --base main --title
"improve: <lesson>"` with what changed, why (the session's example), and how it was tested. Never merge; the owner
reviews. Give the PR link, and say the lesson applies now in this session; teammates get it after the merge and
`/plugin marketplace update nawy`.

No access to the repo (clone or push refused) → save the diff as
`<product-workspace>/outputs/improve-flow/<date>-<slug>.patch` and tell the person to send it to the owner.

---
name: improve-flow
description: Turns something learned while building (a repo rule, a gotcha, a changed access step, a better way to do a dev step) into the concrete edit to the right nawy-dev-flow skill, profile or reference in the nawy-plugins repo, and opens a PR for the owner after the user says yes (the CONTRIBUTING flow). Use when, during building, the user says "remember this for everyone", "add this to the plugin", "the plugin got this wrong", or a dev skill hits something its instructions didn't know (a new branch rule, bot command, repo convention). Product and design lessons go to nawy-product-flow:improve-flow. Not for personal settings (setup) or one repo's AGENTS.md.
argument-hint: "[what was learned]"
---

# Improve flow: turn a lesson into a plugin PR

The plugins live in one GitHub repo, `ezzhassan97/nawy-plugins`. This skill turns one lesson from this session into
one small PR there; the owner reviews and merges it, and then everyone gets it. One lesson per PR.

## 1. Name the lesson

One sentence: what happened, what the right behaviour is, how we know (the error, the tech lead's words, a merged
PR). Not sure it is true for everyone → ask the user; personal preferences go to their config or AGENTS.md instead.
A lesson about a product-flow skill (story, design, prd…) → `nawy-product-flow:improve-flow`.

## 2. Find where it belongs (smallest place)

| Lesson | File (in the nawy-plugins repo) |
|---|---|
| a product fact: repo, branch flow, reviewer, DB, access needs | `plugins/nawy-dev-flow/profiles/<product>.json` |
| an access step, bot command or message template | `plugins/nawy-dev-flow/skills/access/references/requests.md` |
| where outputs go | `plugins/nawy-dev-flow/references/workspace-layout.md` (and the product plugin's copy) |
| how a skill should behave | that skill's `SKILL.md` |
| a config key | `plugins/<plugin>/references/nawy-config.md` in **all three** plugins (identical) + the setup that asks it |
| a new product with no profile | a new `profiles/<product>.json` from that person's `dev-flow.json`, no secrets |
| a whole new skill | `plugins/<plugin>/skills/<name>/`: written with Claude Code's `skill-creator` skill when installed (draft, test prompts, tune the description), plus its `GUIDE.md` (`CONTRIBUTING.md`) |

## 3. The edit

1. The repo: `<root>/nawy-plugins` (default `~/nawy/nawy-plugins`) or wherever the user has it; else clone
   `ezzhassan97/nawy-plugins` there, never inside a product repo (with `GH_TOKEN=$(gh auth token --user
   <github.account>)`). Fetch, branch `<prefix or initials>/improve-<slug>` from the latest `origin/main`. An open PR
   on the same thing (`gh pr list --repo ezzhassan97/nawy-plugins --search "<words>"`) → add to it or stop.
2. Make the smallest edit that teaches it: one line or one table row beats a new section. Keep the file's style.
   Never secrets: no passwords, tokens, account IDs, DB logins, `.env` values, hosts with credentials.
3. Bump the patch version of the plugin in its `plugin.json` **and** its entry in `.claude-plugin/marketplace.json`
   (they must match), and add a `CHANGELOG.md` line.
4. `sh scripts/validate.sh` → fix every error.
5. Show the diff and the PR text to the user. Only on their yes: push the branch and
   `gh pr create --repo ezzhassan97/nawy-plugins --base main --title "improve: <lesson>" --body "<what, why,
   evidence, how tested>"`. The owner reviews and merges; never merge it. Give the PR link.

No access to the repo (clone or push refused) → save the diff as
`<product-workspace>/outputs/improve-flow/<date>-<slug>.patch` and tell the person to send it to the owner.

## 4. Until it merges

Tell the user the lesson also applies now in this session (follow it), and that teammates get it after the merge
and `/plugin marketplace update nawy`.

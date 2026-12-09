---
name: learn
description: Makes the Nawy plugins better as they are used - when a session discovers a repo rule, a gotcha, a changed access step or a better way to do a step, it writes the concrete edit to the right skill, profile or reference in the nawy-plugins repo and opens a PR for the owner after the user says yes (the CONTRIBUTING flow). Use when the user says "remember this for everyone", "add this to the plugin", "the plugin got this wrong", "update the skill", or when a skill hits something its instructions didn't know (a new branch rule, a new bot command, a repo convention). Not for the person's own settings (setup) or one repo's AGENTS.md.
argument-hint: "[what was learned]"
---

# Learn: turn a lesson into a plugin PR

## 1. Name the lesson

One sentence: what happened, what the right behaviour is, how we know (the error, the tech lead's words, a merged
PR). Not sure it is true for everyone → ask the user; personal preferences go to their config or AGENTS.md instead.

## 2. Find where it belongs (smallest place)

| Lesson | File (in the nawy-plugins repo) |
|---|---|
| a product fact: repo, branch flow, reviewer, DB, access needs | `plugins/nawy-dev-flow/profiles/<product>.json` |
| an access step, bot command or message template | `plugins/nawy-dev-flow/skills/access/references/requests.md` |
| where outputs go | `plugins/nawy-dev-flow/references/workspace-layout.md` (and the product plugin's copy) |
| how a skill should behave | that skill's `SKILL.md` |
| a config key | `plugins/<plugin>/references/nawy-config.md` in **both** plugins (identical) + the setup that asks it |
| a new product with no profile | a new `profiles/<product>.json` from that person's `dev-flow.json`, no secrets |

## 3. The edit

1. The repo: `~/nawy/nawy-plugins` or wherever the user has it; else clone `ezzhassan97/nawy-plugins` there (with
   `GH_TOKEN=$(gh auth token --user <github.account>)`). Fetch, branch `<prefix or initials>/learn-<slug>` from the
   latest `main`.
2. Make the smallest edit that teaches it: one line or one table row beats a new section. Keep the file's style.
   Never secrets: no passwords, tokens, account IDs, DB logins, `.env` values, hosts with credentials.
3. Bump the patch version of the plugin in its `plugin.json` **and** its entry in `.claude-plugin/marketplace.json`
   (they must match), and add a `CHANGELOG.md` line.
4. `sh scripts/validate.sh` → fix every error.
5. Show the diff and the PR text to the user. Only on their yes: push the branch and
   `gh pr create --base main --title "learn: <lesson>" --body "<what, why, evidence>"`. The owner reviews and merges;
   never merge it.

## 4. Until it merges

Tell the user the lesson also applies now in this session (follow it), and that teammates get it after the merge
and `/plugin marketplace update nawy`.

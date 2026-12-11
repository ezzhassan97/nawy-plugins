# Contributing

Anyone in the squad can add or improve a skill. The owner reviews every PR. Keep it small: one skill or one fix per PR.

## Steps

1. `git checkout -b <your-initials>/<what>` from the latest `main`.
2. Change or add the skill (layout below).
3. Test it locally: `claude --plugin-dir ./plugins/<plugin>` in a throwaway folder, then ask for the thing in plain
   words and check the skill triggers and works. Try one prompt that should **not** trigger it.
4. `sh scripts/validate.sh` (runs `claude plugin validate` on the marketplace and all three plugins, and checks the shared
   files are in sync). Fix every error.
5. Bump the version (below), add a line to `CHANGELOG.md`.
6. Open a PR to `main` with: what changed, why, how you tested it. The owner reviews and merges. Never merge your own.

## Layout

```
plugins/<plugin>/
  .claude-plugin/plugin.json      name, version, description
  references/                     files several skills share (config format, Jira, design style)
  scripts/                        scripts several skills share (dev-flow.mjs)
  profiles/                       per-product repo facts (dev flow only), data not instructions
  skills/<skill-name>/
    SKILL.md                      required
    references/  scripts/  assets/  only when that skill needs them
```

## SKILL.md rules

- Frontmatter: `name` = the folder name (kebab-case), `description` = what it does + "Use when …" with the words people
  really say, and what it is **not** for when a neighbour skill is close. Optional `argument-hint`.
- Under ~150 lines. Steps a person can follow; point to files instead of copying them.
- Plain words: the readers are product people.
- Paths to plugin files are relative to the skill folder (`../../references/jira.md`).
- Shared by all three plugins, identical copies (validate.sh checks): `references/nawy-config.md`, `scripts/guard.mjs`
  and `hooks/hooks.json` (the safety hook). Change all or none.
- Per-person settings live in `~/.claude/nawy/config.json`, never in the plugin. A new setting: add it to
  `references/nawy-config.md` (all three plugins keep an identical copy) and to the `setup` skill that asks for it.
- Product facts (repos, branches, reviewers) go in `plugins/nawy-dev-flow/profiles/<product>.json`.

## Never

- Rename or remove a skill (people's shortcuts and habits call it). Replace behaviour inside it; if a skill must go,
  keep it one release with a description saying what replaced it.
- Put secrets in the repo: tokens, passwords, DB logins, `.env` values, hostnames with credentials, personal emails
  or phones. Repo names, branch flows, Jira keys and GitHub logins are fine (the repo is private).
- Vendor third-party plugins: list them in `.claude-plugin/marketplace.json` instead.
- Weaken a safety rule (never merge, never push to protected branches, migrations local only, never touch deployed
  things) without the owner's explicit OK in the PR.

## Versions

Semantic: a new skill or option → minor (2.1.0); a fix → patch (2.0.1); a change that needs everyone to rerun setup →
major. Bump it in both places: `plugins/<plugin>/.claude-plugin/plugin.json` and its entry in
`.claude-plugin/marketplace.json` (and `metadata.version` there for a release of both). The two must match
(`claude plugin validate` warns otherwise; `plugin.json` wins).

**Every change that should reach teammates needs a bump.** Claude Code decides a plugin needs updating by its
version, not the commit: new commits with the same version are never picked up by `/plugin marketplace update nawy`
or auto-update.

## Outputs and layout

A skill that writes files writes them to `<product>/product-workspace/outputs/<type>/` as
`plugins/nawy-dev-flow/references/workspace-layout.md` says (the product plugin keeps a copy; change both). New
output type → a row there first. Learned facts go to the smallest place (a profile row, a template line), as the
`improve-flow` skill's table lists.

## Docs

A new or changed skill updates its row in `docs/skills-dev-flow.md` or `docs/skills-product-flow.md` (what it does,
3–6 steps, status). `scripts/validate.sh` also fails when a SKILL.md points to a file that does not exist.

## The reference site

`site/` is the guide: an overview page and one page per plugin listing every skill (what it does, what to say, what you get, an example, steps). It is
built from the repo, never edited by hand: each skill's `SKILL.md` frontmatter plus a `GUIDE.md` beside it. **Every
new skill needs a `GUIDE.md`**, in this format (headings exactly as written):

```
---
title: Start a story
category: Build            (dev flow: Get started | Build | Test and fix | Review and quality | Access and data | Help | Improve;
                            product flow: Get started | Discover and define | Design | Plan | Report | Measure | Launch | Help | Improve)
who: PM | Developer | Everyone
---
## What it does     2-3 sentences
## Use it when      bullets
## Say              bullets, each a quoted example prompt; the first is the most typical
## What you get     bullets
## Example          a line of prose and a fenced ```text block
## Steps            numbered list
## Good to know     bullets; `skill-name` links to that skill
```

Rebuild with `node scripts/build-site.mjs` and commit `site/` with your change (`--strict` fails on a
missing or incomplete guide). `scripts/validate.sh` fails if the page is out of date, and a GitHub Action rebuilds and
commits it on every merge to `main`.

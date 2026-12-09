---
name: architecture
description: Maps a Nawy repo or one module in plain language (what the parts are, how a request flows, where the data lives, what depends on what) and proposes refactors as a sequence of small, safe, separately shippable PRs - never a big-bang rewrite. Orchestrates mattpocock-skills (codebase-design, domain-modeling, improve-codebase-architecture), archify for a picture when wanted, and ponytail; adds Nawy rules (PR branches from config, repo conventions, never merge). Use when the user says "map the backend", "how is X structured", "explain this module", "plan a refactor", "this code is a mess, what should we do", or before a big feature that touches shared code. Not for a quick health/dead-code report (health) or reviewing one change (review).
argument-hint: "[repo or module path]"
---

# Architecture: map, then small safe steps

Read-only until the user picks a step. Reads the main clone at the latest base (`git -C <clone> fetch -q origin`,
read `origin/<base>`; never switch the main clone's branch) or their worktree copy. The reader is a product person:
every finding says what it means for the product first, then the file.

## 1. Map

1. Scope: the repo, or the module they named (not found → list the top folders and ask). Read `AGENTS.md`/`CLAUDE.md`, the `conventions` checklist, the folder
   tree (2–3 levels), entry points (routes, controllers, pages), the data layer (entities, schemas, migrations).
2. Trace one real flow end to end that they care about (e.g. "save a unit"): screen → API call → controller →
   service → database, with file:line at each hop.
3. Words: the `domain-modeling` skill (mattpocock-skills) for the glossary of the module's real concepts, when the
   names are confusing; never rename anything here.
4. A picture only if they want one: the `archify` skill (Code Analysis mode) or a Mermaid diagram in the report.

Output, short: parts (one line each), the traced flow, the data, what depends on what, the 3 riskiest spots (most
changed + most depended on: `git log --since=90.days --name-only --format= | sort | uniq -c | sort -rn | head`).

## 2. Diagnose

Use the `codebase-design` vocabulary (deep vs shallow modules, seams, interfaces): where a change today has to touch
many files, where logic is copy-pasted, where a module leaks its internals. For a deeper survey with a visual
report the user can type `/mattpocock-skills:improve-codebase-architecture` (it only runs when a person types it).
Each problem: what it costs the squad (slower features, bugs in X), with evidence (file:line, change counts).

## 3. Plan: a ladder of small PRs

For the top 1–3 problems, a sequence where **each step is one PR that ships on its own and changes no behaviour**
unless the step says so:

| # | PR | What changes | Risk | Proof it's safe | Size |
|---|---|---|---|---|---|
| 1 | add tests around X | tests only | none | they pass on base | S |
| 2 | extract Y behind the same interface | internal | low | same tests pass | S |
| … | | | | | |

Rules: tests first where the repo has tests (`/mattpocock-skills:tdd`); the smallest change that works (`ponytail`);
reuse what the repo has; no new framework or dependency without the tech lead; a schema change is its own step and
needs the owner's yes (migrations local only); each PR goes to that repo's PR branch from `dev-flow.json`; the
tech lead sees the whole ladder before step 1.

## 4. Save and hand over

Save the map and plan to `<product-workspace>/outputs/architecture/<date>-<repo>-<module>.md`
(`../../references/workspace-layout.md`); a rerun rewrites that same file. Then: the user picks a step → it
becomes a story and runs through `start` → `end` like any other work. Never start a step, create tickets or open PRs
from here without their yes.

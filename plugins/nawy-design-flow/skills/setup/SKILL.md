---
name: setup
description: Onboarding for nawy-design-flow - explains what the plugin does (design without a designer, the way IMS did it), asks a few multiple-choice questions about the product (web or mobile, frontend repo, product URL, existing Figma links, design artifacts or screenshots, whether it is live, not launched or being revamped, whether to add an in-app design-system gallery and who may see it), saves the answers and shows the recommended path. Use when someone installs the plugin or says "set up design flow", "onboard me to the design flow", "what can the design plugin do", "start a design system for <product>". Not for designing one screen (nawy-product-flow design).
argument-hint: "[product]"
---

# Setup: onboard a product to the design flow

The person may be a PM, a full-stack PM or an engineer. Plain words, one screen at a time.

## 1. Say what this plugin does (one screen)

"No designer, no Figma, still one look. This plugin takes a product to where IMS is now:"

| Step | Skill | You end with |
|---|---|---|
| 1 | `scan` | a baseline: stack, screens, Figma links, how consistent the UI is (score + numbers) |
| 2 | `system` | ONE design artifact: page 1 Design system, then login, shell, home, one page per menu item |
| 3 | `library` | tokens + a shared component folder in the repo (raw and entity components), optional gallery page |
| 4 | `guard` | a repo skill, a lint check and a hook, so every person and agent builds in the same look |
| 5 | `migrate` | pages moved onto the library one by one, behaviour unchanged, before/after for the PR |

Show the IMS numbers from `../../references/ims-case.md` in two lines as the target.

The three Nawy plugins (all from the `nawy` marketplace, one shared settings file):

| Plugin | For | Start with |
|---|---|---|
| `nawy-product-flow` | the product side: ideas, PRDs, stories to Jira, screen designs, reviews, roadmap, data, videos | `/nawy-product-flow:setup` |
| `nawy-dev-flow` | building in the real repos: your own running copy, a story to a PR for the tech lead, UAT, bug fixes | `/nawy-dev-flow:setup` |
| `nawy-design-flow` | one look without a designer: design system artifact, shared components, guardrails, page migration | `/nawy-design-flow:setup` |


## 2. Ask (multiple choice, recommendation first, one message)

1. **Product**: IMS / E-realty / Listing / other (name).
2. **Platform**: web / mobile / both.
3. **Frontend repo**: the local path (offer the ones in `workspaces.<product>` from the config); none yet → "not
   built yet".
4. **Product URL** (staging or production) to look at the real screens; optional.
5. **Existing design sources** (multi-select): Figma links (paste) / a Claude design artifact (paste) / screenshots
   / none.
6. **State**: live, has a design system / live, no design system (most common) / not launched yet / revamp the look.
7. **In-app gallery page**: yes, behind a permission (which role or menu, e.g. "Tech Playground, admins") / no.

## 3. Save

Write `designFlow.<product>` in `~/.claude/nawy/config.json` (format: `../../references/nawy-config.md`), keep every
other key; reuse `productFlow.<product>.frontendRepo` and `designArtifact` if they exist, fill them if not. No
secrets. Show what was saved.

## 4. Recommend the path

| State | Path |
|---|---|
| live, no design system | `scan` → `system` (from the code) → `library` → `guard` → `migrate` |
| live, has one | `scan` (how coherent?) → `guard` (if missing) → `migrate` the worst areas |
| not launched | `system` (2–3 directions, pick one) → `library` → `guard`; no migrate |
| revamp | `scan` → `system` (new direction from the old screens) → `library` → `guard` → `migrate` (here a redesign is the point, say so) |

Offer to start step 1 now. Mention `/nawy-design-flow:help` and that the product's own repo skill (after `guard`)
is what keeps Claude, Codex and people consistent day to day.

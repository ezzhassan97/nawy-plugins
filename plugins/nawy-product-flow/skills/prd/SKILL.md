---
name: prd
description: Writes a PRD / feature spec for a Nawy product - problem, the metric to move, users and flows, scope and non-goals, requirements, data and backend rules, edge cases, rollout, open questions - grounded in the product's real screens, Jira and code (read-only); saved as Markdown, with a visual spec when a flow needs a picture, and split into stories on request. Use when someone asks for a PRD, spec, product requirements, feature definition, or "write this up properly" for something bigger than one story. Not for a single user story (story) or a picture-first explainer (visual-spec).
argument-hint: "[feature]"
---

# PRD / spec

**The whole feature in words**, bigger than one ticket. Not `story` (one buildable ticket for Jira), `visual-spec`
(the same knowledge as a clickable picture) or `ideate` (still choosing what to build).

Shorter is better: a developer, a tester and a manager each find their part in a minute.

## 1. Gather (ask once, then read)

Ask in one message (multiple choice, recommended first): the problem and who has it, the metric it should move,
deadline or release, what is out of scope. Then read: the ideation note, related Jira epics and stories, the current
screens, and read-only the code the feature touches (`productFlow.<product>.repos`; `nawy-dev-flow:conventions` when
installed). Never invent a number or a behaviour: write "(to confirm)".

## 2. Write

```markdown
# <Feature> — PRD
Draft · <you.name> · <product> · <date>

## In short            3 bullets: problem, what we build, how we know it worked
## Problem             who, how it shows up today, cost; evidence with source and date
## Goal and metric     now → target, by when (Verified / Assumed); non-goals
## Users and flows     the main flow as numbered steps
## Requirements        numbered by area, testable, Must / Should / Could
## Data and backend    entities and fields, sources, jobs, limits, migrations (flag schema changes)
## Edge cases          empty, errors, permissions, scale, Arabic / RTL
## Rollout             flags, migration order, who is told, how we measure
## Open questions      each with an owner
```

A flow with branches, states or a before/after → offer `visual-spec` and link it instead of drawing in Markdown
(a Mermaid block is fine for a quick sketch). Screens → `design`, linked.

## 3. Save and hand over

`<workspace>/outputs/prds/<kebab-feature>/prd.md` (`../../references/workspace-layout.md`). Update the same file on
later rounds. Show the PRD in the chat and list the "(to confirm)" points with who should answer each. Offer:
"Split it into stories?" → show the split as a numbered list (title, one line, size, in build order; each small and
shippable) and wait for a yes; then the `story` skill per slice (each asks before filing in Jira). Sharing → `publish`.

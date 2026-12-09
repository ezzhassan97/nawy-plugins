---
name: prd
description: Writes a PRD / feature spec for a Nawy product - problem, goals and the metric to move, users and flows, scope and non-goals, requirements, data and backend rules, edge cases, rollout, open questions - grounded in the product's real screens, Jira and code (read-only), with diagrams where a flow or data model needs one; saved as Markdown or a compact Nawy-styled page, and broken into stories on request. Use when someone asks for a PRD, spec, product requirements, feature definition, design doc for product, or "write this up properly" for something bigger than one story. Not for a single user story (story).
argument-hint: "[feature]"
---

# PRD / spec

Shorter is better: a developer, a designer and a tester should each find their part in a minute.

## 1. Gather (ask once, then read)

Ask (multiple choice, recommended first): the problem and who has it, the metric it should move, deadline or release,
what is out of scope. Read: the ideation note if any, related Jira epics/stories, the current screens, and — read-only
— the code that the feature touches (the dev workspace clones, `nawy-dev-flow:conventions` for where things live).
Never invent a number or a behaviour: mark "(to confirm)".

## 2. Write

```markdown
# <Feature> — PRD
Status: Draft · Owner: <you.name> · Product: <product> · Date

## In short            three bullets: problem, what we build, how we know it worked
## Problem             who, how it shows up today, cost; evidence with source and date
## Goals and metric    the metric, now → target, by when; non-goals
## Users and flows     the main flow as numbered steps (a diagram when there are branches)
## Requirements        numbered by area, testable, MoSCoW (Must/Should/Could)
## Data and backend    entities and fields touched, sources, jobs, limits, migrations (flag schema changes)
## Edge cases          empty, errors, permissions, scale (IMS: ~25k buildings per project), RTL/Arabic
## Rollout             flags, migration order, who is told, how we measure
## Open questions      with an owner each
```

Diagrams: a flow, sequence or ERD only where words are slower; `diagram-design` or `archify` when installed, else a
Mermaid block. Visual design stays in the `design` skill; the PRD links to it.

## 3. Save and hand over

`<productWorkspace>/specs/<kebab-feature>/prd.md`; on request also an HTML page in the design style
(`../../references/design-style.md`) for sharing (then the `publish` skill). Offer: "Split it into stories?" → for
each slice, the `story` skill (small stories, each shippable, in build order).

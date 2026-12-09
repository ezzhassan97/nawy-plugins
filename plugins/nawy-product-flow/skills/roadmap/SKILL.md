---
name: roadmap
description: Builds a product roadmap page for a Nawy product from Jira epics and releases plus the approved quarter plan - epics grouped Now / Next / Finished by the stage of their child tickets, tied to the quarter's streams and metrics, every release (fix version) with status and progress - as one compact Nawy-styled page, then publishes it to the product workspace site's Roadmap tab through the publish skill. Use when someone asks for a roadmap, "what's coming", a release plan, epics overview, or to refresh the Roadmap tab. Read-only on Jira. Not for planning the quarter (quarter-plan) or the quarter results (qbr).
argument-hint: "[product]"
---

# Roadmap

**A living snapshot of where things stand now**, refreshed from Jira any time. `quarter-plan` decides what the quarter
holds (and is the only one that creates epics, on a yes); `qbr` tells management what it achieved. Read-only on Jira: never creates, moves or edits epics, versions or dates (that is `quarter-plan` step 4 or
`backlog-grooming`, both after a yes).

## 1. Pull

1. Jira (`../../references/jira.md`), the product's project: epics not cancelled (key, summary, status, due date,
   description's first line), their children (`parent in (<epic keys>)`: status category, fix versions), versions
   (`getJiraProjectVersions`: name, released, release date).
2. The approved quarter plan, if any (`<workspace>/outputs/quarter-plans/<YYYY>-q<n>/index.html` data block): map
   each Jira epic to its stream and metric by name; list plan epics with no Jira epic yet, and Jira epics outside the
   plan.

Jira not reachable → say so and stop. No quarter plan → build without the objective strip and say so.

## 2. Stage each epic

- **Finished**: the epic is Done, or every child is Done and released (fix version released or merged to prod).
  "Ready for Deployment" is not finished: it is Now.
- **Now**: any child in progress, review, testing, UAT or Ready for Deployment, or some done with open ones left.
- **Next**: only To Do children, or none yet (rank, then due date).
Progress = done children / all children. Releases: released, current (unreleased with work in progress), planned.

Show the grouping as a short table (Now / Next / Finished × stream) and ask: hide anything (internal, bugs-only),
rename for the audience, reorder Next. Management audience → `../../references/management-rules.md` (no keys, no
status names, no counts beyond the progress bar).

## 3. Build

One self-contained page `<workspace>/outputs/roadmap/<product>-roadmap/index.html` in the design style
(`../../references/design-style.md`): header line (product, "Roadmap", date pulled); the quarter's objective and
metrics strip when a plan exists; three columns Now / Next / Finished of compact epic cards (name, one line, stream
chip, progress bar, release); then releases as a list with status and dates. Data as one JSON block at the top of
the script so a refresh only replaces it. Last line: "From Jira and the Q<n> plan, <date>". Refreshing = the same
file, updated in place.

## 4. Check and publish

Open at 1440 and 390 px, no console errors. Give the path. On a yes, `publish` with section `roadmap` (the owner's site already has
`roadmap-<product>` pages reading the Development data: replace one only if the owner agrees in the PR).

---
name: roadmap
description: Builds a product roadmap page from Jira for a Nawy product - epics grouped Now / Next / Finished by the stage of their child tickets, every release (fix version) with its status and progress, and optional themes - as one compact Nawy-styled page ready for the product workspace site. Use when someone asks for a roadmap, "what's coming", a release plan, epics overview, or a roadmap page for IMS, E-realty or Listing. Read-only on Jira. Not for a quarter plan with objectives and metrics (qbr).
argument-hint: "[product]"
---

# Roadmap from Jira

Read-only: never creates, moves or edits epics, versions or dates.

## 1. Pull

With the Atlassian connector (`../../references/jira.md`), for the product's project:
1. Epics not cancelled: key, summary, status, due date, description's first line.
2. Their child issues (`parent in (<epic keys>)`): status category and fix versions.
3. Versions (`getJiraProjectVersions`): name, released, release date, and the issues in each.

## 2. Stage each epic

- **Finished**: the epic is Done, or every child is Done.
- **Now**: any child In Progress / Code Review / Testing / UAT, or done children with open ones left.
- **Next**: only To Do / Open children, or none yet (ordered by rank, then due date).
Progress = done children / all children. Releases: released, current (unreleased with issues in progress), planned.

Show the grouping as a short table and ask: anything to hide (internal, bugs-only epics), rename for the audience, or
reorder in Next. Management audience → no Jira keys or status names on the page.

## 3. Build

One self-contained page `<productWorkspace>/roadmap/<product>-roadmap/index.html` in the design style
(`../../references/design-style.md`): a header line (product, "Roadmap", date pulled); three columns Now / Next /
Finished of compact epic cards (name, one line, progress bar, release); below, the releases as a list with status
and dates; the data as a JSON block at the top of the script so the next refresh only replaces it. Last line:
"From Jira, <date>".

## 4. Check and hand over

Open at 1440 and 390 px. Give the path. Sharing on the product workspace site → the `publish` skill (the owner's site
already has `roadmap-<product>` pages reading the Development data; publish there only as a new page or a replacement
the owner agrees).

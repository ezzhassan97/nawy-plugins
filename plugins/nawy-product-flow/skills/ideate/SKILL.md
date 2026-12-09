---
name: ideate
description: Brainstorms a product idea or problem with the person as a sharp thinking partner - frames the problem and who has it, checks what exists today (the product's screens, data, Jira backlog), generates distinct options, compares them on value, effort and risk, and lands on a recommendation and the smallest next step (a story, a spec or a prototype). Saves a one-page idea note. Use when someone says brainstorm, ideate, explore options, "what if we", "how might we", "I have an idea", or wants to think through a problem before writing requirements. Not for writing the story itself (story) or a full spec (prd).
argument-hint: "[idea or problem]"
---

# Ideate

A conversation, not a document dump. One step at a time; ask, then build on the answer.

## 1. Frame (ask, max 3 questions, multiple choice with a recommended answer)

- The problem in one sentence, and who has it (ops team, sales, developers, end buyers).
- How it shows up today and how often; what it costs (time, money, errors).
- What success looks like (a metric that would move).

## 2. Ground it (quietly, then summarise in 3–5 lines)

- What exists: related Jira epics and stories (`searchJiraIssuesUsingJql` with the topic's words), earlier ideation
  notes in `<productWorkspace>/ideation/`, the product's current screens (the prototype or the person's screenshots).
- Facts beat opinions: when a number would settle it, say which and where it could come from (don't invent one).

## 3. Options

3–5 options that are really different (not variations): include "do nothing / a process change" and the smallest
version. One table:

| Option | What it is | Value | Effort (S/M/L) | Risk | Smallest test |

Push back where an idea is bigger than the problem; say so plainly.

## 4. Decide

Recommend one, with why in two lines and what would change the recommendation. The person picks.

## 5. Save and next step

`<productWorkspace>/ideation/<kebab-topic>/README.md` (one page: problem, options table, decision, open questions,
next step), or an HTML page in the design style (`../../references/design-style.md`) if it will be shown. Then offer
the next skill: `prd` (needs a spec), `design` (needs a prototype), `story` (ready to build).

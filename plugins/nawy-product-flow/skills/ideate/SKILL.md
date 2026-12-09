---
name: ideate
description: Brainstorms a product idea or problem with the person as a sharp thinking partner - frames the problem and who has it, checks what exists today (screens, data, Jira backlog), generates 3-5 really different options, compares them on value, effort and risk, and lands on a recommendation and the smallest next step (story, PRD, visual spec or prototype). Saves a one-page idea note. Use when someone says brainstorm, ideate, explore options, "what if we", "how might we", "I have an idea", or wants to think a problem through before writing requirements. Not for writing the story (story), a full spec (prd) or next quarter's plan (quarter-plan).
argument-hint: "[idea or problem]"
---

# Ideate

**Deciding what to build**, before any spec. Once an option is picked: `prd` (spec), `story` (one ticket).
A conversation, not a document dump. One step at a time: ask, then build on the answer.

## 1. Frame (max 3 questions, multiple choice, recommended first)

- The problem in one sentence, and who has it (ops, sales, developers, buyers).
- How it shows up today, how often, what it costs (time, money, errors).
- What success looks like: the metric that would move.

## 2. Ground it (quietly, then 3–5 lines)

- Related Jira epics and stories (`searchJiraIssuesUsingJql` with the topic's words), earlier notes in
  `<workspace>/outputs/ideation/`, the current screens.
- When a number would settle it, say which and where it could come from (`analytics`). Never invent one.

## 3. Options

3–5 really different options, including "do nothing / a process change" and the smallest version:

| Option | What it is | Value | Effort (S/M/L) | Risk | Smallest test |

Push back plainly where an idea is bigger than the problem. AI-shaped idea → offer `ai-opportunities` for cost.

## 4. Decide

Recommend one: why in two lines, and what would change the call. The person picks.

## 5. Save and next step

`<workspace>/outputs/ideation/<kebab-topic>/README.md` (problem, options table, decision, open questions, next step;
workspace: `../../references/workspace-layout.md`). Next: `prd` (needs a spec), `visual-spec` or `design` (needs a
picture), `story` (ready to build).

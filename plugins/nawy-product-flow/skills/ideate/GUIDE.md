---
title: Brainstorm an idea
category: Discover and define
who: PM
---
## What it does
A thinking partner for a product idea or problem. It frames the problem, checks what exists today, lays out 3-5 really different options with value, effort and risk, recommends one and names the smallest next step. It saves a one-page idea note.

## Use it when
- You have an idea and want to test it before writing anything.
- A problem keeps coming up and you are not sure what to build.
- You want options compared, including "do nothing".
- You want someone to push back if the idea is bigger than the problem.

## Say
- "Brainstorm how ops could stop copying prices by hand"
- "I have an idea: let developers upload their own floor plans"
- "How might we cut wrong data in Listing?"

## What you get
- Up to 3 framing questions, then an options table in the chat.
- A recommendation with the reason and what would change it.
- An idea note in `product-workspace/outputs/ideation/<topic>/README.md`.

## Example
```text
You: Brainstorm: ops copy developer prices into IMS by hand.

Claude: Related: IMS-2561 "Price sync" (open), 2 earlier notes.

| Option              | What it is                 | Value | Effort | Risk        | Smallest test          |
|---------------------|----------------------------|-------|--------|-------------|------------------------|
| Do nothing          | Keep the weekly copy       | Low   | S      | Stale prices| -                      |
| Sheet import        | Upload a developer sheet   | Med   | S      | Format drift| 3 developers, 1 month  |
| Feed sync           | Daily sync from feeds      | High  | L      | Feed access | 1 developer feed       |
Recommend: sheet import first; feed sync if 3+ developers offer feeds.
```

## Steps
1. Claude asks up to 3 questions: the problem, how it shows up today, what success looks like.
2. It checks related Jira tickets, earlier notes and current screens.
3. It shows 3-5 options in one table.
4. It recommends one; you pick.
5. It saves the note and suggests the next step.

## Good to know
- A conversation, one step at a time; it never invents a number.
- Next steps: `prd` (spec), `visual-spec` or `design` (picture), `story` (ready to build).
- AI-shaped ideas can go to `ai-opportunities` for a cost estimate.
- Next quarter's plan is `quarter-plan`, not this.

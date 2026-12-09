---
title: Find AI opportunities
category: Discover and define
who: PM
---
## What it does
The product side of AI. It explains AI ideas in plain words, finds where AI would clearly save manual work in your product, and checks whether an existing AI feature uses an old or too-expensive model. Costs use model prices fetched live, never from memory.

## Use it when
- You want to know where AI could help your product.
- An AI feature feels too expensive and you want cheaper options.
- You need a monthly cost estimate before pitching an AI idea.
- You want RAG, embeddings or agents explained without jargon.

## Say
- "Where could AI help IMS?"
- "Is our floor plan AI feature too expensive?"
- "Explain embeddings with a Nawy example"

## What you get
- A ranked opportunity table in the chat with value, effort, risk and an estimated monthly cost.
- The cost formula and its inputs, so you can change them.
- A note in `product-workspace/outputs/ai/<date>-<topic>.md`.

## Example
```text
You: Where could AI help IMS?

Claude: Prices fetched live from OpenRouter on 9 Dec.
| Opportunity              | Manual work today      | AI pattern    | Value | Effort | Est. cost/month | Confidence |
|--------------------------|------------------------|---------------|-------|--------|-----------------|------------|
| Read developer brochures | ~40 h/month (Assumed)  | Vision + LLM  | High  | M      | ~$30            | Medium     |
| Match duplicate compounds| ~300 items (Assumed)   | Embeddings    | Med   | S      | ~$2             | High       |
Smallest test: a 50-item dry run before any build.
```

## Steps
1. Claude asks which you need: explain a concept, find opportunities, or check a feature.
2. For opportunities, it finds manual work in Jira, PRDs and screens.
3. It fetches current model prices and estimates the monthly cost.
4. It ranks the options and recommends the top 2-3, each with a small test.
5. It saves the note and suggests `ideate` or `prd` next.

## Good to know
- Any paid AI call, even a test, needs a cost estimate and your yes first.
- If live prices cannot be fetched, it gives the formula only.
- Code-level AI reviews go to a developer (`nawy-dev-flow:ai-audit`).
- It does not build the feature; that is `story` and the developers.

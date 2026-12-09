---
name: ai-opportunities
description: The product side of AI for Nawy PMs - explains AI concepts in plain words (LLMs, embeddings, RAG, agents, vision, cost per token), finds where AI would clearly improve the product (manual typing, reading files, classifying, matching, searching by meaning, summarizing) and where an existing AI feature is outdated or too expensive, with rough monthly cost estimates using model prices checked live at run time (never from memory); outputs a ranked opportunity table. For a repo-level technical AI audit it hands off to nawy-dev-flow's ai-audit when installed. Use when someone asks where AI could help, AI ideas for the product, "is our AI feature too expensive", "which model should we use", "explain RAG / embeddings / agents", or AI cost estimates. Not for building the feature (story, nawy-dev-flow).
argument-hint: "[product | feature | concept]"
---

# AI opportunities

Three asks, one skill. Ask which if unclear: **explain** a concept / **find** opportunities / **check** an existing
AI feature's model and cost.

## Explain (concepts)

Use `references/ai-primer.md`: the concept in 2 lines, a Nawy example, what it costs, when not to use it. One
concept per answer unless asked for more. No jargon left unexplained.

## Find opportunities

1. **Where work is manual today** (ask + read): stories and epics with words like manual, upload, review, typing,
   copy, check, classify (`searchJiraIssuesUsingJql`); ops steps in PRDs; screens with long forms; data the
   analytics reference marks as hand-filled.
2. **Score each** in one table:

| Opportunity | Manual work today (hours/month or items) | AI pattern | Value | Effort S/M/L | Risk (wrong answers, privacy) | Est. cost/month | Confidence |

   Volumes Verified or Assumed (`../../references/management-rules.md`); cost from step 4 below.
3. Recommend the top 2–3, each with the smallest test (a 50-item dry run before any build). Next: `ideate` or `prd`.

## Check an existing AI feature

What model, how many calls per item, tokens per call, items per month (from the person, the code read-only, or the
provider's usage export). Compare with 2–3 current alternatives at live prices: same quality tier cheaper, a newer
model, batch/caching discounts. Flag: an old model generation, paying top-tier prices for classification, no
caching on repeated prompts, calls on every view instead of once per item.

## Live prices (always at run time)

Fetch the current list, e.g. OpenRouter's public models API `https://openrouter.ai/api/v1/models` (per-token prompt
and completion prices, context length) or the provider's pricing page; note the date fetched. Monthly cost = items ×
calls × (input tokens × input price + output tokens × output price). Show the formula and inputs so they can change
them. Never quote a price from memory; if the fetch fails, say so and give the formula only.

## Technical audit

Repo-level questions (prompt quality, retries, error handling, where calls happen in code) → `nawy-dev-flow:ai-audit`
when installed; otherwise say it needs a developer and give the checklist above.

Save: `<workspace>/outputs/ai/<date>-<topic>.md`. Running any paid AI call (even a test) needs the cost estimate and a
yes first.

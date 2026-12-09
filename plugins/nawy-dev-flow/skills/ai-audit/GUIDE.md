---
title: Audit our AI
category: Review and quality
who: PM
---
## What it does
Finds every place a repo uses AI (model calls, prompts, embeddings), estimates what each costs per month from prices checked live, and flags waste and risk like no caching or an oversized model. It also suggests cheaper or newer models and up to 5 places where AI would clearly help.
## Use it when
- You want to know where the product uses AI and what it costs
- Someone asks "are we on the right model?"
- You are looking for the next AI feature to build
## Say
- "AI audit of the IMS backend"
- "How much does our AI cost?"
- "Where could we add AI in Listing?"
## What you get
- A report at `outputs/ai-audit/<date>-<repo>.md`
- "In one minute" and a "Do next" table in the chat
- Every cost with its assumptions, marked "≈" when estimated
## Example
```text
You: AI audit of the brochure extractor

Claude: In one minute
- Spend ≈ $410/month, almost all on brochure extraction
- Biggest saving: cache the 6k-token system prompt (≈ $150/month)
- Biggest risk: no limit on pages per brochure (one big PDF can cost $8)
Do next
| # | What                         | Why                  | Saving/value  | Effort | Type  |
| 1 | turn on prompt caching       | same prompt each call| ≈ $150/month  | S      | fix   |
| 2 | test a smaller model on 20 real brochures | simple extraction | ≈ $120/month | S | model |
Prices read 2026-12-09 from OpenRouter. Report: outputs/ai-audit/2026-12-09-ims-ai.md
```
## Steps
1. Searches the code for AI SDKs, model names, prompts and vector stores.
2. Builds one row per AI feature: what it does, model, input, trigger, volume.
3. Fetches live prices and estimates cost per call and per month.
4. Flags smells and suggests 1–2 alternative models each.
5. Lists up to 5 AI opportunities, then writes the report.
## Good to know
- Read-only: no code changes, no paid AI calls, no keys read (key names only).
- Never uses remembered prices; if a price can't be checked, it says so.
- Never switch models blindly: test on 20 real examples first.
- A row becomes work through `start`, on your yes.

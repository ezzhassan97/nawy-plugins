---
name: ai-audit
description: Audits the AI in a Nawy repo for a product manager - finds every model call, prompt and embedding, which models and providers are used, estimates cost per call and per month from live prices, flags architecture smells (no caching, oversized prompts, wrong model tier, no evals, no structured output, no limits or retries), suggests newer or cheaper models checked live at run time, and spots places in the product with no AI yet where it would help; writes a short prioritized report in plain words. Read-only. Use when the user asks "where do we use AI", "how much does our AI cost", "AI audit", "are we on the right model", "cheaper model", "where could we add AI". Not for building an AI feature (start) or a general code health check (health).
argument-hint: "[repo]"
---

# AI audit

Read-only: no code changes, no paid API calls, no keys read (`.env` key **names** only). Repos from `dev-flow.json`
(or the one named), read at the latest base. Explain every term once in plain words (a **token** ≈ ¾ of a word,
what models charge by; an **embedding** = text turned into numbers to search by meaning; **caching** = reusing a
repeated part of a prompt at a discount).

## 1. Find the AI

`git grep -n -I -E` over the repo (skip `node_modules`, lockfiles, `dist`) for:
- SDKs and calls: `openai`, `@anthropic-ai`, `anthropic`, `google-genai`/`@google/genai`/`generativeai`,
  `bedrock`, `openrouter`, `langchain`, `llamaindex`, `ai/` (Vercel AI SDK), `mistral`, `cohere`, `ollama`,
  `chat.completions`, `messages.create`, `generateContent`, `embeddings`, `responses.create`.
- Models: strings like `gpt-`, `o3`, `o4`, `claude-`, `gemini-`, `text-embedding-`, `voyage`, `llama`, model names
  in config/env key names (`*_MODEL`).
- Prompts: `prompts/` folders, long template strings with "You are", system prompts, `.md`/`.txt` prompt files.
- Vector stores: `qdrant`, `pinecone`, `pgvector`, `weaviate`, `chroma`, `$vectorSearch`.

Per AI feature, one row: what it does for the user · file:line · provider + model · input (what goes in, rough size)
· output (free text / JSON) · trigger (user click, cron, every record) · volume (calls per day: from the trigger,
cron schedule, or the data counts via `node scripts/dev-flow.mjs sql "SELECT COUNT(*) …"` read-only; else ask the
user, else a stated guess).

No AI found → say so with the searches run, skip to step 5 (opportunities).

## 2. Cost (live prices only)

Fetch current prices at run time; never use remembered prices:
- OpenRouter's public model list `https://openrouter.ai/api/v1/models` (per-token `pricing.prompt` /
  `pricing.completion`, context length; no key needed) for most providers;
- the provider's own pricing page when the model isn't there (note the date read).
Cost per call = input tokens × input price + output tokens × output price (estimate tokens from the prompt file
size: characters ÷ 4). Per month = per call × calls per month. Show the assumptions next to each number; mark
estimates "≈". No live price reachable → write "price not checked" for that model; never fill in a remembered one.

## 3. Smells (each with evidence and what it costs)

| Smell | Look for |
|---|---|
| Wrong tier | a top model for simple classification/extraction; a tiny model for hard reasoning |
| No caching | the same long system prompt / document sent on every call, no prompt caching or result cache |
| Oversized prompts | whole records or documents sent when a few fields would do; no truncation |
| No structured output | parsing free text with regex where JSON schema / tool output exists |
| No limits | no max tokens, no timeout, no retry with backoff, loops over all records (cost spikes) |
| No evals | no test set or check that answers stay right when the prompt or model changes |
| Old model | a model the provider has a newer, cheaper or better version of (from the live list) |
| Secrets / PII | user personal data sent to a model without need; keys in code |

## 4. Better models (live)

For each feature: 1–2 alternatives from the live list (same or better capability class, lower price or newer),
with the price difference per month. Say "test on 20 real examples before switching" — never switch blindly.

## 5. Opportunities

Scan the product's screens and flows (routes, pages, cron jobs, manual admin work, free-text fields, search, bulk
imports) for places with no AI where it clearly helps: extraction from documents, summarising, smart search,
classification, drafting. Max 5, each: the user problem, the idea, rough cost/month, effort S/M/L.

## 6. Report

`<product-workspace>/outputs/ai-audit/<date>-<repo>.md` (`../../references/workspace-layout.md`):
```
# AI audit — <repo> — <date>
## In one minute        (3–5 bullets: spend ≈ X/month, the biggest saving, the biggest risk)
## Do next              (≤ 6 rows: what · why · saving or value · effort · type fix/model/new)
## AI features today    (the table from step 1 + cost)
## Smells
## Cheaper / newer models (prices read <date> from <source>)
## Opportunities
## How this was made    (searches, sources, assumptions)
```
Show "In one minute" and "Do next" in the chat. Turning a row into work → a story via `start`, on their yes.

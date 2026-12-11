---
name: research
description: Turns raw evidence into product findings - user research (interview notes, support tickets, WhatsApp or sales feedback, survey answers, app reviews) synthesized into themes with quotes, counts and who said it, and competitor research (other proptech and inventory products, on the live web) into a feature comparison with screenshots and sources; ends with the opportunities and what to do next. Use when someone says "what are users saying about X", "synthesize these interviews", "summarize this feedback", "how do competitors do X", "competitor analysis", "research X before we build it". Not for brainstorming options (ideate) or writing the spec (prd).
argument-hint: "[question] [sources]"
---

# Research

Start from the question the person wants answered ("why do brokers stop using the units page?"). Product: from the
config's `products` unless named. Raw files with personal data stay in `outputs/research/<slug>/raw/`, never on a
page; quotes are anonymised (role, not name).

## User research

1. Read every source given (files, pasted text, a Drive folder, a Slack or WhatsApp export).
2. Code each piece: who (role, segment), what they said, the job they were trying to do, the pain, how strong.
3. Group into 3–7 themes. Each theme: one-line finding, how many sources say it (n of N), 1–3 short quotes,
   who it affects. Separate what users **did** from what they **asked for**.
4. Say what the evidence cannot answer and how to find out (a question, a data pull with `analytics`).

## Competitor research

1. Agree the list (3–6): who the person names, plus Egyptian and regional proptech or inventory tools that fit.
2. For each, from their live site, app store pages, help docs and public demos: how they solve the question, with
   screenshots or links. Every claim has a source link and the date seen; no guessing at what is behind a login.
3. A comparison table (rows: capabilities that matter for the question; columns: us + competitors).

## Output

`<productWorkspace>/outputs/research/<YYYY-MM-DD>-<slug>.md` (or an HTML page in Nawy style,
`../../references/design-style.md`, when asked to share it): question, method and sources, findings or comparison,
**opportunities** (ranked, each tied to evidence), next step (`ideate`, `prd` or `story`).

---
name: analytics
description: Product data analysis for any Nawy product - first learns the product's database (tables, relations, business cases, gotchas) into a reusable reference in the workspace, then turns a question into read-only SQL for Metabase (or runs it directly when a read-only connection is configured), checks the result, and answers insight-first with 1-3 good charts, never a number dump; keeps an analysis page when it should be shared. Use when someone asks how many, how much, trend, breakdown, funnel, cohort, compare, "pull the numbers", "write me a query", "learn our database", "is this feature working", or needs numbers for a deck or QBR. Not for Mixpanel event hygiene (mixpanel-audit), squad delivery stats (standup, monthly-review) or explaining a flow without data (visual-spec).
argument-hint: "[question]"
---

# Analytics: question → query → insight

**Answers a question with numbers from the product's database.** Not `mixpanel-audit` (checks whether the Mixpanel
tracking itself is clean, answers no business question).

Read-only, always. Mode from `productFlow.<product>.data.mode` (`../../references/product-config.md`): `direct` = run
queries through the person's read-only connector or `nawy-dev-flow:db`; `queries` = write the SQL, they run it in
Metabase and paste the result (CSV or a screenshot); no access = their files (CSV, Excel, a Sheet).

## 0. Learn the database (once per product, then keep it fresh)

No `<workspace>/references/db/README.md` yet → build it with `references/db-reference.md`: from the backend repo's
entities/migrations (read-only), and in `direct` mode `information_schema`. In `queries` mode, give them the 3 schema
queries from that file to run. Show the draft (core tables, relations, business cases) and ask what is wrong or
missing before saving. Every later analysis adds what it learns (a rule, a trap, a saved query) to that reference.

## 1. Pin the question

The metric, what counts (definition), the period, the cut. Two readings possible → one multiple-choice question,
recommended first. Name the source that can answer it.

## 2. Query

`SELECT` only, explicit columns, `LIMIT` on raw pulls, dates as parameters at the top, one query per question,
comments saying what each part does. Never `INSERT/UPDATE/DELETE/DDL`; never print connection strings or logins.
`queries` mode: give the SQL in one block with "Run in Metabase → New → SQL query → paste → Download CSV".

## 3. Check

Row counts, nulls, duplicates (one row per what?), a spot-check of 3 rows against the business cases. Say what looks
off before answering. Staging or local data is never presented as real.

## 4. Answer (insight first)

1. **The answer in one line**, with the number and its meaning ("Listings with floor plans grew 18% → 31% since the
   library went live").
2. 2–3 bullets: why, what stands out, what to do.
3. 1–3 charts, only when they say something a sentence can't (follow the `dataviz` skill when installed; Nawy series
   colours Blue `#015C9A`, Teal `#7DCBC1`, Cyan `#00BDCF`, Navy `#1E4164`; one Orange highlight; Poppins).
4. A small table only if needed. Source, date pulled, and Verified/Assumed on every number.

## 5. Keep it (on request)

`<workspace>/outputs/analytics/<topic>/`: `index.html` (design style `../../references/design-style.md`), the `.sql`
next to it, a CSV snapshot without personal data. Same topic again → update the same page. Sharing → `publish`.

Never: personal data (names, phones, emails) in answers or pages: aggregate. CRM/customer data: ask the person to
confirm it's allowed before touching it.

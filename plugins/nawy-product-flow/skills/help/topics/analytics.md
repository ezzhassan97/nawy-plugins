# Help: analytics

| Skill | What it does | Say |
|---|---|---|
| analytics | learns your database once, then answers questions with an insight and 1–3 charts | "how many units were added per developer last month" |
| analytics (learn) | maps tables, relations and business rules into a reusable reference | "learn the IMS database" |
| mixpanel-audit | checks every event and property, outputs a tracking-plan sheet + fix list | "audit our Mixpanel" |
| qbr | proposes one query per live feature to prove its impact | "QBR for Q4" |

## How data access works (set in `setup`)

| Mode | What happens |
|---|---|
| Give me queries (default) | Claude writes Metabase SQL; you run it in Metabase and paste the result |
| Query directly | Claude runs read-only queries through your connector or the dev-flow `db` skill |
| None | numbers come from you or files you share (CSV, Excel, Sheets) |

## Rules

- Read-only, always. Never `INSERT`, `UPDATE`, `DELETE` or schema changes.
- Every number says its source and date; estimates are marked **Assumed**.
- No personal data (names, phones, emails) in answers or pages: aggregate.
- Answers lead with the insight, not a table dump.

No Mixpanel connector? The audit walks you through exporting Lexicon (events and properties) as CSV.

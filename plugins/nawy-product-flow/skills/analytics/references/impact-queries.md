# Proving a feature's impact with one query

Used by qbr, review and monthly-review when a live feature has no number. One query per feature, proposed in this
shape so a non-technical person can run it and read it.

## The card (show it per feature)

| | |
|---|---|
| Feature | Floor plans library (live 2 Dec 2026) |
| Success means | more listings carry a floor plan, added with less manual work |
| Metric | % of active listings with ≥ 1 floor plan |
| Windows | before: 30 days before live · after: from live to today (or 30 days after) |
| Query | below, dates at the top |
| Read it as | after − before in points; > +5 pts = clear win, ±2 = no change |
| Tag | Verified once the result comes back; until then "Assumed" or "not measured yet" |

## SQL pattern (MySQL; adapt names from `<workspace>/references/db/README.md`)

```sql
-- Impact of <feature>, live <YYYY-MM-DD>
SET @live = '2026-12-02', @days = 30;
SELECT
  CASE WHEN t.created_at <  @live THEN 'before' ELSE 'after' END AS period,
  COUNT(*)                                                     AS items,
  SUM(t.<success_condition>)                                   AS successes,
  ROUND(100 * SUM(t.<success_condition>) / COUNT(*), 1)        AS pct
FROM <table> t
WHERE t.created_at >= DATE_SUB(@live, INTERVAL @days DAY)
  AND t.created_at <  DATE_ADD(@live, INTERVAL @days DAY)
  AND <base filter, e.g. deleted_at IS NULL>
GROUP BY period ORDER BY period DESC;
```

Metabase's SQL editor doesn't run `SET`: in `queries` mode inline the dates instead of `@live`/`@days`.

## Picking the metric (by feature type)

| Feature type | Good metric |
|---|---|
| Data coverage (AI extraction, new library) | % of records with the field filled, before vs after |
| Speed (automation, bulk tools) | median hours from created to published / processed |
| Quality (validation rules) | open issues per 1,000 records; % fixed within 7 days |
| Adoption (new screen or action) | distinct users doing the action per week (Mixpanel if the product has it) |
| Cost (AI model change) | cost per item × items per month, from the provider's usage export |

Avoid: counts that grow on their own (total rows), metrics with < 30 items per window, windows crossing another big
release (say so if they do).

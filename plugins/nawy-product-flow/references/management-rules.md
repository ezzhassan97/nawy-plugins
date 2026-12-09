# What management sees

Applies to everything shown to management: review, monthly-review (management audience), qbr, quarter-plan,
roadmap, release announcements to leadership.

## Never on the page
- Story, ticket, PR or bug counts; velocity; story points; anything about how busy the squad was.
- Jira keys, Jira links or status names ("Code Review", "Ready for Deployment"). Say Live, In testing, Building, Next.
- Bug fixes and cosmetic tweaks, unless the person asks for one.
- A number nobody measured. No estimate dressed as a fact.

## Always
- Epics and features that went **live**, each told as: problem → what we built → impact on a number.
- Every number has a source and a date, and a tag: **Verified** (a query result or a report the person gave) or
  **Assumed** (an estimate, a target, or not measured yet). Assumed numbers look different (muted, an "assumed"
  chip), never big and blue.
- One idea per slide or section, conclusion first, short words.

## Getting impact numbers
1. Ask the person for the number and where it comes from.
2. None? Propose one query per feature (`../skills/analytics/references/impact-queries.md`): the metric, a
   before/after window around the live date, the SQL for Metabase. Run it only when `data.mode` is `direct`;
   otherwise the person runs it and pastes the result.
3. Still none → the feature shows "Impact: not measured yet" plus the query to run. Never invent.

---
name: mixpanel-audit
description: Audits a product's Mixpanel tracking end to end - every event and property - finding duplicates under different names, naming-convention breaks, data stuffed into event names that belongs in properties, missing or wrong super (global) properties and user-profile properties (so cohorts and personas break down well), dead events (not firing → delete or fix) and missing events for key flows; outputs a standard tracking-plan sheet (event, trigger, properties, types, owner, status) as a spreadsheet ready for Google Sheets plus a prioritized fix list. Uses the Mixpanel connector when available, else guides a Lexicon export. Use when someone says audit Mixpanel, clean our events, tracking plan, event taxonomy, "our Mixpanel is a mess", "why can't I break down by X". Not for answering a data question (analytics).
argument-hint: "[product]"
---

# Mixpanel audit

**Checks the tracking, not the business.** It tells you which events and properties are broken, duplicated or
missing; to answer a question like "how many leads last month", use `analytics`.

Read-only on Mixpanel: the audit proposes; the person (or their developer) changes tracking and hides/deletes events
in Mixpanel. Product with `productFlow.<product>.mixpanel = null` → say so and stop.

## 1. Get the inventory

- **Connector** (ToolSearch `mixpanel`): list events and properties with last-seen dates and 30/90-day volumes,
  super properties, user-profile properties.
- **No connector** → guide the export, one step at a time: Mixpanel → Data Management → **Lexicon** → Events →
  Export CSV; same for Event Properties and User Profile Properties; plus Insights → event "All events" → breakdown
  by Event Name, last 90 days → export CSV (volumes). They drop the files in
  `<workspace>/outputs/mixpanel/<date>/raw/`.
- The product's key flows (ask, or from the PRDs and stories): the 5–8 journeys that matter (sign up, search, lead,
  booking…), and the code that sends events (grep the frontend repo for `mixpanel.track` / `track(`; read-only).

## 2. Run the checks (`references/tracking-plan.md` has the rules)

1. **Duplicates**: same action under different names (`Search`, `search_performed`, `Searched Property`).
2. **Naming**: breaks of the chosen convention (default `Object Action`, Title Case, past tense: `Property Viewed`).
3. **Data in names**: values baked into event names (`Viewed Compound 123`, `Filter_Price_Click`) → one event + a
   property.
4. **Properties**: same meaning, different names (`compound_id`, `compoundId`); wrong types (numbers as strings);
   high-cardinality junk.
5. **Super properties**: platform, app version, user type, product area, logged-in state set once, not per event.
6. **User profile**: `$name`/`$email` policy, role, city, signup date, persona fields so cohorts break down.
7. **Dead events**: 0 events in 90 days → delete, or fix if the flow still exists in code.
8. **Missing**: steps of each key flow with no event; funnels that can't be built.

## 3. Outputs

1. **Tracking plan sheet** `<workspace>/outputs/mixpanel/<date>/tracking-plan.xlsx` (the `xlsx` skill when
   installed; else one CSV per tab), tabs and columns in `references/tracking-plan.md`: Events, Properties, Super &
   Profile, Fix list. Opens in Google Sheets (File → Import). Copy the agreed plan to
   `<workspace>/references/tracking-plan.csv` once they approve it.
2. **Fix list in chat**: top 10 by impact (P1 breaks a key funnel or persona breakdown, P2 duplicates and data in
   names, P3 naming and cleanup), each with the one-line fix and who does it (PM in Lexicon / developer in code).
3. Offer: stories for the developer fixes (the `story` skill), grouped in one story per area.

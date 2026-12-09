# Reading a design into requirements

What to pull out of screenshots (or recording frames), area by area. Go top to bottom, left to right, the way a
user meets the screen, and write one numbered subsection per area that is actually there. Skip what isn't shown;
mark what is shown but ambiguous "(to confirm)".

## Entry point
- Where it is reached: which nav group and item (and its icon/label), which page, which button, row action, tab or
  menu — and the URL path when it shows (`/developers`, `/areas/seo`).
- New page vs pop-up vs drawer vs tab on an existing page.

## Page header and summary cards
- Title, subtitle, primary buttons (`+ Create …`) and what each opens.
- Summary / analytics cards: what each counts, whether clicking one filters the table, what the numbers include.
- Tabs across the page: the tabs, their counts, what each tab shows or filters.

## Search, filters, sorting, group by
- **Search**: which fields it searches (name, ID, …), live or on Enter.
- **Each filter**, by label: its kind — single select, multi-select, searchable dropdown ("search within
  dropdown"), date range, number range, toggle, tree (e.g. area → sub-area) — its options and where they come from
  (fixed list vs data), and its default.
- Filter chips, `Clear all`, whether filters persist.
- **Sorting**: which columns, single vs multi-level sort, default order.
- **Group by**: which fields, how groups show (collapsible sections, counts, expand/collapse all).
- Column chooser, saved layout, export (what and in which format), pagination and page size.

## Table columns
For every column, left to right — use a `Column | Shows | Behaviour` table when there are many:
- **Shows**: the data and its type — text, number, currency (and which), percentage, date or date-time (format),
  boolean, status (the values and their colours as states, not styling), tags/chips, image/logo, user, count.
- **Behaviour**: a name underlined on hover that opens the details page (same tab or new tab); a copy-to-clipboard
  icon; an ID caption under the name (`ID# 1234`); a link to the website; a tooltip; an inline edit; a warning chip
  (e.g. `No Developer Linked`) and the action it leads to; how empty values show.
- Computed columns: say how they are computed if the design implies it (e.g. "available / total units").

## Row actions and bulk actions
- The actions menu on a row: each action, what it does, when it is hidden or disabled (and the tooltip explaining
  why), whether it asks for confirmation, what happens after (toast, table refresh, redirect).
- Selection checkboxes and the bulk actions that appear: each action and its effect on many rows.

## Pop-ups, forms and drawers
- What opens it; its title and any counter in it (e.g. "N groups are not synced").
- Each field: label, kind (text, number, dropdown single/multi, searchable, date, upload, toggle), required or
  optional, default, validation and its message, dependencies ("sub-area enabled after area").
- Rows or items inside it (e.g. a list with checkboxes ticked by default) and what each control does.
- Buttons: the primary action and its label (including live counts like `Sync N groups`), `Cancel`, what is saved,
  the success and failure messages, what refreshes afterwards.

## Details pages
- Header/identity section: what it shows and its actions.
- Each tab or section: the fields shown, which are editable, and how edits are saved.

## States and rules
- Empty state, loading, no results for a filter, error.
- Anything the design says about who can do what, limits, or rules ("only main projects, never phases").

## Screens with no UI change
Backend logic, jobs, cleanups and migrations are described as: the trigger (event, schedule, button), the rule,
which records it touches, the old → new mapping, what happens to records that don't fit, and how to verify the
outcome (the counts or queries a tester runs — they belong under Testing → Considerations).

## Example — a "Developers" page from one screenshot

```markdown
### 2.1 Entry Point
1. New `Developers` item in the side nav under Data, opening `/developers`.

### 2.2 Search and Filters
1. Search by developer name or ID.
2. Filters:
   1. `Listing Status` — multi-select: Active, Hidden.
   2. `Area` — searchable multi-select of all areas.
   3. `Has Projects` — single select: Yes, No.
3. Sorting on every column, multi-level; default: name A→Z.
4. Group by `Listing Status` or `Area`, groups collapsible with their counts.

### 2.3 Table Columns
| Column | Shows | Behaviour |
|---|---|---|
| Developer | Name and logo, `ID# 123` caption | Name underlined on hover, opens the developer's details page in a new tab; copy icon copies the ID |
| Projects | Count of main projects | — |
| Listing Status | Active / Hidden status pill | — |
| Created At | Date, `DD Mon YYYY` | — |

### 2.4 Row Actions
1. `Edit` — opens the edit pop-up with the developer's current data.
2. `Change Listing Status` — confirmation pop-up; hidden developers also hide their projects (to confirm).
```

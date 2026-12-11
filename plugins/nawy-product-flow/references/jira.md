# Nawy Jira: filing and reading

Use the **Atlassian connector**: `createJiraIssue`, `editJiraIssue`, `getJiraIssue`, `searchJiraIssuesUsingJql`,
`transitionJiraIssue`, and for anything else `discover` → `executeRead` / `executeWrite` / `executeDestructive`.
In Claude Code load them with ToolSearch; connector off for the session → `set_session_connector_enabled`
"Atlassian MCP" (tools arrive next turn). Not connected at all → the person connects it in Claude's settings.

## Constants (nawy.atlassian.net)

| | |
|---|---|
| cloudId | `0017b80f-36c4-4d72-b6b0-86e2ec8403f6` (or `jira.cloudId` in the config) |
| Projects | IMS `IMS` (id 10041, board 1197), E-realty `ER` (board 1365), Listing `NLP` (boards 3, 800; shared with other teams) |
| IMS issue types | Story `10009`, Task `10012`, Bug `10014`, Production Bug `10556` (bugs seen on production), Epic `10000`; `createJiraIssue` takes the type by name |
| IMS board | 1197 is Kanban (no sprints): the squad plans by monthly release (`fixVersions`, e.g. "December Release") |
| Fields | Epic = `parent` (legacy `customfield_10014`); Code Reviewer `customfield_10095`; `duedate`; `fixVersions`; Testing Environment `customfield_10531` (Staging `10475`, Testing `10474`); Tester `customfield_10094`; Development (branches/PRs) `customfield_10000` |
| People | never hard-coded: `executeRead lookupJiraAccountId` {query: name or email}; the person's own id is `you.jira` |
| IMS Open → To Do | transition "Ready for Dev" (id 2): needs a description and an epic first |
| IMS To Do → Code Review | To Do → "Development Started" → In Progress → "Pending Review" → Code Review (no direct move) |

Other projects (ER, NLP): find issue types and the Story screen's fields with `getJiraIssueTypeMetaWithFields`; use
the same rules where the field exists, skip it where not (say which). Move by transition name
(`listJiraIssueTransitions`).

## Filing a story

Defaults from `jira.defaults` in the config (`product-config.md`; `jira.defaults.<product>` overrides): due =
creation + `dueDays` (7); `release` and `epic` = `ask` → show the 3 likeliest open ones as numbered choices,
recommended first (or a fixed name / key). Ask all choices in one message, always overridable, then create.

1. **Assignee**: who the person names (`lookupJiraAccountId`). **Code Reviewer**: the squad rule is the assignee
   for squad stories; for the person's own build work (dev flow), their reviewer (`reviewer.<product>.jira`).
2. **Epic**: `project = <KEY> AND issuetype = Epic AND statusCategory != Done`; pick the one whose area fits. None
   fits → propose a new epic (2–4 word name, one-sentence description) and create it only on yes.
3. **Release**: the project's versions, take the last created: unreleased → use it; released → "Draft Version" if it
   exists and is unreleased; neither → propose one named after the month ("December 2026"), create on yes.
4. **Create**: `createJiraIssue` type Story (Task/Bug when it clearly is one), summary = title, assignee, parent =
   epic, priority Medium, `contentFormat: "html"`, the description below, and `fields`
   `[{"id": "customfield_10095", "value": {"id": "<reviewer accountId>"}}, {"id": "duedate", "value": "<today + dueDays>"},
   {"id": "fixVersions", "value": [{"id": "<id>"}]}]`.
   A rejected create says what's missing: fix and retry.
5. **To Do**: by transition name (IMS "Ready for Dev").
6. **Screenshots** under References (files only): `executeWrite uploadAttachmentToJiraIssue` {issueIdOrKey,
   filePath} → run the `uploadCommand` it returns → then `editJiraIssue` with the description again and each image as
   `<figure data-type="media-single" data-layout="center" data-width="60" data-width-type="percentage"><div data-type="media" data-media-type="file" data-id="FILE_ID" data-collection="COLLECTION" data-alt="name.png"></div></figure>`.
   Embedding fails → leave them attached.
7. **Check** with `getJiraIssue`: status, assignee, Code Reviewer, epic, due date, release. Report
   `https://nawy.atlassian.net/browse/<KEY>-<n>`.

## Description HTML

```html
<h2>1. Objective</h2><p>…</p><hr>
<h2>2. Requirements</h2><h3>2.1 Entry Point</h3>
<ol start="1"><li>…<ol start="1"><li>…</li></ol></li></ol>
<table><thead><tr><th>Column</th><th>Shows</th><th>Behaviour</th></tr></thead><tbody><tr><td>…</td><td>…</td><td>…</td></tr></tbody></table>
<h2>3. References</h2><ul><li><a href="…">…</a></li></ul>
<h2>4. Testing</h2><h3>Acceptance criteria</h3>
<ul data-type="task-list"><li data-type="task-item"><input type="checkbox"> …</li></ul>
<h3>Considerations</h3><ul><li>…</li></ul>
```
Inline `<strong>`, `<code>`, `<a href>`. No column layouts. Rewriting an existing description: read it with
`responseContentFormat: "html"` first and keep images and links exactly as they were.

Never without the person's yes: creating, moving or commenting on issues other than the one they asked for;
creating epics or versions.

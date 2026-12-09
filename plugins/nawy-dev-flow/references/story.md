# The Jira story

Four sections, in this order, written plainly for the developer and the tester. Jira descriptions go in as HTML
(`contentFormat: "html"`).

1. **Objective**: one or two sentences: the problem and what this changes for the user.
2. **Requirements**: numbered, grouped by screen or area; each one testable. Then **Acceptance criteria** as a
   checklist (action → expected result).
3. **References**: designs, prototype links, related stories, the API endpoints or tables involved.
4. **Testing**: the test data to use or create, the tables or screens to check, platforms and browsers, and what
   is risky.

## At start (draft)

Objective from what the user said; Requirements as far as known, otherwise "To be completed before the PR";
References with any link given; Testing "To be completed before the PR". Fields: project `jira.project`, type
Story, assignee `you.jira` (config), Code Reviewer (`jira.codeReviewerField`) = `reviewer.<product>.jira` (config) when the project has the field
(no reviewer chosen → leave it empty).

Defaults from `jira.defaults` in config (`workspace-layout.md`), all overridable:
- **Due date** = today + `dueDays` (default 7).
- **Release** (fix version): `"ask"` → list the project's unreleased versions, nearest release date first, the user
  picks; a fixed name → that one.
- **Epic** (parent): `"ask"` → list open epics (`project = <KEY> AND issuetype = Epic AND statusCategory != Done
  ORDER BY updated DESC`), the user picks one or "none"; a fixed key → that one.

Show the draft with these fields in one block; create it only on the user's yes. Then move it to
`jira.statuses.start`. A Bug (from `bug-scan`) follows the same rules with type Bug and its own sections (see that
skill).

## At end (complete)

Rewrite all four sections from what was actually built: the branch's diffs and this session. Fill any field still
empty. No PR links in the description: the story key in the branch, commits and PR titles links them (Jira's
Development panel shows them once GitHub for Jira is installed on the organization).

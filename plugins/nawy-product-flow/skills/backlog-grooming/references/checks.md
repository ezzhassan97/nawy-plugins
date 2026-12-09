# Grooming checks

Base JQL: `project = <KEY> AND statusCategory != Done` (+ `AND created >= "<from>"` for a period). Board → its
filter's JQL (`executeRead` getBoardConfiguration) instead of the project.

| Check | JQL / rule | Default action |
|---|---|---|
| Stale | `updated <= -90d AND sprint not in openSprints() AND fixVersion is EMPTY` | close as Won't Do with a comment, or keep if the person says it still matters |
| Dead bug | bug, `updated <= -60d`, no repro steps, env unknown | close, comment "can't reproduce; reopen with steps" |
| Duplicate | same or near-same summary (normalize case, punctuation, "v2", "enhancements"), same area, or description overlap | close the newer as Duplicate, link to the older |
| No epic | `parent is EMPTY AND issuetype != Epic` | move to the epic whose module fits |
| No release | in progress or later, `fixVersion is EMPTY` | set the current release |
| No assignee | in progress or later, `assignee is EMPTY` | ask who |
| Junk epic | name like Enhancements, General, Misc, Tasks, Bugs, Backlog, Q<n>, a person's name | merge children into module epics, then close the empty epic |
| Epic too big | > 40 open children or children spanning several modules | split by module |
| Bug unlinked | bug with no "relates to"/"is caused by" link to a story | link to the story whose feature it breaks |
| Bug env | no environment set | **prod** if found in production (report from users, ops), else **non-prod** (staging/testing) |
| Bug priority | none or "Medium" by default | prod + blocks work → Highest; prod + workaround → High; non-prod → Medium/Low |

IMS: Testing Environment field `customfield_10531` (Staging `10475`, Testing `10474`); prod bugs use the `prod`
label when no field fits. Other projects: check the Bug screen fields first (`getJiraIssueTypeMetaWithFields`); a
field that doesn't exist → use a label (`env-prod`, `env-staging`) and say so.

Never: change status of issues in an active sprint without asking; touch issues of another team on a shared project
(NLP: filter to the squad); delete anything not on an explicitly approved delete list.

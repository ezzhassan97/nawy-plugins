---
name: story
description: Writes a product user story in the squad's format (Objective, Requirements, References, Testing) from screenshots, a screen recording, a written description or any mix; saves it as Markdown in the product workspace; and offers to file it in Jira (assignee, code reviewer, due date, release, epic, screenshots). Use whenever someone asks for a user story, story, requirements, ticket or its description, or shares design screenshots, mockups or recordings of a page, table, pop-up, form, filter or flow and wants it described, even without saying "story". Also for stories with no design: backend logic, data cleanups, migrations, full-stack features. Nawy products: IMS, E-realty, Listing. Not for starting to build a story in the repos (nawy-dev-flow:start).
argument-hint: "[what to describe]"
---

# User story

**One buildable ticket** a developer picks up and a tester checks. Not `prd` (a whole feature, split into stories
later) or `visual-spec` (a flow explained as a page).

The story says **what** the feature does, precisely enough that a developer builds it and a tester checks it without
asking. The look lives in the design or prototype, so the story never describes colours, spacing or fonts; it
describes entry points, behaviour, data and rules. Product: from the config's `products` (first one) unless named.

## 1. Read what was given

- **Screenshots**: go through each slowly with `references/reading-designs.md` (entry point, search and filters,
  sorting, group by, columns, row and bulk actions, pop-ups and forms, states).
- **A recording**: Mac: `swift <this skill>/scripts/video_frames.swift <video> <out-folder> [every-seconds] [max-frames]`
  (defaults 2 s, 40). Windows, or no Swift: `ffmpeg -i <video> -vf fps=1/2 -frames:v 40 <out-folder>/frame-%03d.png`
  (install: `../../references/os.md`). Then read the frames in order as a flow. Neither → ask for screenshots.
- **A description** outranks what screenshots suggest. **No design**: triggers, rules, which records, old → new
  mapping, how to verify.
- Never invent behaviour: write the point with "(to confirm)" and ask after.

## 2. Write it

Title: the feature's short name in Title Case ("Developers Page", "Whatsapp Groups Syncing Button").

```markdown
# <Title>

## 1. Objective
<Two or three sentences: what is built and why: the user's problem or the business outcome.>

---

## 2. Requirements

### 2.1 Entry Point
1. <Where the user finds it.>

### 2.2 <Next area, in the order a user meets them>
1. <Requirement>
   1. <Detail>

## 3. References
- <Prototype link (IMS: https://ims-nawy-prototype.vercel.app), designs, recordings, docs.>

## 4. Testing

### Acceptance criteria
- [ ] <Where, what to do, what should happen.>

### Considerations
- <Test data, tables to check, backups before a migration, screens that must not change, platforms.>
```

- Numbered and nested numbered points, one behaviour each; no filler.
- Controls as on screen in backticks: `Resync`, `+ Create Group`. For each: what it does, options and default, what
  happens after. Data: what it shows, format, source. Validation, empty and error states when they matter.
- Many columns → a `Column | Shows | Behaviour` table. Full-stack: a short "Backend / data" subsection for rules that
  live there.
- Acceptance criteria: happy path, edge cases, then "nothing else changed" checks. This is what the tester runs.
- Big story (> ~10 acceptance criteria or several screens)? Offer to split it into smaller stories: small stories make
  small PRs, which the tech lead reviews faster.

## 3. Deliver

1. Show the whole story in the chat.
2. Save it: `<workspace>/outputs/stories/<YYYY-MM-DD>-<kebab-title>.md` (workspace:
   `../../references/workspace-layout.md`). Screenshots in a folder of the same name next to it, linked by relative path.
3. List the "(to confirm)" questions.
4. Ask in one message: "File it in Jira?" + assignee + the release and epic choices (3 each, recommended first) + due
   date (creation + 7 days by default). Wait for the yes.

## 4. File it (only on yes)

`../../references/jira.md`, "Filing a story", with the person's `jira.defaults`: the product's project, assignee as
named, Code Reviewer = the assignee (squad rule), due creation + 7 days, the chosen release and epic, To Do, the
description in HTML with a real checklist, screenshots under References. Report the link. Work the person builds themselves with `nawy-dev-flow:start` is filed there instead.

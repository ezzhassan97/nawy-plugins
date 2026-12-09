---
name: help-dev
description: One-screen explanation of how building works with nawy-dev-flow - start, build, end, PR - with a tiny diagram and example phrases. Use when someone asks "how does start/end work", "what happens when I start a story", "what is a worktree copy", "how do I build a feature". Not for running it (start, end).
---

# How building works

Show this, then answer their question.

```
 Jira story ──► start ──► your own copy of the repos ──► build with Claude ──► end ──► PR ──► reviewer merges
 (IMS-1234)     branch      .worktrees/<folder>-<repo>      small commits        review   into the repo's
                + apps      running on free ports           checks pass          + PR     PR branch
```

1. **start** `/nawy-dev-flow:start filters IMS-1234` — reads (or drafts, on your yes) the story, names a branch after
   it, makes a private copy of each repo from the base branch, starts the apps and proves data shows. Your main
   folders are never switched, so several stories can run side by side.
2. **build** — say what you want in plain words. Claude reads the repo's rules first (`conventions`), makes the
   smallest change that works, and commits as `IMS-1234: <what changed>`.
3. **end** `/nawy-dev-flow:end filters` — runs the checks and the `review` skill, completes the story, shows you a
   summary, and only on your yes pushes the branch and opens one PR per repo, then messages the reviewer.
4. **after** — the reviewer merges (never you, never Claude). Changes asked for → same branch, `start` again, `end`
   again (a new PR if the old one was merged).

Where things go: base and PR branch per repo come from your setup (`dev-flow.json`); outputs land in
`<product>/product-workspace/outputs/<type>/`.

Try: "start a copy for IMS-1234", "what changed in my copy?", "end filters".

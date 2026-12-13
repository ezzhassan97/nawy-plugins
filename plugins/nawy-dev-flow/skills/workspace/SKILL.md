---
name: workspace
description: Sets up and keeps ONE folder structure per Nawy product on the person's computer (Mac or Windows) - <root>/<product>/repos for the code (clones, worktree copies) and <root>/<product>/product-workspace/outputs/<type>/ for everything the plugins generate, with one short AGENTS.md per folder - and a tidy mode that finds duplicate, versioned or misplaced outputs (-v2, final, copy, outputs outside the layout) and proposes merging or moving them, acting only after a yes. Use when the user says "set up my folders", "where do my files go", "tidy my workspace", "clean up duplicates", "I can't find my outputs", when setup creates the layout, or when outputs pile up. Never deletes without a list and a yes.
argument-hint: "[setup|tidy|where <type>] [product]"
---

# Workspace

In plain words: this skill decides **where things live on your computer**. Each product gets one folder with two parts:
`repos/` (the company's code, plus the private copies you build in) and `product-workspace/outputs/` (every file the
plugins make for you: stories, bug reports, health checks…, sorted by type). It creates those folders, tells any
skill where to save, and tidies duplicates and strays, only after you say yes.

The layout and rules: `../../references/workspace-layout.md` (read it first; it is the contract both plugins write
by). Config: `~/.claude/nawy/config.json` (`root`, `products`, `workspaces`, `productWorkspaces`).

No mode given → config has no `root` → **setup**; else show the tree (2 levels) and ask: **tidy** (recommended) /
where does X go / repair the folders. Several products and none named → ask which (or all).

## setup (create or repair, idempotent)

1. Root: config `root`, else ask: **`~/nawy`** (recommended) / another folder. Products: config `products`, else ask.
2. `mkdir -p` for each product: `<root>/<product>/product-workspace/{references,outputs/<type>}` for every type in
   the layout's table, and `<root>/<product>/repos` for people who build (`setup` clones into it). Never touches
   what exists.
3. AGENTS.md (root, product, `repos/`, `product-workspace/`): create when missing; otherwise replace only the block
   between `<!-- nawy:start -->` and `<!-- nawy:end -->`. Content per the layout page, under 30 lines each.
4. Existing setup elsewhere (e.g. `~/dev/ims`, `~/dev/product-workspace`, a `product-workspace` inside a repo folder):
   keep the clones where they are (moving breaks worktrees) and point config at them; offer to **move outputs** into
   `product-workspace/outputs/<type>/` (list first, move on yes, leave a one-line `MOVED.md` where they were).
5. Save `root`, `workspaces.<product>`, `productWorkspaces.<product>` in config (merge). Show the tree (2 levels).

## where <type>

Answer with the exact folder for that type and product (from config + layout), and the file name pattern
`<YYYY-MM-DD>-<slug>.<ext>`. Any skill unsure where to write asks this.

## tidy (list first, act only on yes)

1. Scan `product-workspace/` (and the old locations from config) for:
   - **versions of one thing**: same slug with `-v2`, `v3`, `final`, `-new`, `copy`, `(1)`, `old`, dates differing
     only by a re-run;
   - **misplaced**: outputs outside `outputs/<type>/`, a type folder not in the layout, output files lying in
     `repos/` or inside a repo clone (not code);
   - **empty** folders and zero-byte files.
2. For each group, propose one action: **merge** (keep the newest as the one file; fold in anything unique from the
   others — show what), **move** (to the right type folder, renamed to the pattern), or **delete** (only exact
   duplicates by content hash, `shasum`). Show it as a numbered table: files → action → result.
3. On their yes (all, or the numbers they pick): do it. Deleting goes to the Trash (`mv` into `~/.Trash/`), never
   `rm`, and only after the list was shown. A name already in the Trash → add the time to the name, never overwrite.
   Merging rewrites the kept file only after showing what is folded in. Report what changed (numbered, before → after).
4. Never touch code repos' tracked files, `.env` files, `.worktrees/`, `raw/` exports, or anything inside git history.
5. Nothing found → say "tidy: nothing to do" and stop.

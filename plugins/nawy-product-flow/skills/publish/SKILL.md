---
name: publish
description: Puts a finished page (a review, reference, spec, prototype, analysis, roadmap) on the shared Nawy product workspace site - default the owner's https://ims-product-workspace.vercel.app - the site's way: its own folder under site/, one entry in assets/pages.js under the right product and section, built and checked locally, then a pull request to the site repo for the owner, who deploys. Never deploys, never touches the site password. Use when someone asks to publish, share on the site, add a page to the product workspace, put a review or reference online, or get a link for a page. Not for code PRs in the product repos (nawy-dev-flow:end).
argument-hint: "<page folder>"
---

# Publish to the product workspace site

The site (`site.url`, `site.repo`, `site.owner` in `~/.claude/nawy/config.json`): static, no build step, one shared
password set by the owner on Vercel (never write it anywhere; ask the owner for it to view). **Only the owner
deploys.** You prepare the page and open a PR; never `vercel deploy`. With `productFlow.<product>.site.mode` =
`own`, the site is the person's: same steps, they review and deploy it themselves.

## One page per topic, updated in place

Before adding anything, look for the topic's existing page (same slug in `site/assets/pages.js`, the same folder in
`<workspace>/outputs/`, or the same Claude artifact). Found → **update it** (new content, `updated` date bumped, the
PR says "Update <title>"); never a second page or a `-v2` slug. Claude artifacts the same: republish the existing
artifact as a new version instead of creating another. A new page only for a new topic.

## 1. Ready to publish?

The page is one self-contained folder (`index.html` + `assets/`), follows the design style
(`../../references/design-style.md`), opens with no console errors at 1440 and 390 px, and holds **no** personal
data (phones, emails, contract names), secrets, raw exports or source code. Numbers carry their source and date. Fix
before going on.

## 2. Get the site repo

`site.repo` (owner's: `ezzhassan97/ims-product-workspace`, private). Check access:
`gh repo view <site.repo> --json name` (with `GH_TOKEN` of the account that has access). No access → step 5 (hand it
over). Clone or update a copy outside any product repo (`~/dev/product-site`), and work on a new branch
`publish/<slug>`; never on main.

## 3. Add the page the site's way

Read the site repo's `AGENTS.md` first and follow it over this list. In short (owner's site):
- Folder `site/<slug>/` (kebab-case, unique). Pages built from a source project use `tools/build_site.py <slug>`
  (one config per page); a self-contained page is copied as is.
- The page loads `../assets/pages.js` then `../assets/shell.js` first in `<body>` (the shared header and navigation).
- One entry in `site/assets/pages.js` `PAGES`, like its neighbours:
  `{ product: 'e-realty', section: 'references', group: '<existing group>', slug, date: 'YYYY-MM-DD', title, blurb }`
  (`product` is `ims` by default, `e-realty` or `listing`; sections `references`, `reviews`, `roadmap`,
  `development`). Reviews go as `children` of the product's flat reviews page (`weekly-reviews`, `erealty-reviews`),
  newest first; follow how build_site.py writes them.
- Address: `/<product>/<section>/<slug>`. Check it locally with the site's preview server (`tools/serve.py`, or
  `python3 -m http.server` in `site/`): the page shows in the frame, the side navigation lists it, no console errors.

## 4. Pull request to the owner

Show the person the page's address, the `pages.js` line and the PR text, and wait for their yes. Then commit
(`Add <title> page` or `Update <title> page`), push the branch, `gh pr create --repo <site.repo> --base main` with: what the page is, the
product and section, its address once deployed, a screenshot, and "Built locally and checked at 1440/390". Reviewer:
`site.owner`'s GitHub login. Never merge, never deploy.

## 5. No access to the site repo

Zip the page folder (`<slug>.zip`) with a `PUBLISH.md` inside: title, product, section, group, description. Tell the
person to send it to the site owner (`site.owner`). Give them the path.

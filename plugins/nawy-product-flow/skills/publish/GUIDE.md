---
title: Publish to the site
category: Launch
who: Everyone
---
## What it does
Puts a finished page (a review, spec, prototype, analysis or roadmap) on the shared Nawy product workspace site. It adds the page the site's way, checks it locally, and opens a pull request for the site owner, who deploys. It never deploys itself.

## Use it when
- A page is ready and you want a link to share.
- You want a review, reference or roadmap on the product workspace site.
- You updated a page that is already on the site.
- You don't have access to the site repo and need to hand the page over.

## Say
- "Publish this review"
- "Put the price sync visual spec on the site under References"
- "Update the IMS roadmap page on the site"

## What you get
- The page's future address, its menu entry and the pull request text, shown before anything is pushed.
- On your yes, a pull request to the site repo for the owner.
- No access → a zip of the page with a short note, to send to the site owner.

## Example
```text
You: Publish the price sync visual spec.

Claude: Checks: no console errors at 1440 / 390, no personal data, sources dated. ✓
Existing page found: none, so a new page.
Address once deployed: /ims/references/developer-price-sync
Menu entry: { product: 'ims', section: 'references', group: 'Data', slug: 'developer-price-sync', ... }
PR: "Add Developer price sync page" → reviewer: the site owner.
Open the pull request?
```

## Steps
1. Claude checks the page is ready: self-contained, no console errors, no personal data or secrets.
2. It looks for an existing page on the same topic and updates it instead of adding a copy.
3. It adds the page folder and one menu entry on a new branch, and previews it locally.
4. It shows you the address, the entry and the PR text and waits for your yes.
5. It opens the pull request; the site owner reviews and deploys.

## Good to know
- Never deploys, never merges, never touches the site password.
- One page per topic, updated in place; no "-v2" copies.
- With your own site (set in `setup`), the same steps apply and you deploy it yourself.
- Code changes in the product repos are a developer flow, not this.

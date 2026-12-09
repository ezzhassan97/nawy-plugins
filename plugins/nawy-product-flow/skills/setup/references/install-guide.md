# Installing the tools, for non-technical people (Mac)

One tool at a time: say what it's for, run the check, install on yes, check again. Commands go in the Terminal app
(or Claude runs them). If a step asks for the Mac password, the person types it; Claude never sees it.

| Tool | What it's for | Check | Install |
|---|---|---|---|
| Homebrew | installs the others | `brew --version` | the one-line command from brew.sh (the person pastes it in Terminal: it asks for their password) |
| git | copies of repos, the site | `git --version` | `xcode-select --install` (Apple's Command Line Tools, also gives Swift for videos) |
| Python 3 | building site pages | `python3 --version` | comes with the Command Line Tools; else `brew install python` |
| GitHub CLI | reading repos and PRs | `gh --version` | `brew install gh`, then the person runs `gh auth login` → GitHub.com → browser |
| Node + npm | JS video renderer, your own site | `node --version` (18+) | `brew install node` |
| Vercel CLI | only for your own site | `vercel --version` | `npm i -g vercel`, then `vercel login` (browser) |

Several GitHub accounts? Use the one that sees the NawyRE org:
`GH_TOKEN=$(gh auth token --user <login>) gh repo view NawyRE/nawy-inventory-frontend --json name`.

## Own site (only if they chose "deploy your own")

1. Copy the site skeleton from the shared site's repo (ask the owner for read access) or start from one page in
   `<workspace>/outputs/`. Keep the Nawy style.
2. `vercel login`, then in the site folder `vercel link` (new project, their own account or Nawy team).
3. Protect it: Vercel → Project → Settings → Deployment Protection (password or Vercel login). The person sets the
   password in Vercel; it is never written in a file or the chat.
4. The first deploy is theirs: they run `vercel deploy --prod` themselves. The plugin's safety hook blocks Claude
   from deploying.
5. Save `site.url`, `site.repo`, `site.owner` (themselves) and `productFlow.<product>.site.mode = "own"`.

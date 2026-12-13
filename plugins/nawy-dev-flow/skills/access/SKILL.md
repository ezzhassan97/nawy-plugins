---
name: access
description: Step-by-step guide to every access a Nawy product person needs to run a repo locally - GitHub NawyRE organization and repo access, an AWS user and role, VPN credentials with OpenVPN Connect, the SSH key for the bastion tunnels, the staging database user that expires every 7 days, and the .env files - with the exact SRE Bot commands and Slack messages to send, a checklist that detects what is already done, and a "my access expired" path. Use when someone asks how to get access, "I can't clone", "permission denied", "VPN times out", "password expired", "AWS ExpiredToken", "which bot command", or when setup, start or db hit a missing access. Not for the database mechanics themselves (db skill).
argument-hint: "[what: github | aws | vpn | ssh | db | env | expired]"
---

# Access

The person is a product manager, maybe on their first day. Explain each item in one plain line, do every check
yourself, and tell them exactly what to type and where. The full templates: `references/requests.md`.

**Claude never handles secrets**: never send a Slack message or run a bot command for them, never read a password,
token or `.env` value into the chat (`sed -n 's/=.*//p' .env` shows key names only). They type requests themselves
and paste secrets straight into the file you name.

## 1. Checklist: what is already done

Run `sh ../../scripts/machine-check.sh` and these, then show a table (✓ done / – to do / ? can't tell):

| # | Access | Check (read-only) |
|---|---|---|
| 1 | GitHub login | `gh auth status` lists an account |
| 2 | NawyRE member + repo access | `GH_TOKEN=$(gh auth token --user <account>) gh repo view <org/repo> --json name` per repo in the profile |
| 3 | AWS (only repos that use it) | `aws sts get-caller-identity --profile <p>` → ok / ExpiredToken / none |
| 4 | VPN client + profile | OpenVPN Connect installed; they say whether the non-prod profile is imported |
| 5 | SSH key on bastions | key exists; `ssh -o BatchMode=yes -o ConnectTimeout=5 <bastion> true` → ok / "Permission denied (publickey)" (only when `dev-flow.json` has `tunnels`) |
| 6 | Database user | the backend's last error, or `node scripts/dev-flow.mjs doctor`; never probe the tunnel by connecting through it (`db` skill) |
| 7 | `.env` files | each main clone has `.env` (exists, git-ignored), key names match `.env.example` |

Which items a product needs: its profile (`../../profiles/<product>.json` → `databases`, `access`) or `dev-flow.json`.
No profile → ask the tech lead which of 3–6 apply; mark the rest "not needed".

## 2. Get what is missing, in this order

Each step: why in one line → where → exactly what to type (from `references/requests.md`) → what comes back → the
check from step 1 again. Wait for them between steps; one step at a time.

1. **GitHub**: a GitHub account (with their @nawy.com email recommended) → `gh auth login` (GitHub.com, HTTPS,
   browser; they run it) → `gh auth setup-git` → NawyRE invitation (infra channel) → `/repo-access` per repo.
2. **AWS** (skip unless a repo uses S3 / CodeArtifact / other AWS directly): invitation → portal password + MFA →
   role request (infra channel or the TEAM app). Region `eu-central-1`.
3. **VPN**: `/add-vpn-user` → `nawy-non-prod` → install OpenVPN Connect (its command for this OS in
   `../../references/os.md`, ask first) → import the profile from the guide link the bot sends → Mac: allow it in the
   background (Login Items); Windows: nothing to allow, it sits in the tray → connect.
4. **SSH key** (only with tunnels): no key → with their OK `ssh-keygen -t ed25519 -C "<name> laptop" -N "" -f
   ~/.ssh/id_ed25519`; show `cat ~/.ssh/id_ed25519.pub` (public, safe) → the bot's add-SSH-key command →
   `/ssh-info <env>` for the bastion host → into `dev-flow.json` `tunnels` (the `db` skill).
5. **Database user**: `/db-access` → system, environment (non-prod only), Editor (DML) or ReadOnly, reason →
   they paste the password into the main clone's `.env` (name the exact path and key) → `db` skill checks.
6. **`.env` files**: `cp .env.example .env` in each main clone (with their OK) → the tech lead fills the values →
   check `git check-ignore -q .env` (must be ignored) → key names match `.env.example`.

Done → `node scripts/dev-flow.mjs doctor` in the workspace; every ✗ maps to one of the steps above.

## 3. "My access expired" (the common case)

| Symptom | What expired | Fix |
|---|---|---|
| "Your password has expired", "Access denied for user" | DB user (every 7 days) | `/db-access` again → new password into `.env` → Claude copies the DB keys to the copies on staging (`db` skill) |
| `ExpiredToken`, `CredentialsProviderError`, `security token … expired` | AWS keys (hours) | fresh keys from the AWS access portal pasted by them into `~/.aws/credentials` under the same profile (or `aws sso login --profile <p>` if SSO is set up), restart the backend |
| VPN connects then times out | VPN password, or (Mac) background permission | Mac: Login Items → allow OpenVPN; Windows: another VPN or antivirus blocking it; else `/add-vpn-user` again |
| "Permission denied (publickey)" | SSH key removed from bastions | re-add the public key with the bot |
| `Repository not found` / 403 on clone or push | repo access or wrong GitHub account | `/repo-access`; check `github.account` in config is the NawyRE one |
| Error 1129 "blocked because of many connection errors" | someone probed the tunnel | infra channel: ask SRE to flush hosts; never probe again (`db` skill) |

## 4. Wrap up

Show the checklist again with what changed, and what is still waiting on someone else (an approval, the tech lead's
`.env` values). Anything you could not confirm → "confirm with your tech lead". A new step or a changed command
learned here → offer the `improve-flow` skill so the next person gets it.

# Access requests: where, what to type, what comes back

Learned from the owner's own requests (Slack, 2025-06 → 2026-12). Placeholders in `<angle brackets>`. Claude never
sends these: the person types them. What the bot sends back (passwords, hosts) stays in Slack or goes straight into
the file named below; never into the chat with Claude.

**Where**
- **SRE Bot**: a Slack app. Open it from Slack's sidebar (Apps → SRE Bot) and type its slash commands in its
  message box; the answer arrives there as a DM. Type `/` in that box to see every command it has.
- **#discuss-infrastructure-devops**: the infrastructure channel. Requests start with the SRE team's group mention
  (type `@` and pick the SRE team group; confirm the exact group name with your tech lead). The SRE Bot replies with
  a help card in the thread; an SRE engineer answers below it.

## 1. GitHub organization (NawyRE)

You need a GitHub account (a new one with your @nawy.com email is the usual choice) that is a member of NawyRE.
1. Not a member yet → post in #discuss-infrastructure-devops:
   `@<SRE team> please add my GitHub account <github-username> to the NawyRE organization`
   An invitation email arrives; accept it on github.com.
2. Then each repo: in the SRE Bot run `/repo-access` → repository = the exact repo name (e.g.
   `nawy-inventory-frontend`; a typo fails with "does not exist in the organization"), your GitHub username,
   permission Write. Approved → "Repository Access Approved". A pending one: post
   `@<SRE team> please approve my repo access on <repo>`.

## 2. AWS (only for repos that use AWS directly: S3 uploads, CodeArtifact packages)

1. An AWS user (IAM Identity Center): post `@<SRE team> could you please send me access to AWS, email: <you>@nawy.com`
   → "invitation sent" → accept the email, set your password and MFA in the AWS access portal (link in the email).
2. A role on an environment (e.g. Power-User on staging): post what and why, e.g.
   `@<SRE team> need <S3 / CodeArtifact read> access on AWS for <product>, <environment>, to <reason>`.
   For temporary elevated access the SRE team points to the **TEAM app** (AWS Temporary Elevated Access
   Management): https://team-idc.cooingestate.com → new request → account, role, duration, reason. Region is
   always `eu-central-1`.
3. Read-only usually comes first; ask for write only with a reason (the SRE team asks "why do you need write?").

## 3. VPN (non-prod network: databases, internal services)

1. In the SRE Bot: `/add-vpn-user` → environment `nawy-non-prod` (never `nawy-prod` for product work). The bot
   DMs your username and password, and the connection guide link
   (https://docs.cooingestate.com/infra/vpn/openvpn-connection.html) which has the profile to import.
2. Install **OpenVPN Connect** (openvpn.net → Download → macOS or Windows; or Mac `brew install --cask openvpn-connect`,
   Windows `winget install --id OpenVPNTechnologies.OpenVPNConnect -e`).
3. Import the profile from the guide, sign in with the bot's username and password (you type them in the app).
4. Mac: System Settings → General → Login Items & Extensions → Allow in the Background → turn on OpenVPN.
   (Without it the connection times out; seen 2026-10.) Windows: nothing to allow; the first connect may ask an admin
   "Yes" for its network driver.
5. Times out anyway → run `/add-vpn-user` again (it resets the password) and retry; still failing → post
   `@<SRE team> OpenVPN can not connect, keeps timing out, <Mac or Windows>, nawy-non-prod`.

## 4. SSH key on the bastions (tunnels to staging/testing databases)

1. Claude makes the key if missing and shows the **public** key (safe to share).
2. SRE Bot: its add-SSH-key command (type `/` and pick the ssh key one; confirm the name with your tech lead) →
   paste the public key → "installed on the staging,testing,development bastion hosts".
3. `/ssh-info <env>` (e.g. `/ssh-info staging`) shows the bastion host and tunnel commands for that environment:
   the tech lead or Claude puts the host into `dev-flow.json` `tunnels`.

## 5. Database user (expires every 7 days)

1. SRE Bot: `/db-access` → System (IMS work: `Listing` for the shared MySQL, `Ims` for its Postgres; E-realty:
   `E-realty`), Environment (`Staging`, or `Testing` for E-realty), Access Type `Editor Access (DML Access)` (or
   ReadOnly), Justification `testing`.
2. Non-prod is approved automatically within minutes ("Approved by: SRE Team"); the DM shows username, password,
   DB name and host, valid 7 days / 168 hours.
3. Paste the password (and host/user if new) into the main clone's `.env` yourself (the key names: ask Claude
   `which .env keys are the database login?`). Never paste it into the chat.
4. Production: not for product work. (Since 2026-11, prod Postgres goes through pgAdmin, time-boxed, approved by
   a person; Listing MySQL and DocumentDB still use ReadOnly requests.)

## 6. The .env files

`.env` holds each repo's settings and secrets. Start from the repo's `.env.example` (Claude copies it to `.env`);
the values come from your tech lead (how they share them: confirm with them), plus the DB login from step 5. Never
commit `.env`; never paste values into the chat.

## Not confirmed (ask your tech lead)

- The SRE team group's exact Slack name and the SRE Bot's add-SSH-key command name.
- How AWS keys are refreshed on your laptop (the owner pastes fresh keys from the AWS access portal's "Access keys"
  into `~/.aws/credentials`; `aws sso login` may work if your profile is set up for SSO).
- Which database and environment a product other than IMS / E-realty uses.

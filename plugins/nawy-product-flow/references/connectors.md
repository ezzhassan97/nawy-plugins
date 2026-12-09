# Connectors and tools: check and connect

Check each quietly, then show one table: ✓ ready / ✗ missing / – not needed. For ✗, give the one-line fix.

| Need | Check | Connect |
|---|---|---|
| Jira (Atlassian) | ToolSearch `atlassian`, then `atlassianUserInfo` | Claude → Settings → Connectors → Atlassian → Connect (Nawy Google login). Off in this session: `set_session_connector_enabled` "Atlassian MCP" |
| GitHub | `gh auth status` shows an account that sees NawyRE | `brew install gh`, then the person runs `gh auth login` (opens the browser) |
| Slack | ToolSearch `slack` (search and read tools) | Settings → Connectors → Slack. Skills only draft; the person sends |
| Mixpanel | ToolSearch `mixpanel` | Settings → Connectors → search "Mixpanel" (if the org allows it). None → mixpanel-audit guides a Lexicon export |
| Vercel | ToolSearch `vercel`, or `vercel whoami` | Connector, or `npm i -g vercel` then `vercel login`. Only for people running their own site |
| Google Drive | ToolSearch `drive` | Settings → Connectors → Google Drive, or the Drive desktop app (files under `~/Library/CloudStorage/`) |
| Metabase | nothing to connect | Claude writes the SQL; the person runs it in Metabase, unless `data.mode` is `direct` |

A connector added in Settings shows up in the next session (or after `/mcp`). Never ask for tokens, keys or passwords
in the chat: every sign-in happens in the browser or the app's own window.

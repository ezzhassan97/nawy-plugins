#!/bin/sh
# nawy-dev-flow: read-only check of what a Mac has for building in Nawy repos and what access is in place.
# Prints one line per item: "ok", "missing" or "check". Installs nothing, reads no secrets (names only).
# Used by the setup and access skills.   sh scripts/machine-check.sh [--help]
case "$1" in -h|--help)
  sed -n '2,4p' "$0" | sed 's/^# //'; exit 0;;
esac

has() { command -v "$1" >/dev/null 2>&1; }
line() { printf '%-8s %-22s %s\n' "$1" "$2" "$3"; }
tool() { # name, version command, what it is for
  if has "$1"; then line ok "$1" "$(sh -c "$2" 2>&1 | head -1)"; else line missing "$1" "$3"; fi
}

echo "== Tools"
tool brew "brew --version" "Homebrew: installs the other tools"
if xcode-select -p >/dev/null 2>&1 && has git; then line ok git "$(git --version)"; else line missing git "git: xcode-select --install"; fi
tool node "node --version" "Node.js: runs the apps and dev-flow.mjs (need 18+)"
tool npm "npm --version" "npm: comes with Node"
tool python3 "python3 --version" "Python 3: some repos and site builds"
tool yarn "yarn --version" "Yarn: installs packages in repos that use it (IMS, design-system work); corepack enable"
tool gh "gh --version" "GitHub CLI: clones repos, opens PRs"
tool jq "jq --version" "jq: reads JSON in hooks"
tool aws "aws --version" "AWS CLI: only for repos that need AWS (S3, CodeArtifact)"
tool docker "docker --version" "Docker/OrbStack: only if a repo runs its services in containers"
tool mysql "mysql --version" "MySQL client: only for a local database copy (brew install mysql@8.4)"
tool redis-server "redis-server --version" "Redis: only for repos whose backend needs it locally (brew install redis)"
if [ -d "/Applications/OpenVPN Connect.app" ] || [ -d "/Applications/OpenVPN Connect/OpenVPN Connect.app" ]; then
  line ok "OpenVPN Connect" "installed"
else line missing "OpenVPN Connect" "VPN client for the non-prod network"; fi

echo "== Access"
if has gh; then
  accts=$(gh auth status 2>&1 | sed -n 's/.*account \([^ ]*\).*/\1/p' | tr '\n' ' ')
  if [ -n "$accts" ]; then line ok "GitHub login" "$accts"; else line missing "GitHub login" "gh auth login"; fi
fi
if [ -f "$HOME/.ssh/id_ed25519.pub" ] || [ -f "$HOME/.ssh/id_rsa.pub" ]; then line ok "SSH key" "public key present"
else line missing "SSH key" "needed for the bastion tunnels"; fi
if has aws; then
  profiles=$(aws configure list-profiles 2>/dev/null | tr '\n' ' ')
  if [ -n "$profiles" ]; then line check "AWS profiles" "$profiles(validity: see the access skill)"; else line missing "AWS profiles" "none yet"; fi
fi
if [ -f "$HOME/.claude/nawy/config.json" ]; then line ok "nawy config" "~/.claude/nawy/config.json"
else line missing "nawy config" "run the setup skill"; fi
exit 0

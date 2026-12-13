#!/bin/sh
# Validate the marketplace and the three plugins, check the shared files are identical in all, check every file a skill
# points to exists, self-test the scripts. Run from anywhere.
cd "$(dirname "$0")/.." || exit 1
fail=0
for p in . plugins/nawy-dev-flow plugins/nawy-product-flow plugins/nawy-design-flow; do
  echo "== $p"; claude plugin validate "$p" || fail=1
done
for f in references/nawy-config.md references/os.md scripts/guard.mjs hooks/hooks.json; do
  for q in nawy-product-flow nawy-design-flow; do
    cmp -s "plugins/nawy-dev-flow/$f" "plugins/$q/$f" \
      || { echo "✗ $f differs between nawy-dev-flow and $q: keep them identical"; fail=1; }
  done
done
# Files a SKILL.md points to (../../references/x.md, ../db/SKILL.md, `references/x.md`) must exist.
for s in plugins/*/skills/*/SKILL.md; do
  d=$(dirname "$s")
  for r in $(grep -oE '(\.\./)+[A-Za-z0-9_./-]+\.(md|json|mjs|sh|html)|`references/[A-Za-z0-9_./-]+\.md`' "$s" | tr -d '`' | sort -u); do
    [ -e "$d/$r" ] || { echo "✗ $s points to $r, which does not exist"; fail=1; }
  done
done
node plugins/nawy-dev-flow/scripts/guard.mjs --test || fail=1
node --check plugins/nawy-dev-flow/scripts/dev-flow.mjs && sh -n plugins/nawy-dev-flow/scripts/ims-cron-locks.sh \
  && sh -n plugins/nawy-dev-flow/scripts/machine-check.sh || fail=1
# The reference site must be rebuilt from the current skills (node scripts/build-site.mjs).
node scripts/build-site.mjs --check || fail=1
[ $fail = 0 ] && echo "✓ all checks passed"
exit $fail

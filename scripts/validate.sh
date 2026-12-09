#!/bin/sh
# Validate the marketplace and both plugins, check the shared files are identical in both, self-test the scripts. Run from anywhere.
cd "$(dirname "$0")/.." || exit 1
fail=0
for p in . plugins/nawy-dev-flow plugins/nawy-product-flow; do
  echo "== $p"; claude plugin validate "$p" || fail=1
done
for f in references/nawy-config.md scripts/guard.mjs hooks/hooks.json; do
  cmp -s "plugins/nawy-dev-flow/$f" "plugins/nawy-product-flow/$f" \
    || { echo "✗ $f differs between the two plugins: keep them identical"; fail=1; }
done
node plugins/nawy-dev-flow/scripts/guard.mjs --test || fail=1
node --check plugins/nawy-dev-flow/scripts/dev-flow.mjs && sh -n plugins/nawy-dev-flow/scripts/ims-cron-locks.sh || fail=1
exit $fail

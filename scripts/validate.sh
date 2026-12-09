#!/bin/sh
# Validate the marketplace and both plugins, and check the shared config doc is identical in both. Run from anywhere.
cd "$(dirname "$0")/.." || exit 1
fail=0
for p in . plugins/nawy-dev-flow plugins/nawy-product-flow; do
  echo "== $p"; claude plugin validate "$p" || fail=1
done
cmp -s plugins/nawy-dev-flow/references/nawy-config.md plugins/nawy-product-flow/references/nawy-config.md \
  || { echo "✗ references/nawy-config.md differs between the two plugins: keep them identical"; fail=1; }
exit $fail

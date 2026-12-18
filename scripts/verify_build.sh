#!/usr/bin/env bash
# Octoru build-verification gate.
# Builds the site and asserts the operator's documented post-merge checks.
# Exit 0 = safe to deploy · non-zero = do NOT merge.
# Run it locally before opening a PR; CI (.github/workflows/build-verify.yml) runs it too.
set -uo pipefail
cd "$(dirname "$0")/.."

log="$(mktemp)"
python3 builder/build.py 2>&1 | tee "$log"

fail=0
note(){ echo "::error::$1"; echo "  FAIL: $1"; fail=1; }

# --- build output ---
grep -Eq 'built=[0-9]+ skipped=0' "$log" || note "build did not finish with skipped=0"
grep -q 'link check: all internal links valid' "$log" || note "internal link check did not pass"
grep -q 'WARN: .*broken internal link' "$log" && note "broken internal links present"
grep -q 'WARN: .*wrong-county link'    "$log" && note "wrong-county links present"
grep -q 'STOP:'          "$log" && note "builder STOPPED before completing (paused/halted/missing input)"
grep -q 'DO NOT PUBLISH' "$log" && note "un-overridden ratings integrity HALT"

# --- regression guard: the cb2a815-class casualties must stay intact ---
defs=$(grep -o 'iv-therapy\|morpheus8\|hydrafacial\|chemical-peel\|dermal-fillers' builder/build.py | wc -l | tr -d ' ')
[ "$defs" = "25" ] || note "treatment definitions in build.py = $defs (expected 25 — a merge may have dropped med-spa treatments)"
canon=$(grep -c 'rel="canonical"' templates/treatment-page.html.j2 || true)
[ "$canon" = "1" ] || note "canonical tag count in treatment-page.html.j2 = $canon (expected 1)"

metros=$(grep -c 'render_metros(summaries)$\|metro_urls = render_metros(summaries)' builder/build.py || true)
[ "$metros" -ge "1" ] || note "render_metros() is no longer called from main() — metro /guide/ pages would 404 (cb2a815-class regression)"

# --- claim/advertise links: one spelling, parameters in the fragment (queue item 9) ---
# A query string here makes one crawlable noindex URL per clinic (Search Console counted 1,000+).
qs=$(grep -rhoE 'href="/(claim|advertise)(\.html)?\?' generated --include='*.html' | wc -l | tr -d ' ')
[ "$qs" = "0" ] || note "$qs claim/advertise link(s) carry a query string (use /claim#clinic=... instead)"

# --- shared privacy consent destination (Cloudflare serves privacy.html at /privacy) ---
if ! python3 - <<'CHECK_PRIVACY'
from pathlib import Path

root = Path("generated")
assert "<h1>Privacy Policy</h1>" in (root / "privacy.html").read_text()
assert '<loc>https://octoru.com/privacy</loc>' in (root / "sitemap.xml").read_text()
for source in ("claim.html", "advertise.html", "fl/sarasota/sarasota/botox/index.html"):
    assert 'href="/privacy">privacy policy</a>' in (root / source).read_text(), source
CHECK_PRIVACY
then
  note "shared form privacy route or consent link is missing"
fi

# --- state file sanity (compliance) ---
state=$(python3 -c "import json;print(json.load(open('state/build_state.json')).get('state','paused'))")
echo "build_state = $state"
[ "$state" = "halted" ] && note "build_state is 'halted' — compliance stop"

rm -f "$log"
if [ "$fail" = "1" ]; then echo "build verification FAILED"; exit 1; fi
echo "all build-verification checks passed"

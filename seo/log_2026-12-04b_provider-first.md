# 2026-12-04 (b) — Provider-first build (operator session)

Operator asked for a full review and a build that fits it. Plan: `seo/GROWTH_PLAN_v4.md`.
Gates: build_state active; December ledger 120k of 5M before this run.

**Changed:** `builder/build.py` (profile engine, unique-provider counts, lead endpoint
from env), new `templates/provider.html.j2`, `templates/providers-index.html.j2`,
`assets/forms.js`, `assets/badge-listed.svg`; forms in claim/advertise/treatment
templates now use the shared submit path; listing cards and hub rows link to profiles.
No change to `config/`, `CLAUDE.md`, `data/`, compliance logic or lead-routing labels.

**Verified:** `scripts/verify_build.sh` passes (built=578 skipped=0, link check valid).
270 profiles built, 260 indexable, 0 held; all profile JSON-LD parses; every internal
link from a profile resolves; browser test of the inquiry and claim forms with no
endpoint shows the "nothing was sent" message. Sitemap 798 → 1,059 URLs.

**Not verified:** a real submission (no endpoint exists to test against); how Google
treats the profiles; the cause of the 12-04 ranking drop.

**Not deployed.** Branch `feat/provider-profiles-and-working-forms`, PR into `auto/build`.

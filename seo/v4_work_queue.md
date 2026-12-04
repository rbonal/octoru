# v4 work queue (weekly run reads this top-down)

Plan: `seo/GROWTH_PLAN_v4.md`. Take the first item that is not `done` or `blocked`; do at
most two items per run. Mark status and date when you finish. Add new items at the bottom.

| # | Item | Type | Status |
|---|---|---|---|
| 1 | Claim-email drafts, one per provider (own profile URL + badge snippet), Miami-Dade surgery practices first, 40 per run → `state/outreach/YYYY-MM-DD/claim-emails.md` | data/docs | batch 1 done 2026-12-04: 40 drafts (31 Miami-Dade surgery + 9 Broward surgery) in `state/outreach/2026-12-04/claim-emails.md`. Next batch: remaining Broward surgery, then Miami-Dade med spas |
| 2 | Build `/about` (linked from ~990 pages, 404) | code | built 2026-12-04 on local branch `feat/about-page` (verify_build passes); NOT pushed: this run had no write access to rbonal/octoru. Patch handed to Rolando |
| 3 | Trace why Search Console reports 918 noindexed URLs when the build marks ~300; list the URL groups | docs | open |
| 4 | Consolidate cost guides per `data/seo/guide_policy.json`: keep cities with ≥3 published local prices, noindex the rest to the metro guide | code | open |
| 5 | Verified tier: booking button first on Verified profiles; record a quarterly re-check date | code | open |
| 6 | Price index pages (Botox per unit; surgical price transparency) from published, cited prices only | code + data | open |
| 7 | Spanish profiles for Miami-Dade and Broward | code | open |
| 8 | Published-price depth: add verified published prices to existing Miami-Dade/Broward profiles (no new cities, no new treatment pages) | data | recurring |

Frozen until the operator says otherwise: new cities, new treatment × city pages, and any
work on Tampa, Naples, Sarasota or Winter Park.

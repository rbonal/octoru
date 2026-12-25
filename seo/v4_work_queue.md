# v4 work queue (weekly run reads this top-down)

Plan: `seo/GROWTH_PLAN_v4.md`. Take the first item that is not `done` or `blocked`; do at
most two items per run. Mark status and date when you finish. Add new items at the bottom.

| # | Item | Type | Status |
|---|---|---|---|
| 1 | Claim-email drafts, one per provider (own profile URL + badge snippet), Miami-Dade surgery practices first, 40 per run → `state/outreach/YYYY-MM-DD/claim-emails.md` | data/docs | batch 1 done 2026-12-04 (40: 31 Miami-Dade surgery + 9 Broward surgery). Batch 2 done 2026-12-11 (40: last 2 Broward surgery + 38 Miami-Dade med spas by review count) in `state/outreach/2026-12-11/claim-emails.md`. Batch 3 done 2026-12-18 (40: the remaining 38 Miami-Dade med spas, which completes Miami-Dade, + the 2 largest Broward clinics) in `state/outreach/2026-12-18/claim-emails.md`. Batch 4 done 2026-12-25 (40: Broward med spas and dermatology by review count) in `state/outreach/2026-12-25/claim-emails.md`. 160 drafted, none recorded as sent. Next batch: the last 13 indexable Broward profiles, which completes Miami-Dade and Broward |
| 2 | Build `/about` (linked from ~990 pages, 404) | code | PR #75 open (`feat/about-page` → auto/build) since 2026-12-04; waiting on Rolando to merge |
| 3 | Trace why Search Console reports 918 noindexed URLs when the build marks ~300; list the URL groups | docs | done 2026-12-11, see `seo/log_2026-12-11_growth-engine-run2.md`. Cause: query-string variants of the noindex claim and advertise pages. Fix is item 9 |
| 4 | Consolidate cost guides per `data/seo/guide_policy.json`: keep cities with ≥3 published local prices, noindex the rest to the metro guide | code | blocked 2026-12-18: the two rules in this line disagree (the policy file would keep about 19 allow-listed guides plus surgery guides; the ≥3-prices rule keeps about 2) and the builder does not read the policy file yet. Question in `needs_human.json` (`guide-consolidation-rule-conflict-2026-12-18`) |
| 5 | Verified tier: booking button first on Verified profiles; record a quarterly re-check date | code | open |
| 6 | Price index pages (Botox per unit; surgical price transparency) from published, cited prices only | code + data | open |
| 7 | Spanish profiles for Miami-Dade and Broward | code | open |
| 8 | Published-price depth: add verified published prices to existing Miami-Dade/Broward profiles (no new cities, no new treatment pages) | data | recurring |
| 9 | Stop the claim/advertise query-string crawl: the build links to 270 `/claim.html?clinic=…` and 858 `/advertise…?…` URLs, each a separate noindex URL to Google (and each claim one twice, with and without `.html`). Move the parameters to a URL fragment (`/claim#clinic=…`, read by the existing form script) or add `rel="nofollow"`; one canonical spelling of `/claim` | code | PR #79 open (`feat/claim-link-fragments` → auto/build) since 2026-12-18; waiting on Rolando to merge |

Frozen until the operator says otherwise: new cities, new treatment × city pages, and any
work on Tampa, Naples, Sarasota or Winter Park.

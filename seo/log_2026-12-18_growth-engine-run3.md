# 2026-12-18 — Growth engine, run 3

Gates: build_state `active`; December ledger 1.37M of 5M before this run (~1.97M after, estimated).

## Measured
- Search Console (browser, signed in), 28 days to 12-16: 5 clicks, 70.3K impressions, average position 52.8 (12-11: 9 / 62.1K / 52.7). Clicks got worse. Indexed 836 (was 821). Manual actions: none. Sitemap read 12-15, 1,059 URLs, Success. Excluded by noindex 1,029 (was 1,001).
- Profiles: 256 `/providers/` URLs had impressions, so at least 255 of 260 indexable profiles are indexed. Group totals: 3 clicks, 7.47K impressions, average position 42.2.
- Brand test (DataForSEO SERP, Miami, top 10): 0 of 20. All 20 queries returned data this week (queries 3, 11 and 19 needed one retry). Yelp in 15 result sets, MapQuest in 12, thecliniccompass.com 2, cosmedlocal.com 2. Query 11 returns out-of-state practices.
- Referring domains (DataForSEO): 39, 0 real. 1 new since 12-11, spam.
- Claims, badge links, paying clinics, MRR: no record by Rolando in needs_human or the outreach tracking tables. 0 recorded / $0.
- Formspree: signed out in the browser. Not measured.

## Done
- Queue item 1, batch 3: 40 claim-email drafts in `state/outreach/2026-12-18/claim-emails.md`: the 38 remaining indexable Miami-Dade med spas by Google review count (Miami-Dade is now fully drafted), then the 2 Broward clinics with the most reviews (Kalos Facial Plastic Surgery, Advanced Dermatology Pembroke Pines). Same template as batches 1 and 2; facts come from the builder's profile data for today's build. All 40 profile URLs, the badge image and the claim page returned HTTP 200 live; each badge snippet matches the one on its live profile page; none of the 40 pages is noindex. No clinic is in more than one batch. Not sent.
- Queue item 4 (guide consolidation) was looked at and not built. Its two rules disagree: `data/seo/guide_policy.json` would keep about 19 allow-listed guides plus surgery guides; "at least 3 published local prices" keeps about 2 city guides in today's data. The builder does not read the policy file. Either way several hundred indexed pages would go noindex in one deploy, so the question is in `needs_human.json` and the item is marked blocked.

## Not done / not verified
- Form submissions and whether forms deliver end to end.
- Exact indexed-profile count: 255 is a floor.
- 12 batch-3 drafts have no clinic website on file; their treatment line says "shown on your profile". Three of these have a booking subdomain or platform page only (JECT Miami Beach, Pure Beauty Med Spa South Beach, Comprehensive Medical Aesthetics); the clinic's main site was not looked up.
- `/about` still returns 404 live; PR #75 is unmerged.
- No second code item was started: PR #75 has waited two weeks, and items 5 to 7 build on claims that do not exist yet.
- Build check on a fresh clone: see the PR description for the result. Date-only changes to `generated/` and the build's write to `state/` were reverted; this PR carries data and docs only.

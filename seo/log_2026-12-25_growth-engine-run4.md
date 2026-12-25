# 2026-12-25 — Growth engine, run 4 (measurement only)

Run in the 12-18 session at the operator's request ("Run this week's check"). Gates: build_state `active`; December ledger 1.97M of 5M before this run (~2.57M after, estimated).

## Measured
- Search Console (browser, signed in), 28 days to 12-23: 7 clicks, 68.5K impressions, average position 50.5 (12-18: 5 / 70.3K / 52.8). Indexed 872 (was 836). Manual actions: none. Sitemap read 12-20, 1,059 URLs, Success. Excluded by noindex 1,127 (was 1,029).
- Profiles: 255 profile URLs plus `/providers/` had impressions. Group totals: 4 clicks, 7.95K impressions, average position 40.9.
- Brand test (DataForSEO SERP, Miami, top 10): 0 of 20, all measured. Yelp 11, MapQuest 11, medspacompass.com 2, cosmedlocal.com 1, medspa.us 1.
- Referring domains (DataForSEO): 5 (was 39), 0 real. The count fell because DataForSEO dropped 34 spam domains from its index.
- Claims, badge links, paying clinics, MRR: no record. 0 recorded / $0.
- Formspree: signed out. Not measured.

## Done
- Scorecard row and notes for 12-25. Checkpoint for 12-25 (under 50 profiles indexed) passed.
- No queue work this run: the operator asked for the measurement only. Queue item 9 was built on 12-18 as PR #79 and is waiting on merge.

## Not done / not verified
- Form submissions and whether forms deliver end to end.
- Exact indexed-profile count: 255 is a floor.
- Whether Google still counts the 34 spam domains DataForSEO no longer reports.
- Build check on a fresh clone: see the PR description. Build-time changes to `generated/` and `state/` were not committed.

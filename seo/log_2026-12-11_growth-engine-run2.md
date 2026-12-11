# 2026-12-11 — Growth engine, run 2

Gates: build_state `active`; December ledger 770k of 5M before this run (~1.37M after, estimated).

## Measured
- Search Console (browser, signed in), 28 days to 12-09: 9 clicks, 62.1K impressions, average position 52.7 (12-04: 7 / 56.5K / 51.4). Indexed 821 (was 493). Manual actions: none. Sitemap read 12-08, 1,059 URLs, Success.
- Profiles: 245 profile URLs plus `/providers/` had impressions, so at least 245 of 260 indexable profiles are indexed. Group totals: 2 clicks, 2.59K impressions, average position 40.1.
- Brand test (DataForSEO SERP, Miami, top 10): 0 of 14 measured queries show octoru.com. 6 queries (3, 10, 11, 15, 18, 19) errored twice and are not counted. Small directories hold the slots: cosmedlocal.com in 5 of 14, Yelp in 8.
- Referring domains (DataForSEO): 38, 0 real. 3 new since 12-04, all spam.
- Formspree "Octoru inquiries": 4 submissions, all tests from 12-04. 0 real.
- Claims, badge links, paying clinics, MRR: no record in needs_human. 0 / $0.

## Done
- Queue item 1, batch 2: 40 claim-email drafts in `state/outreach/2026-12-11/claim-emails.md`: the last 2 Broward surgery practices, then 38 Miami-Dade med spas and dermatology clinics by Google review count. Same template as batch 1; facts come from the builder's profile data for today's build. All 40 profile URLs, the badge image and the claim page returned HTTP 200 live; the badge snippet matches the one on the live profile page. No clinic is in both batches. Not sent.
- Queue item 3, noindex count: a clean build marks 309 pages noindex (250 treatment × city pages, 46 guides, 10 thin profiles, claim, advertise, 404). Search Console shows 1,001. The difference is query-string variants of two noindex pages: the build links to 270 distinct `/claim.html?clinic=…&name=…` URLs and 858 distinct `/advertise…?…` URLs, and the live site serves each claim URL both as `/claim?…` and `/claim.html?…`. Google counts every variant as its own noindexed URL; the first 10 Search Console examples (crawled 12-06 and 12-07) were 8 claim variants and 2 thin profiles. Content pages are not being noindexed by mistake. The cost is crawl spent on form variants. Fix filed as queue item 9 (code, needs Rolando's merge).
- Queue item 2 status corrected: `/about` is PR #75, open, waiting on Rolando.

## Not done / not verified
- 6 of 20 brand queries have no reading this week.
- Exact indexed-profile count: 245 is a floor.
- Only the first 10 Search Console noindex examples were read (the rows-per-page control did not respond); group sizes come from the build, not from Search Console.
- 12 batch-2 drafts have no clinic website on file; their treatment line says "shown on your profile" instead of "confirmed on your website".
- Build check on a fresh clone: `git clean -fdx generated && python builder/build.py && bash scripts/verify_build.sh` passed (built=578, skipped=0). Date-only changes to `generated/` and the build's write to `state/` were reverted; this PR carries data and docs only.

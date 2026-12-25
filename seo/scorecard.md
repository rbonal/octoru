# Octoru scorecard (one row per weekly run, newest last)

Targets — 2027-01-31: ≥200 profiles indexed, ≥10 profiles on page 1 for the clinic's own
name, forms delivering. 2027-02-28: ≥25 claimed profiles, ≥10 badge links, ≥1 paying clinic.
2027-03-31: ≥$1,000 MRR from listings or ≥1 Bonalta client sourced from Octoru; if missed,
pause the build and tell the operator.

Sources: Search Console (28-day window) where the browser is available, otherwise
DataForSEO and say so. "n/a" means not measured, never a guess.

| Date | Clicks 28d | Impr. 28d | Avg pos | Indexed pages | Profiles indexed | Profiles top-10 for own name (of 20 sampled) | Real ref. domains | Claims | Badge links | Form submissions | Paying clinics | MRR |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-04 (baseline, profiles went live today) | 7 | 56.5K | 51.4 | 493 | 0 | n/a | 0 of 35 | 0 | 0 | 0 real (4 tests) | 0 | $0 |
| 2026-12-11 | 9 | 62.1K | 52.7 | 821 | ≥245 (see note) | 0 of 14 measured (6 queries errored) | 0 of 38 | 0 | 0 | 0 real (4 tests, all 12-04) | 0 | $0 |
| 2026-12-18 | 5 | 70.3K | 52.8 | 836 | ≥255 (see note) | 0 of 20 (all 20 measured) | 0 of 39 | 0 recorded | 0 | n/a (Formspree signed out) | 0 recorded | $0 |
| 2026-12-25 | 7 | 68.5K | 50.5 | 872 | ≥255 (see note) | 0 of 20 (all 20 measured) | 0 of 5 (see note) | 0 recorded | 0 | n/a (Formspree signed out) | 0 recorded | $0 |

## Notes

### Brand-test sample (fixed 2026-12-04; use these 20 every run, in this order)

Query = clinic name + city, DataForSEO serp_organic_live_advanced, Miami location, en, top 10. Pass = any octoru.com URL in the top 10.

| # | Profile | Query |
|---|---|---|
| 1 | /providers/cg-cosmetic-surgery/ | CG Cosmetic Surgery Coral Gables |
| 2 | /providers/spectrum-aesthetics-flagami-miami/ | Spectrum Aesthetics Miami |
| 3 | /providers/305-plastic-surgery-coral-gables/ | 305 Plastic Surgery Coral Gables Coral Gables |
| 4 | /providers/solea-medical-spa/ | SOLEA Medical Spa Sunny Isles Beach |
| 5 | /providers/icon-cosmetic-center-flagami-miami/ | Icon Cosmetic Center Miami |
| 6 | /providers/4ever-young-miami-midtown/ | 4Ever Young Med Spa & Wellness Center Miami |
| 7 | /providers/the-secret-plastic-surgery/ | The Secret Plastic Surgery Doral |
| 8 | /providers/the-beauty-clinic-aventura/ | The Beauty Clinic Aventura |
| 9 | /providers/careaga-plastic-surgery-coral-gables/ | Careaga Plastic Surgery Coral Gables |
| 10 | /providers/aromas-medspa-doral/ | Aromas Medspa at Doral Doral |
| 11 | /providers/kalos-facial-plastic-surgery/ | Kalos Facial Plastic Surgery Hollywood |
| 12 | /providers/advanced-dermatology-pembroke-pines/ | Advanced Dermatology and Cosmetic Surgery Pembroke Pines |
| 13 | /providers/aesthetemed-hallandale-beach/ | Aesthetemed Beauty & Wellness Clinic Hallandale Beach |
| 14 | /providers/hollywood-dermatology-pembroke-pines/ | Hollywood Dermatology & Cosmetic Specialists Pembroke Pines |
| 15 | /providers/hollywood-dermatology-west-miramar/ | Hollywood Dermatology & Cosmetic Surgery Specialists Miramar |
| 16 | /providers/vip-aesthetic-center/ | VIP Aesthetic Center Hallandale Beach |
| 17 | /providers/aesthetic-element-weston/ | Aesthetic Element Weston |
| 18 | /providers/plantation-med-spa/ | Plantation Med Spa Plantation |
| 19 | /providers/dr-thrower-s-dermatology-medspa/ | Dr. Thrower's Dermatology & Medspa Pembroke Pines |
| 20 | /providers/the-beauty-clinic-fort-lauderdale/ | The Beauty Clinic Fort Lauderdale |

Chosen as the 10 Miami-Dade and 10 Broward profiles with the most Google reviews (all over 100, all indexable).

### Day-0 brand reading (2026-12-04)

Not measured. The DataForSEO SERP call lost its connection twice in a row on the first query, so no result was recorded for any of the 20. Profiles went live today and are not expected to be indexed yet. First real reading: next weekly run.

### Referring domains (2026-12-04, DataForSEO backlinks_referring_domains)

35 referring domains, 0 real: all are spam or link-network domains (spam score 25–75), none is a clinic site, local media or association, none links to a /providers/ URL or the badge. Unchanged from the baseline row.

### 2026-12-11 reading

Sources: Search Console in the browser (performance 11-12 to 12-09, Pages report, Manual actions, Sitemaps), Formspree dashboard, DataForSEO for the brand test and referring domains.

- Search Console: Manual actions "No issues detected". Sitemap read 2026-12-08, Success, 1,059 URLs. Not indexed 1.48K: noindex 1,001, crawled-not-indexed 361, discovered-not-indexed 70, 404 32, canonical/duplicate 12.
- Profiles indexed: the Pages report has no per-path count. 246 `/providers/` URLs (245 profiles plus the index) had search impressions in the 28-day window, and a URL must be indexed to get impressions, so at least 245 of the 260 indexable profiles are indexed. Profiles as a group: 2 clicks, 2.59K impressions, average position 40.1.
- Average position got slightly worse (51.4 to 52.7); clicks 7 to 9; indexed pages 493 to 821.
- Brand test: 0 passes. 14 of 20 queries returned data and octoru.com was in none of their top 10. Queries 3, 10, 11, 15, 18 and 19 errored twice (DataForSEO 40101 or lost connection) and are not counted. cosmedlocal.com was in 5 of the 14 result sets, Yelp in 8; auravenu, medspa.us and tabflows once each.
- Referring domains: 38 (was 35). The 3 new ones (leonlinks.org, techupdatesblog.com, wioutlet.com) are spam like the rest (spam score 40 to 60). 0 real, none from a clinic site.
- Claims, badge links, paying clinics: no record in `needs_human.json`; Formspree shows only the 4 test submissions from 12-04.
- Checkpoint "under 50 profiles indexed three weeks after 12-04": not at risk.

### 2026-12-18 reading

Sources: Search Console in the browser (performance 11-19 to 12-16, Pages report, Manual actions, Sitemaps), DataForSEO for the brand test and referring domains. Formspree was signed out in the browser, so form submissions were not measured.

- Search Console: 5 clicks (was 9: worse), 70.3K impressions (was 62.1K), average position 52.8 (was 52.7). Manual actions "No issues detected". Sitemap read 2026-12-15, Success, 1,059 URLs. Indexed 836 (was 821). Not indexed 1.5K: noindex 1,029 (was 1,001), crawled-not-indexed 358, discovered-not-indexed 66, 404 32, canonical/duplicate 12.
- Profiles indexed: 256 `/providers/` URLs had search impressions in the window (246 last week), so at least 255 of the 260 indexable profiles are indexed. Profiles as a group: 3 clicks, 7.47K impressions, average position 42.2 (last week 2 / 2.59K / 40.1). The three profile clicks went to dermaspalogy, revital-med-spa-naples and takeshape-plastic-surgery.
- Brand test: 0 of 20, and this is the first week all 20 queries returned data. No octoru.com URL in any top 10. Yelp was in 15 of the 20 result sets, MapQuest in 12, thecliniccompass.com and cosmedlocal.com in 2 each. Query 11 ("Kalos Facial Plastic Surgery Hollywood") returned Beverly Hills and Atlanta practices, not the Hollywood, FL clinic, so that query cannot pass as written; it stays in the sample unchanged so the weeks compare.
- Referring domains: 39 (was 38). The new one (highschoolbasketballslotonline.com, first seen 12-16, spam score 70) is spam like the rest. 0 real, none from a clinic site, none to a /providers/ URL or the badge.
- Claims, badge links, paying clinics, MRR: no record by Rolando in `needs_human.json`, and no Sent/Claimed mark in either outreach tracking table. Written as 0 recorded, not as a measurement.
- Checkpoint "under 50 profiles indexed three weeks after 12-04" (falls on 12-25): not at risk. Indexing is not the blocker; position is. Profiles are indexed and sit around position 42, and none is on page one for its own clinic's name.
- 2027-01-31 target check: profiles indexed met early (≥255 vs 200); page-one brand target at 0 of 10 with six weeks left: at risk; forms delivering: not verified this week.

### 2026-12-25 reading

Measurement only, run at the operator's request in the session; no queue work. Sources: Search Console in the browser (performance 11-26 to 12-23, Pages report, Manual actions, Sitemaps), DataForSEO for the brand test and referring domains. Formspree was signed out again, so form submissions were not measured.

- Search Console: 7 clicks (was 5), 68.5K impressions (was 70.3K: slightly worse), average position 50.5 (was 52.8: better). Manual actions "No issues detected". Sitemap read 2026-12-20, Success, 1,059 URLs. Indexed 872 (was 836). Not indexed 1.48K: noindex 1,127 (was 1,029: still growing, the fix in PR #79 is not merged), crawled-not-indexed 258 (was 358), discovered-not-indexed 46 (was 66), 404 32, canonical/duplicate 12.
- Profiles indexed: 256 `/providers/` URLs had impressions (255 profiles plus the index), unchanged, so at least 255 of 260. Profiles as a group: 4 clicks, 7.95K impressions, average position 40.9 (last week 3 / 7.47K / 42.2). One profile now averages a page-one position across its queries: enrique-hanabergh-md, 9.3 on 6 impressions, 1 click. It is not in the 20-clinic sample.
- Brand test: 0 of 20, all 20 measured, no errors. Yelp in 11 result sets, MapQuest in 11, cosmedlocal.com 1, medspa.us 1. medspacompass.com appeared in 2 (queries 6 and 20) with a profile page for the sampled clinic. Query 11 again returned out-of-state practices.
- Referring domains: DataForSEO now reports 5 (was 39). 34 spam domains dropped out of its index and 1 new spam domain appeared (seosmalltool.info, first seen 12-21, spam score 45). 0 real, none from a clinic site, none to a /providers/ URL or the badge. The drop is DataForSEO no longer counting those links; whether Google still counts them is not known, and the disavow draft is still not recorded as uploaded.
- Claims, badge links, paying clinics, MRR: no record by Rolando in `needs_human.json` or the outreach tracking tables. 0 recorded.
- Checkpoint "under 50 profiles indexed three weeks after 12-04" (today): passed, at least 255 indexed. Queue work may continue.
- 2027-01-31 target check: profiles indexed met; page-one brand target 0 of 10 with five weeks left: at risk; forms delivering: not verified.
- Open with the operator, unchanged since 12-18: PR #75 (/about), PR #79 (claim-link fragments), 120 claim emails not recorded as sent, the guide-consolidation rule question.
- Scheduled run, same day: the weekly task fired about ten minutes after this reading was taken, so it added no second row and did not repeat the measurement. It did queue item 1 (claim-email batch 4); see `seo/log_2026-12-25b_claim-emails-batch4.md`.

# octoru.com: link hygiene and link-gap prospects, December 2026

**Date:** 2026-12-04
**Baseline:** 2026-11-27 (34 referring main domains, backlinks spam score 62, about zero real links)
**Data source:** DataForSEO Backlinks API (live index). All ranks are DataForSEO domain rank on a 0–1000 scale. All spam scores are DataForSEO 0–100.

## Method

1. I ran `backlinks_summary` for octoru.com (include_subdomains = true) and `backlinks_referring_domains` (limit 100; 35 returned, which is the full list).
2. I pulled octoru.com's backlinks to see what the linking pages are. 37 of 40 backlinks sit on identical `/all/NNNN/N.html` pages titled "Boost your Google rankings with Premium PBN & Link Building". Each page has about 3,000 outbound links and the anchor "High Quality Dofollow Backlinks … octoru.com … Buy Backlinks Online Cheap". The other 3 are nofollow links on SEO-service spam pages (`seolinkagency.shop`, `seonix.agency`, `rank-seo-now.shop`).
3. I ran `backlinks_summary` on the 6 competitors.
4. I ran `backlinks_domain_intersection` with octoru.com in `exclude_targets`. Combinations: whatclinic+aestheticmatch, whatclinic+credihealth, credihealth+aestheticmatch, medspaflorida+whatclinic, medspaflorida+glownearby, medspaflorida+glownearby+medspacurator, and whatclinic+credihealth+aestheticmatch with spam < 20.
5. The intersections were almost all spam, so I also pulled each competitor's own referring domains. For aestheticmatch I used spam < 30, sorted by rank. For whatclinic and credihealth I used regex filters for South Florida and health/beauty terms. medspaflorida, glownearby and medspacurator were pulled in full.
6. For candidate prospects I checked the actual linking pages (`backlinks_backlinks`), then confirmed the numbers with `backlinks_bulk_ranks` and `backlinks_bulk_spam_score`.

## octoru.com summary

| Metric | 2026-11-27 | 2026-12-04 | Δ |
|---|---|---|---|
| Referring main domains | 34 | **35** | +1 (teaserspublichouse.com, PBN-ad page, first seen 2026-11-29) |
| Referring domains | n/a | 38 | n/a |
| Backlinks | n/a | 40 | n/a |
| Backlinks spam score | 62 | **62** | 0 |
| Domain rank | n/a | none returned (too low to score) | n/a |
| Nofollow referring domains | n/a | 3 | n/a |

### REAL-link KPI: **0 / 35**

None of the 35 referring main domains is editorial. 32 of them host the same scraped PBN-advertisement page template, and 3 are SEO-link-seller pages. Some look harmless (uncledspizza.com, kernelpanicpodcast.com, thedocmag.com, homesforsaleoldgreenwichct.com), but they are expired or repurposed domains carrying the same `/all/2123/19.html` spam page. I checked them one by one.

**Disavow:** all 35 domains are in `octoru-disavow-2026-12-04.txt`. There are no borderline cases this month. Octoru did not build these links, and Google generally ignores this kind of auto-generated spam. Upload the file as a precaution, or wait until a manual action or a ranking problem appears.

## Competitor summary

| Competitor | Referring main domains | Backlinks | Spam score | Rank | Profile notes |
|---|---|---|---|---|---|
| medspacurator.com | 9 | 9 | 49 | n/a | New (first seen 2026-11-26). All 9 RDs are spam. |
| medspaflorida.com | 73 | 113 | 51 | 60 | About 90% spam. Shares about 30 of the same spam/PBN-ad domains as octoru. The only non-spam links are a web-designer portfolio credit and press-release sites. |
| glownearby.com | 50 | 58 | 65 | n/a | Practically the same spam set as octoru and medspaflorida. **No real links.** |
| aestheticmatch.com | 225 | 2,630 | 17 | 279 | Mixed. Has real contextual links from US clinic and beauty-brand blogs, a PR Newswire release, and legalclarity.org. Also has UGC/comment spam and a large ghost.io footprint. |
| credihealth.com | 3,114 | 23,943 | 18 | 426 | India-focused medical tourism. Very few US or Florida links (5 Florida-named RDs, all low value). |
| whatclinic.com | 6,158 | 359,212 | 10 | 435 | Most of its links are **clinics embedding a WhatClinic badge or image link** on their own sites (UK, Ireland and Turkey mostly). This is the verified-badge model. |

**Main point:** the three small competitors that outrank or match Octoru (medspacurator, medspaflorida, glownearby) have **zero real links**. Their profiles are the same automated spam that hits every new directory. Octoru is not losing on links to these competitors. Content and relevance decide those rankings. Real links would be an advantage none of them has.

## Prospects

**Honest caveat:** the link gap found **no South Florida local media, chambers, associations or Miami/Broward/Palm Beach blogs** linking to any of these competitors. The competitors do not have those links either. Every usable prospect below is a US health/beauty site or a clinic that already cites a directory-style guide. Only one is in Florida (ufl.edu). I found 16 REAL prospects, not 25. I rejected everything else (casino, PBN-ad pages, "seo-anomaly"/"bhs-links"/"seo-cartel" networks, URL shorteners, scraper directories such as blushlocal.net and clinicslist.com, Granicus/comment UGC spam, and press-release wires).

Several aestheticmatch links follow a recognisable pattern: Shopify beauty-brand blogs and dental blogs linking to AestheticMatch "how to choose / cost guide" articles. That may be paid link insertion. Pitch these sites with genuinely useful content and **do not pay for placement**.

| # | Domain | Type | Links to | Rank | Spam | Suggested angle |
|---|---|---|---|---|---|---|
| 1 | legalclarity.org | Consumer-info publisher (cites cost guides) | aestheticmatch | 368 | 8 | **Data-asset pitch.** South Florida procedure-price index (Botox/filler/lipo price ranges from Octoru listings). It already cites an AM "Facelift cost in Atlanta" guide. |
| 2 | self.com | National health/beauty publisher | aestheticmatch (nofollow) | 467 | 31 | **Data-asset pitch.** Med-spa pricing/licensing data for journalists (expect nofollow; this is for brand and E-E-A-T). |
| 3 | ufl.edu | University (Florida) | aestheticmatch (nofollow) | 571 | 32 | **Resource page.** Find the specific UF page (student health/dermatology/PR resources) before pitching. The linking page was not returned in detail. |
| 4 | blackcoralwax.com | Beauty brand blog (waxing/skin) | aestheticmatch | 288 | 14 | **Resource / content citation.** Links to AM's *Miami chemical-peel guide*, so offer Octoru's equivalent South Florida treatment guide. |
| 5 | aestheticsadvisor.com | Aesthetics publisher/directory | whatclinic | 339 | 15 | **Data-asset pitch** / listing exchange. Check for a paid-listing requirement first. |
| 6 | botoxbarb.com | Aesthetics brand blog | aestheticmatch | 250 | 11 | **Resource / content citation.** Chin filler vs implant, jawline content; offer a neutral comparison guide. |
| 7 | prpforhairloss.com | Hair-restoration publisher | aestheticmatch | 186 | 10 | **Resource / content citation.** "How to choose a provider" content; offer Octoru's verified-provider checklist. |
| 8 | cosmeticsurgerytips.com | Cosmetic-surgery consumer publisher (US) | whatclinic | 153 | 21 | **Data-asset pitch.** South Florida BBL/lipo provider-licensing stats. |
| 9 | drjenebyplasticsurgery.com | Plastic-surgery clinic (Spanish-language content) | aestheticmatch | 229 | 33 | **Resource / content citation.** Cites a Lipo 360 results-timeline guide; a Spanish-language Octoru guide fits. |
| 10 | metrobeautycenters.com | US beauty clinic | whatclinic (image badge) | 190 | 28 | **Verified-badge** model reference. Only pitch if they are listed on Octoru. |
| 11 | ngc.clinic | US clinic | whatclinic | 328 | 13 | **Verified-badge** model reference (same condition). |
| 12 | neutralyze.com | Skincare (acne) brand | aestheticmatch | 205 | 15 | **Resource / content citation.** Acne-scar treatment explainer. |
| 13 | beyonddentalcare.com | Dental clinic blog | aestheticmatch | 224 | 16 | **Resource / content citation.** "Red flags in cosmetic consultations" checklist. |
| 14 | serenasandiegodentist.com | Dental clinic blog | aestheticmatch | 244 | 16 | **Resource / content citation.** Provider-vetting guide. Low local relevance. |
| 15 | drbain.com | Clinic | aestheticmatch | 217 | 19 | **Resource / content citation.** Low priority. |
| 16 | nyclaser.com | NYC laser clinic | aestheticmatch | 136 | 22 | Low priority; out of market. |

**Considered but not counted:** prnewswire.com (rank 638). It is a paid distribution channel, not an editorial link, but a newsworthy data release could earn real local pickup. freebeacon.com is a news mention of Tampa surgeons and is not reachable. techtimes.com is nofollow and probably sponsored. swfloridaproperties.net is local to Florida but off-topic real estate and nofollow. dentaltown.com is a dental professional forum and off-topic.

## Recommended next steps

1. **Verified badge (highest leverage).** WhatClinic's link profile is built mostly from clinics showing a badge that links to their listing. Give South Florida clinics already listed on Octoru a "Verified on Octoru" badge that links to their profile page. These are REAL by definition: local, topical clinic sites.
2. **Data asset.** Publish a South Florida med-spa price and licensing index from Octoru's own listings. That is the hook for prospects 1, 2, 5 and 8, and for local media.
3. **Source South Florida local media, chambers and associations directly** (local business journals, city chambers, Florida aesthetic/dermatology associations, UM/FIU/FAU/UF resource pages). None appear in the competitor gap, so prospecting has to start from search, not from backlink data.
4. Re-run next month and track the KPI (REAL referring domains, currently 0).

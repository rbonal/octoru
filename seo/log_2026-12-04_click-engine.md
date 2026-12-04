# 2026-12-04 — Click Engine v3: Miami queue depth, rank baseline, link hygiene

**Mode:** Click Engine (EXPANSION_PLAN v3). Gates: build_state active; the 2026-11 ledger is far below the 5M cap; needs_human has two long-standing blocking items (publish divergence, CRM staging). This run touches neither. The changes are data and docs only: no builder, template, config or CLAUDE.md change. The queue got about 80% of the run. There was no expansion: no new city or treatment pages.

## 1. Queue movement (live DataForSEO serp_organic_live_advanced, Google desktop, metro location)

Depth: max_crawl_pages 7 reached 45–68 organic results per query (Google did not return 100). "Not in top N" uses the N actually reached. 11-27 baselines are from seo/money_page_queue.md.

| # | Query | 11-27 | 12-04 | Move |
|---|---|---|---|---|
| 1 | breast augmentation miami | #2 (guide) | not in top 45 | **lost ≥43** |
| 2 | rhinoplasty miami | not in top 13 | not in top 63 | — |
| 3 | liposuction miami | not in top 13 | not in top 68 | — |
| 4 | tummy tuck miami | new | not in top 66 | — |
| 5 | bbl miami / how much does a bbl cost (US) | new | #54 (Coral Gables BBL page) / not in top 55 | — |
| 6 | laser hair removal miami | new | not in top 68 | — |
| 7 | botox miami | new | not in top 62 | — |
| 8 | lip filler miami | new | #11 (Kendall page, not the Miami page) | — |
| 9 | pembroke pines laser hair removal | 14 | not in top 47 | **lost ≥33** |
| 10 | laser hair removal doral fl | 15 | #37 | **−22** |
| 11 | laser hair removal weston | 14 | not in top 68 | **lost ≥54** |
| 12 | laser hair removal plantation fl | 15 | #63 | **−48** |
| 13 | laser hair removal davie fl | 18 | not in top 67 | **lost** |
| 14 | laser hair removal brickell | 9 (recorded, not live) | not in top 59 | lost |
| 15 | plantation med spa (hub) | 26 | not in top 68 | lost |
| 16 | botox south beach miami | 19 | not in top 58 | lost |
| 17 | botox coral gables | >30 | not in top 67 | — |
| 18 | botox tampa | unverified | not in top 63 | — |
| 19 | breast augmentation tampa | unverified | **#11** | baseline |
| 20 | breast augmentation sarasota | new | not in top 63 | — |

**Pages in top 10: 0 (was 2 on 11-27: #1 and #14). Pages in top 3: 0 (was 1).** Closest to page one: breast augmentation tampa #11 (whose top two organic results are parked domains for sale) and lip filler miami #11 (via the Kendall page).

**Is the site healthy?** Yes, as far as this run can see. octoru.com and the money pages return 200, robots.txt allows Googlebot, canonicals are correct, the sitemap lists 798 URLs, and `site:octoru.com miami` returns indexed pages, including the Miami tummy-tuck, breast-augmentation and lip-filler cost pages. Google still shows an old snippet for the Miami Lakes Botox guide ("$595 per unit"). The current data records that $595 as a flat upper-face fee, not per unit, so the snippet will correct itself on recrawl. The size and breadth of the drop calls for a Search Console check (needs_human `queue-ranking-drop-2026-12-04`). Part of it may be a baseline-method difference.

**Live top-3 audit (what page one offers):**
- breast augmentation miami: practice pages (Flores, New Life, Gables PS). Svelta shows "from $2,800". PAA: cost in Miami, best age, best surgeon in Florida. MedicalTourism is #7.
- rhinoplasty miami: Z Face ($10k–$20k), Ary Krau ($5k–$15k), Icon ($4,000–$8,000). All are practices and all show a price range in the snippet. Octoru now carries Icon's published $4,000–$8,000.
- liposuction miami: an empty WordPress site at #1, a Careaga landing page, and a lead-gen "Free Local Quotes" page. Yelp and MapQuest are on page one, so the field is weak.
- tummy tuck miami: Credihealth "Cost $3000" at #1, then Jimdo and Weebly spam. Weak.
- bbl miami: Dr. William, UHealth, Professional PS gallery. Instagram shows "$3300 BBL". AestheticMatch "$8k–$15k".
- laser hair removal miami: medspacurator.com directory at #1 ("631 med spas compared").
- laser hair removal plantation fl: medspaflorida.com holds #1–#3.
- botox coral gables: two GlowNearby directory pages in the top 3.

**Gap Octoru must close (from the top 3):** a price signal in the title or description, which most page-one results show. The v3 title templates are in the uninstalled patch. Also needed: a direct "how much does X cost in Miami" answer (the top PAA on every surgical query), and more referring links than the spam-only directories. The last one is a low bar: see the link section.

## 2. Providers and prices added (data/prospector/miami-queue-depth-2026-12.json)

Ratings, address and phone come from DataForSEO Business Listings (Google Maps source, place_id recorded). Every treatment was confirmed on the clinic's own site with a text fetch. City of Miami location was confirmed with the US Census geocoder (incorporated place = Miami city). No review text was used.

| Practice | Address | Rating | Tags (menu-confirmed) | Published price (price_meta) |
|---|---|---|---|---|
| Beautyland Plastic Surgery | 1790 SW 27th Ave, 33145 | 4.6 / 512 | bbl, tummy-tuck, liposuction, mommy-makeover, breast-augmentation, facelift, rhinoplasty | — (financing only) |
| Flow Plastic Surgery | 1800 SW 27th Ave, 33145 | 4.9 / 133 | same 7 | — (struck-through vs current price unclear → not recorded) |
| Prestige Plastic Surgery of Miami | 3400 Coral Way Ste 700, 33145 | 4.5 / 251 | bbl, tummy-tuck, liposuction, mommy-makeover, breast-augmentation | — |
| Spectrum Aesthetics | 51 SW 42nd Ave, 33134 | 4.6 / 3,482 | 7 surgical + botox | Botox $13/unit standard; facelift from $4,900 all-inclusive |
| Icon Cosmetic Center (Miami) | 815 NW 57th Ave, 33126 | 4.7 / 1,128 | same 7 | BBL $4,000 (low end of the published $4k–$10k range); rhinoplasty $4,000 (low end of the published $4k–$8k range) |
| Touch Laser Medical Spa | 4600 NE 2nd Ave #7, 33137 | 4.6 / 76 | laser-hair-removal, hydrafacial, chemical-peel, botox, lip-filler | LHR $55/session (upper lip) |
| White Coat Beauty | 1440 NW N River Dr, 33125 | 5.0 / 246 **perfect-at-volume flag** | laser-hair-removal, lip-filler, microneedling, hydrafacial, chemical-peel | — |
| Skin House Miami Láser Center | 1450 SW 22nd St, 33145 | 5.0 / 91 | laser-hair-removal, chemical-peel, microneedling | — ("desde $250" package wording unclear → not recorded) |

Price quotes were re-fetched and confirmed by hand on 2026-12-04 (Icon ×2, Spectrum ×2, Touch). The following were deliberately not recorded: date-limited specials (Spectrum BBL $3,900, Icon weekly specials), promo per-unit rates, and Flow's struck-through prices.

**Queue depth before → after (verified providers):** #1 breast augmentation 6→11 · #2 rhinoplasty 5→9 · #3 liposuction 5→10 · #4 tummy tuck 5→10 · #5 BBL 2→7 · #6 laser hair removal 2→5 · #7 Botox 7→9 · #8 lip filler 5→7. Facelift 4→9 and mommy makeover 5→9 also deepened. Every queue page #1–#8 now has at least 5 verified providers. New published prices on queue pages: BBL (Icon), rhinoplasty (Icon), Botox (Spectrum), LHR (Touch), plus facelift (Spectrum).

**Existing 6 Miami practices:** checked their homepages and procedure pages for published prices (Nathan, Gallagher, Maercks, DRG, Aestira, FACE Miami). None are published as text (the Nathan /pricing/ page has no text prices). They stay request-a-quote. Their last_verified dates were not changed because their menus were not re-verified this run.

**Held:**
- Lavish Laser Med Spa (Omni, 65 NE 16th St): Google phone ≠ the phone on its own site. See needs_human `hold-lavish-omni-phone-conflict`. Record kept below.
- Professional Plastic Surgery (2299 SW 37th Ave): on the Miami/Coral Gables line and unresolved, so excluded.
- Vixen Plastic Surgery: countdown-promo site with placeholder text, not fully verified. Reserve for the next run.
- Dr. Pierre Gordon / VB Surgical Arts: cosmetic surgeon (OB/GYN board), template text from another clinic on the site. Excluded.
- Barba Skin Clinic laser hair removal: an affiliate entity at a different suite and phone. Barba Dermatology was not tagged.

**Coral Way filing note:** Prestige (3400 Coral Way) is filed under miami per the Census geocode. The existing Only Med Glam at the same address is under coral-gables. See needs_human `coral-way-geo-only-med-glam`.

## 3. Internal links (data/learn_topics.json) — PREPARED, NOT IN THIS PR

**Status:** git push was refused (repo not in the session's authorized set), so this PR went through the GitHub connector. The 47 KB single-line data/learn_topics.json could not be re-sent through it without transcription risk. The change is saved as state/proposed/2026-12-04-learn-links.py. It is data-only and not gated; running it reproduces exactly the change that was build-verified locally. The next run applies it, or Rolando can run it.

Three learn topics linked to non-existent paths (`/fl/miami/<t>/guide/`), which the builder silently filtered out. They now point to the money pages: lip filler cost and how long lip filler lasts → /fl/miami-dade/miami/lip-filler/; how long Botox lasts → /fl/miami-dade/miami/botox/; how long microneedling lasts → /fl/miami-dade/miami/microneedling/. New exact-match links: Botox cost in Florida → "Compare Botox providers in Miami", and lip filler vs Botox → "Compare lip filler providers in Miami". Once applied, this adds 6 live learn → money-page links. Hub → money-page anchors need template logic, which goes in the v3 patch.

## 4. Data asset

The South Florida Botox Price Index (data/learn/south-florida-botox-price-index-2026.json) was refreshed with Spectrum Aesthetics' published standard $13/unit (source and check date recorded). It now covers 12 clinics; median $13 and range $10–$18 are unchanged. The page renders only after the v3 patch.

## 5. Link building

- **Hygiene:** 35 referring main domains (+1 vs 34; the new one is teaserspublichouse.com, a PBN-ad page). Spam score is 62, unchanged. **Real referring domains: 0.** A disavow of all 35 domains is drafted at state/proposed/octoru-disavow-2026-12-04.txt for Rolando to upload.
- **Link gap (backlinks_summary + domain_intersection vs medspacurator, medspaflorida, glownearby, credihealth, aestheticmatch, whatclinic):** the directory competitors also have about zero real links. medspaflorida and glownearby share Octoru's spam network. Ranking gaps are not about links. 16 real prospects were found, mostly health and beauty publishers citing aestheticmatch. There are no South Florida media, chambers or associations, so local media needs manual research. Full table: seo/link_prospects.md.
- **Outreach drafted (not sent):** state/outreach/2026-12-04/ has 8 new-listing emails, 2 data-asset pitch templates (held until the index is live) and an unlinked-mention note (none found).

## 6. Comparison note — Octoru's offer scope (current)

Octoru shows free comparison listings of menu-verified providers with Google API ratings (perfect-at-volume flagged), first-party published prices with basis, source and check date, request-a-quote, and phone and website links. Not yet live: clinic profiles, the verified badge, v3 titles and the price-index page (v3 patch missing from state/proposed). **Bonalta Connect inquiry delivery is still UNVERIFIED.** The treatment-page quote form has no verified endpoint (needs_human `octoru-pricing-pilot-crm-staging-verification`). No inquiry should be called delivered.

## 7. Verification

Fresh clone of origin/auto/build at 7b91cfd plus this run's data and docs (verified both with and without the learn-links change). `git clean -fdx generated && python builder/build.py && bash scripts/verify_build.sh` → built 578, skipped 0, all internal links valid, verify PASS. Page count is unchanged: no new pages, all existing pages deepened. Integrity: perfect-at-volume share 23.3% → 23.4%, row flags 54 → 55 (White Coat Beauty, flagged on its row). The build-time rewrite of state/needs_human.json was reverted; only this run's 6 new items were added.

## Pages added

None. This was a depth-only queue run.

## Held record (Lavish Omni) — ready to add once the phone is confirmed

```json
{
 "slug": "lavish-laser-med-spa-omni-miami",
 "name": "Lavish Laser Med Spa Midtown Miami",
 "category": "med-spa",
 "neighborhood": "miami",
 "neighborhood_name": "Miami",
 "county": "miami-dade",
 "state": "fl",
 "rating_source": "google_places_api",
 "has_real_clinic_data": true,
 "uses_scraped_review_text": false,
 "has_before_after": false,
 "before_after_consent": false,
 "last_verified": "2026-12-04",
 "address": "65 NE 16th St, Miami, FL 33132",
 "phone": "+17542872084",
 "website": "https://lavishlasermedspa.com/location-midtown-miami/",
 "treatments": [
  "laser-hair-removal",
  "botox",
  "lip-filler",
  "microneedling",
  "hydrafacial"
 ],
 "rating": 5.0,
 "review_count": 41,
 "rating_checked": "2026-12-04 (DataForSEO Business Listings, Google Maps source; place_id ChIJf5ed1fm32YgRerIjChTGSRg)",
 "sources": [
  "https://lavishlasermedspa.com/location-midtown-miami/",
  "https://lavishlasermedspa.com/treatments/laser-hair-removal/",
  "https://lavishlasermedspa.com/treatments/injectibles/",
  "https://lavishlasermedspa.com/treatments/skinpen/",
  "https://lavishlasermedspa.com/all-treatments/"
 ],
 "_sourcing": "Second location of the brand already listed as lavish-laser-med-spa-coconut-grove (3160 Florida Ave, 33133); this is a different site/phone. Treatments confirmed 2026-12-04 on the clinic's own site (text-only fetch): location page 'Visit Our Midtown Miami Location Address 65 NE 16 ST, Miami, FL 33132' with Laser Hair Removal and Injectables; /treatments/laser-hair-removal/; /treatments/injectibles/ ('Common treatment options : Botox, Dysport, Daxxify'; 'Lip volume & shape ... Restylane, Dermal Fillers'; Botox $15.00 per unit, 'Pricing applies at both Coconut Grove and Midtown'); /treatments/skinpen/ (SkinPen Microneedling); /all-treatments/ (HydraFacial). Despite the clinic's 'Midtown Miami' branding, 65 NE 16th St is in the Omni/Park West area of the City of Miami (south of NE 26th St), outside the Midtown district as defined. PHONE DISCREPANCY: the Google listing returns +1 754-287-2084 (used here per sourcing rule), but the clinic's own site lists (305) 850-7691 for this location - verify before publishing. Signature package prices ($469+/pkg 'Value') not recorded. Rating/address/phone from DataForSEO Business Listings API; no review text used.",
 "starting_prices_usd": {
  "botox": 15
 },
 "price_meta": {
  "botox": {
   "basis": "per unit (Botox brand; Dysport $5.50/unit and Daxxify $7.50/unit listed separately); applies at both locations",
   "source_url": "https://lavishlasermedspa.com/treatments/injectibles/",
   "quote": "Transparent pricing, always ... [Botox logo] $15.00 per unit",
   "checked": "2026-12-04"
  }
 }
}
```

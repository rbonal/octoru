# Octoru — Striking-Distance SEO Log

A running log of the weekly striking-distance build. Newest entry on top.

---

## 2026-08-29

**Method:** DataForSEO ranked-keywords for `octoru.com` (255 ranked keywords), filtered to positions 15–90, aggregated by page, ranked by *winnable* commercial/transactional volume × position, Broward priority this week. Picked three FAQ-less **city hubs** so the proven per-city `_HUB_FAQS` pattern applies cleanly. Ran end-to-end from an unattended scheduled **cloud** session (repo cloned, `build.py` verified locally, shipped as a PR — no push/deploy from here).

**Targets & positions (before, from today's DataForSEO scan; winnable queries only):**

| Page | Target queries (vol/mo · pos before) | Winnable vol |
|---|---|---|
| `/fl/broward/plantation/` | plantation med spa (1300·46), spa plantation (320·70); ideal image plantation (590·50, brand) | ~1,620 |
| `/fl/broward/hollywood/` | spa hollywood (1300·64), hollywood laser med spa (480·83), hollywood body laser (210·64) | ~1,990 |
| `/fl/broward/pembroke-pines/` | me/med spa pembroke pines (880·56) | ~880 |

(Plantation's headline "contour spa plantation" 4400·45 is navigational/brand and not directory-winnable; Pembroke Pines' "dr thrower's" 1600·69 is navigational — both excluded from the winnable count.)

**Shipped (branch `seo/striking-2026-08-29` → PR to `auto/build`; NOT merged — merge = deploy = human-gated per CLAUDE.md):**
- Added Plantation, Hollywood and Pembroke Pines to `_HUB_FAQS` in `templates/hub.html.j2` — 4 FAQs each, rendered as both `FAQPage` JSON-LD (head) and a visible `#faq` section, same self-contained guarded pattern as the hubs shipped 2026-08-04 and 2026-08-18.
- Hollywood's FAQ set includes a laser/body-treatment question to target the "hollywood laser med spa" / "hollywood body laser" queries. Content is provider-agnostic (general pricing, provider-selection, verification and local-geography guidance). **No fabricated clinic facts, prices, ratings or credentials.** Geography verified: Plantation = central Broward (Sunrise/Davie/Fort Lauderdale); Hollywood = south Broward (Hallandale Beach line); Pembroke Pines = SW Broward near Miramar / the Miami-Dade line.
- Source-only PR: `wrangler.toml` runs `python3 builder/build.py` on Cloudflare at deploy, so `generated/` is rebuilt there. Committing the template + this log keeps the diff small and reviewable (important given the repo's merge-regression history).

**Verification (local, this session):** `builder/build.py` clean — `built=504 skipped=0 state=active`, `link check: all internal links valid`. Isolation test (fresh build before vs after the edit): five control pages (Brickell, Miami-Dade county hub, homepage, Fort Lauderdale hub already-with-FAQ, Hollywood laser sub-page) **byte-identical (md5 match)**; only the 3 targets changed, **+49 / −0 lines each** (purely additive). All three `FAQPage` JSON-LD blocks parse, 4 questions each.

**Position deltas on previously-shipped pages (today's scan vs their ship-week baseline):**
- 2026-08-04 batch: Fort Lauderdale hub *improved and holding* — "best spas in fort lauderdale" 720/mo at **54** (was ~64 pre-8/04). Doral hub **flat** ("dermatologist doral" 480 at 64). Coral Gables hub **flat** ("coral gables med spa" 390 at 87).
- 2026-08-18 batch: **flat so far** — Coral Gables lip-filler ("lip filler in miami" 1300 at 60), Miami Lakes ("florida lakes spa" 720 at 44), Coral Springs ("ideal image coral springs" 590 at 46). **Correction (verified 2026-08-29):** these ARE live — a same-day on-page check confirmed the Fort Lauderdale (8/04) and Miami Lakes (8/18) hubs both serve the FAQ section on Cloudflare (onpage score 98). So the flatness is normal re-index/re-rank latency on a ~3-month-old domain, NOT a stuck deploy. The deploy pipeline is working.

**Impressions trend:** not captured — GSC impressions require Claude-in-Chrome on the desktop, unreachable from an unattended scheduled cloud run (same limitation as 2026-08-18). The Tuesday desktop weekly-seo-monitor should record the impressions delta and request indexing for changed URLs once this PR is merged/deployed.

**Blocked on operator (to realize any ranking movement):** (1) merge PR `seo/striking-2026-08-29` and `git push origin auto/build` (triggers Cloudflare deploy) — the 8/04 and 8/18 striking PRs need to actually be *live and indexed* before positions can move; (2) in Search Console, submit `/sitemap.xml` and request indexing for the changed hub URLs.

**Performance check (verified 2026-08-29, post-run):** DataForSEO historical rank overview shows real, compounding visibility growth — ranked keywords **1 (Jun) → 15 (Jul) → 133 (Aug); 222 live now**, ETV 0.06 → 8.7 → 67 → 77. Well clear of the 12-week "no growth → pause" gate; program continues. Caveat: the footprint is still almost entirely off page 1 — only **1 keyword at pos 11–20 and ~10 at 21–30**, with ~180 of 222 sitting at positions 31–90. Visibility is building; clicks/leads will lag until the best-positioned pages convert to page 1. Strategy shift recorded below: move from deep city hubs (breadth) to the page-1-reachable 21–40 cluster (conversion).

**Next week's targets — DECISION: pivot to page-1 conversion (positions 21–40), not deeper hubs.** The hub sweep has built breadth; the lever for clicks now is the handful of keywords already within reach of page 1.
1. **`/fl/miami-dade/coral-gables/botox/` — "botox coral gables" (170/mo, pos 24)** — the single closest keyword to page 1. Treatment-page enrichment via `_PAGE_EXTRA_FAQS` + title/meta tuned to the exact query. Marquee target.
2. **`/fl/miami-dade/coral-gables/lip-filler/` — "top rated lip filler near me" (590/mo, pos 37)** — already has the 8/18 FAQ; tune title/meta toward the "top rated / near me" intent to push a 590-vol query onto page 1.
3. **`/fl/fort-lauderdale/lip-filler/guide/` — "fort lauderdale lip injections" (170/mo, pos 38)** — guide enrichment for the transactional lip cluster.
4. Re-scan Plantation / Hollywood / Pembroke Pines (this week's hubs) once PR #37 is merged + deployed; record deltas.
5. Request indexing (desktop weekly-seo-monitor) for all changed URLs — the missing accelerant; without it re-crawl of a young domain is the bottleneck.

---

## 2026-08-18

**Method:** DataForSEO ranked-keywords for `octoru.com`, filtered to positions 15–90, aggregated by page, ranked by *winnable* (commercial/transactional/informational) volume × position × Miami-Dade/Broward priority. Picked one marquee treatment page + two FAQ-less city hubs so the proven per-page FAQ pattern applies cleanly.

**Targets & positions (before, from today's DataForSEO scan):**

| Page | Target queries (vol/mo · pos before) | Winnable vol |
|---|---|---|
| `/fl/miami-dade/coral-gables/lip-filler/` | lip filler in miami (1300·60), miami lip injections (1300·67), top rated lip filler near me (590·37) | 3,190 |
| `/fl/miami-dade/miami-lakes/` | florida lakes spa (720·44), great lakes medical spa (480·56), miami lakes med spa (480·59), lakes aesthetics (210·44) | 1,140 |
| `/fl/broward/coral-springs/` | ideal image coral springs (590·46), med spa coral springs (320·78), jaan holistic wellness (260·62) | ~850 |

**Shipped (branch `seo/striking-2026-08-18` → PR to `auto/build`; NOT merged — merge = deploy = human-gated):**
- **Miami Lakes** & **Coral Springs** city hubs: added per-city FAQ section + `FAQPage` JSON-LD in `templates/hub.html.j2` (`_HUB_FAQS`, keyed by city slug) — same self-contained, guarded pattern as the three hubs shipped 2026-08-04.
- **Coral Gables lip-filler** treatment page: added a self-contained per-page FAQ hook in `templates/treatment-page.html.j2` (`_PAGE_EXTRA_FAQS`, keyed `"<treatment>/<city>"`, merged via `_all_faqs`). Two extra FAQs — "How much is lip filler in Miami?" and "Is lip filler the same as lip injections?" — target the 2×1,300/mo Miami queries. Uses only the sourced RealSelf figures already on the page (Miami-metro ≈$700; national $500–$1,400/syringe). No fabricated clinic facts, prices, ratings or credentials.
- All three keep the required `MedicalClinic`/`AggregateRating` (treatment page) and Breadcrumb schema; all pages remain indexable (no noindex triggered).

**Verification:** local `builder/build.py` clean — `built=461 skipped=0 state=active`, internal link check passed. Isolation test (pristine-rebuild vs edited): control pages (Brickell, Miami-Dade county, homepage, Fort Lauderdale hub) **byte-identical**; only the 3 targets changed (+49/+49/+19 lines, additive). All FAQPage/ItemList/Breadcrumb JSON-LD parses; FAQ counts 4/4/7.

**Evidence the pattern works:** the two comparable hubs from 2026-08-04 both climbed after the FAQ ship — Fort Lauderdale ~64→54, Coral Gables ~87→71.

**Impressions trend:** not captured this run — GSC/impressions require Claude-in-Chrome on the desktop, which is not reachable from an unattended scheduled cloud run. Recommend the desktop weekly-seo-monitor (Tuesdays) record the impressions delta and request indexing for the 3 changed URLs once this PR is merged/deployed.

**Deferred / next week's targets:**
1. Re-scan the 3 hubs shipped 2026-08-04 (doral, coral-gables, fort-lauderdale) and the 3 shipped today; record position + impressions deltas.
2. `/fl/broward/plantation/` hub — "plantation med spa" (1300·46) — add FAQ (mostly-navigational volume, but strong generic query).
3. Treatment-page title/meta enrichment (e.g. lip-filler guide cluster) — a `build.py`-level batch now that git push is available here.

---

## 2026-08-04

**Method:** DataForSEO ranked-keywords for `octoru.com`, filtered to positions 15–90, ranked by volume; picked generic "treatment/category + city" commercial queries in Miami-Dade / Broward first. Thin **city hubs** chosen as the highest-headroom pages.

**Targets & positions (before):**

| Query | Volume/mo | Position before | Page |
|---|---|---|---|
| doral medical spa (+ "dermatologist doral" 480) | 140 | ~64 | /fl/miami-dade/doral/ |
| coral gables med spa | 390 | ~87 | /fl/miami-dade/coral-gables/ |
| med spa fort lauderdale (deepest Broward market) | — | ~64 | /fl/broward/fort-lauderdale/ |

Note: the best-positioned individual pages this week were `botox coral gables` (pos 24, 170/mo) and the `lip filler fort lauderdale` cluster (pos 36–39, ~510/mo combined). See "Deferred" below.

**Shipped (PR #29 → auto/build, merged; Workers Builds check green):**
- Per-city **FAQ section + `FAQPage` JSON-LD** on the three city hubs, self-contained in `templates/hub.html.j2` (keyed off the city slug in `rel_path`).
- Guarded (`{% if _hub_faqs %}`) so county/state hubs and all non-target city hubs render byte-identical.
- Content is provider-agnostic — general pricing / provider-selection / verification guidance. **No fabricated clinic facts, prices, ratings, or credentials.**

**Verification:** local `builder/build.py` run clean — `built=461 skipped=0 state=active`, internal link check passed; valid 4-question FAQPage on all three targets; controls (Brickell, Miami-Dade county, FL state hubs) unaffected.

**Impressions trend:** first logged run — no prior GSC delta to compare yet. Establish baseline next week.

**Deferred (constraint):** `build.py`-level enrichment (richer intros/FAQs for the `botox coral gables` pos-24 treatment page and the `lip filler fort lauderdale` pos-36 guide) was not shipped this week — the 131 KB `build.py` can't be pushed inline through the GitHub connector. Fix path: move that copy into a data file the builder reads, or run this task where `git push` is available.

**Next week's targets:**
1. `botox coral gables` (pos 24) — treatment-page intro/FAQ enrichment.
2. `lip filler fort lauderdale` (pos 36–39) — guide enrichment.
3. Re-scan positions for the 3 hubs shipped today; record impressions delta.

---

## 2026-11-13 — Expansion engine: Tampa depth

Depth-only run (v2.1 override: no new geo). Demand: botox tampa 720, lip filler tampa 590, breast augmentation tampa 590, rhinoplasty tampa 320, liposuction tampa 260. Added 8 menu-verified Tampa providers (6 plastic-surgery practices, 1 oculoplastic/facial, 1 laser med spa) via data/prospector/tampa-depth-2026-11.json. New page: /fl/hillsborough/tampa/morpheus8/ (3 providers); 13 Tampa pages deepened. Held: hydrafacial@tampa (1 provider). Two perfect-at-volume flags recorded (VIVIFY 5.0/326, Mack 5.0/834). build=554 skipped=0, verify_build PASS. Full detail: seo/log_2026-11-13_tampa-depth.md.

## 2026-11-20 — Expansion engine: Miami (city) plastic-surgery depth

Depth-only run (v2.1 override: no new geo; `miami` place already exists). Demand (FL): breast augmentation miami 880, rhinoplasty miami 590, liposuction miami 480, tummy tuck miami 390; SERP shows directories (MedicalTourism, Yelp) ranking, so winnable. Miami proper previously had zero in-city plastic-surgery providers. Added 7 menu-verified practices (6 Miami, 1 Brickell) via data/prospector/miami-plastic-depth-2026-11.json. New pages: 9 under /fl/miami-dade/miami/ (bbl, tummy-tuck, breast-augmentation, liposuction, rhinoplasty, mommy-makeover, facelift, botox, lip-filler), each with >=2 providers; Brickell rhinoplasty gains a 2nd provider. One perfect-at-volume flag (Nathan Clinic 5.0/418). build skipped=0, verify_build PASS. Also unstuck PR #65 (stale Workers Builds check) — auto-merged. Full detail: seo/log_2026-11-20_miami-plastic-depth.md.

## 2026-11-27 — Expansion engine: Miami (city) med-spa depth

Depth-only run (v2.1 override: no new geo; `miami` place exists). Demand (FL, KD): laser hair removal miami 1,000 (0), botox miami 880 (9), lip filler miami 880 (0), microneedling miami 480 (0), hydrafacial miami 260 (0); SERP shows hydrafacial.com finder + Yelp list ranking → winnable. Miami proper had zero in-city med-spa supply for LHR/microneedling/HydraFacial/peel. Added 6 menu-verified providers (5 med-spa, 1 dermatology via rule #42) via data/prospector/miami-medspa-depth-2026-11.json. New pages: /fl/miami-dade/miami/{laser-hair-removal (2), microneedling (4), hydrafacial (2), chemical-peel (3)}/; botox 2→7, lip-filler 2→5. Held: morpheus8@miami (1 provider). Two first-party offers recorded with scope (Zeugma Botox $13/unit, HydraFacial Signature $250 regular). Three perfect-at-volume flags (NuYou 5.0/504, Elda Silva 5.0/675, Designer Aesthetics 5.0/325). build 563→567 skipped=0, verify_build PASS, sitemap 767→775. Full detail: seo/log_2026-11-27_miami-medspa-depth.md.

## 2026-11-27 (run 2) — Expansion engine: Sarasota + Naples plastic-surgery depth

Second batch of the 11/27 run, depth only (existing places). Demand (FL): breast augmentation sarasota 110 / naples 90, rhinoplasty naples 50, tummy tuck + liposuction sarasota 50 each; the Sarasota top 10 has no directory or comparison page. Added 8 menu-verified plastic-surgery practices (3 Sarasota, 5 Naples) via data/prospector/swfl-plastic-depth-2026-11.json and added menu-confirmed surgical tags to 2 existing Sarasota records (SPSC, Dr. Hamwi). New pages (11): Sarasota breast-aug (5), tummy-tuck (5), mommy-makeover (5), liposuction (4), facelift (4); Naples breast-aug, tummy-tuck, mommy-makeover, facelift, rhinoplasty (4 each), liposuction (3). Held: bbl@sarasota and rhinoplasty@sarasota (1 provider each — tags recorded, not published). One offer recorded (HK breast augmentation from ~$8,500, scope noted). One new perfect-at-volume flag (West Coast PS 5.0/177). build 567→578 skipped=0, verify_build PASS, sitemap 775→797. Full detail: seo/log_2026-11-27b_swfl-plastic-depth.md.

## 2026-12-04 — Click Engine v3: Miami queue depth + rank baseline

Queue movement (live DataForSEO, metro, 45–68 results deep): **0 queue pages in top 10, 0 in top 3** (11-27: 2 in top 10, 1 in top 3). #1 breast augmentation miami dropped from #2 to not in the top 45. Pembroke Pines, Weston, Plantation, Davie, Brickell and South Beach pages all fell out of the 9–26 band. Doral LHR is now #37. Best positions: breast augmentation tampa #11, lip filler miami #11 (Kendall page). The site is up, indexed and crawlable; a Search Console check is requested (needs_human queue-ranking-drop-2026-12-04). Depth: 8 menu-verified City of Miami providers added (data/prospector/miami-queue-depth-2026-12.json). Queue #1–#8 all have at least 5 providers now (BBL 2→7, LHR 2→5, breast aug 6→11, rhino 5→9, lipo 5→10, tummy tuck 5→10). 5 published prices were added with price_meta (Icon BBL/rhino, Spectrum Botox/facelift, Touch LHR). 6 learn → money-page link fixes are prepared in state/proposed/2026-12-04-learn-links.py; they could not be pushed through the connector. The Botox Price Index now covers 12 clinics. Links: 35 RD, 0 real, spam 62. A disavow is drafted, 16 real prospects are in seo/link_prospects.md, and outreach packs are in state/outreach/2026-12-04/ (unsent). Held: Lavish Omni (phone conflict). No pages added. build 578 skipped=0, verify PASS. Detail: seo/log_2026-12-04_click-engine.md.

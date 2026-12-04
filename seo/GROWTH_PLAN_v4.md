# Octoru — Growth Plan v4: provider-first (2026-12-04)

Operator-requested review of the whole project. Read this before `EXPANSION_PLAN.md`;
where they conflict, this file wins until the operator says otherwise.

## 1. Where the project stands (measured 2026-12-04)

| Measure | Value | Source |
|---|---|---|
| Unique verified providers | 270 | build |
| Pages built on them | 578 treatment + 328 cost guides + 55 metro + hubs ≈ 1,000 | build |
| Listing slots with a real price | 113 of 2,174 (5%) | `_completeness_report.json` |
| Estimated organic visits | ~50 / month | DataForSEO Labs, Nov 2026 |
| Keywords in top 10 | 0–2, none stable | DataForSEO Labs + 12-04 live check |
| Queue pages after 12-04 live check | every page that sat at #9–26 fell below #37 | `seo/log_2026-12-04_click-engine.md` |
| Real referring domains | 0 of 35 (spam score 62) | DataForSEO Backlinks |
| Leads captured, ever | 0 | forms sent nothing (see 2.2) |
| Paying clinics, sales conversations | 0 | — |

## 2. Why it is not scaling

**2.1 The site had no page for the thing people search.** Of 626 ranked keywords, 508
land on city hubs and about 80% are a clinic's own name, its "reviews" query or its street
address. Page one for those queries is held by small directories with one profile page per
clinic (thecliniccompass, auravenu, medspa.us, tabflows, Yelp). Octoru sat at #15–35 for
them with only a mention on a hub. The treatment × city pages instead target head terms
against the clinics' own sites, with no links.

**2.2 Nothing could convert.** The patient inquiry form had no submit handler. The claim
and advertise forms showed "thanks, queued" and sent nothing. A clinic that tried to buy
would have heard nothing back. The zero-lead result was built in.

**2.3 Every lever that moves rankings or money is waiting on a person.** Disavow upload
(drafted 09-23), outreach emails (drafted, unsent), CRM endpoint, citations, Search
Console review. The engine filled the gap with what it could do alone: more pages and
more plans. Six months of that produced ~4 pages per provider and four far-flung markets
(Tampa, Naples, Sarasota, Winter Park) opened against the v2.1 override.

**2.4 The offer does not match the asset.** $299/month for "featured" on pages with
single-digit monthly visits has nothing behind it, and the page selling it is `noindex`.

**2.5 Two risks to check before more building.** (a) The 12-04 sitewide drop: look in
Search Console for a manual action and at the indexing report before reading it as noise.
(b) `AggregateRating` markup uses Google's ratings. Google's review-snippet rules ask
that ratings be collected by the site itself; the quality gate in `CLAUDE.md` requires
the markup, so it stays until the operator decides.

## 3. Strategy: the provider is the unit, not the page

1. **Profile per provider** (`/providers/<slug>/`) — captures brand, "reviews" and
   address queries, which Octoru already half-ranks for and which low-authority
   directories win. This is also the thing a clinic claims, links to and pays to improve.
2. **Claims before sales.** A free claim gives a verified owner contact, corrected data,
   published prices (the 5% → 30% problem) and a badge link from the clinic's own site.
   Clinic sites are the only realistic source of real local links.
3. **Price data is the moat.** Octoru already ranks #2 for "tummy tuck cost in florida".
   Cost queries are large (how much do bbl cost 5,400/mo; lipo/rhinoplasty/tummy tuck
   cost Miami 260–480 each). Claimed profiles are how prices get in.
4. **Concentrate.** Miami-Dade and Broward surgery (BBL, tummy tuck, lipo, breast aug,
   rhinoplasty) and Miami injectables/laser: highest ticket, highest clinic ad spend, and
   within driving distance for in-person selling. Tampa, Naples, Sarasota and Winter Park
   stay live and frozen.
5. **Stop adding treatment × city pages** until profiles are indexed and the 12-04 drop
   is explained. Consolidate cost guides to cities with ≥3 published local prices
   (`data/seo/guide_policy.json`), the rest `noindex` to the metro guide.

## 4. Money (proposal — `data/monetization_policy.json` is operator-owned)

All flat-fee. No per-lead or per-patient pricing (Fla. Stat. 817.505 / 456.054).

| Tier | Price | What the clinic gets | Sell when |
|---|---|---|---|
| Claimed | free | corrected details, prices, booking link, badge | now |
| Verified profile | $49/mo or $490/yr | "Claimed & verified" mark, other providers removed from its own profile, booking button first, quarterly data refresh | once the profile ranks top 10 for the clinic's name |
| City sponsor | $299/mo, 3 per city | pinned + labeled on that city's pages | only where Search Console shows ≥300 clicks/mo for the city |
| Bonalta services | agency pricing | campaigns, CRM | every claim conversation (existing `campaigns_upsell`) |

Honest sizing: 20 Verified ≈ $1k MRR; 5 sponsors ≈ $1.5k MRR. One Bonalta retainer
from the same 270 conversations is worth more than both. Display ads: skip until
~10,000 sessions/month; below that they earn a few dollars and compete with paid slots.

## 5. Build sequence

**Shipped in this PR (awaiting merge):** 270 provider profiles (260 indexable) with
MedicalClinic/FAQ/Breadcrumb schema, profile links from every listing card and hub row,
`/providers/` index, sitemap entries, badge + embed snippet, one real submit path for all
three forms (`assets/forms.js`), honest provider counts on the homepage.

**Next builder runs, in order:**
1. Outreach pack per profile: claim email with the clinic's own profile URL and badge
   snippet → `state/outreach/` (drafts only).
2. Verified-tier rendering (claimed mark, `claimed: true` field) and a tiered
   `advertise.html`, once the operator sets prices.
3. Guide consolidation per `guide_policy.json`.
4. Quarterly price index pages (Botox per unit; surgical price transparency) as link assets.
5. Spanish profiles for Miami-Dade/Broward.

**Operator, in order of payoff:**
1. Search Console: Manual actions + Pages report; note the date the drop began.
2. Set `OCTORU_LEAD_ENDPOINT` (Cloudflare build variable) to the CRM/webhook URL.
3. Merge this PR; request indexing for `/providers/`.
4. Upload the disavow file.
5. Send the claim emails — start with the 40 Miami-Dade surgery practices; visit 10 in person.
6. Decide the tier prices in `data/monetization_policy.json`.
7. Fix `/about` (linked from ~990 pages, returns 404).

## 6. Scorecard (replaces ranked-keyword counts)

| By | Target | If missed |
|---|---|---|
| 2027-01-31 | profiles indexed ≥200; ≥10 on page 1 for the clinic's name; forms delivering | find the indexing blocker before any new page |
| 2027-02-28 | ≥25 claimed profiles; ≥10 badge links live; ≥1 paying clinic | change the offer, not the page count |
| 2027-03-31 | ≥$1,000 MRR from listings or ≥1 Bonalta client sourced from Octoru | pause the build; keep the site as a Bonalta prospecting asset only |

# Performance report — GSC + GA4 + Google Ads, launch to 21 Dec 2026

Pulled 2026-12-22 via Composio: GSC `https://izharfoster.com/` (16 months, data to
21 Dec, the last day partial), GA4 `properties/535317784`, Google Ads `326-413-6797`
(API v26 proxy; USD). GA4 has no data before 30 Apr, so before/after comparisons
use GSC. Ads costs are USD; GA4's `advertiserAdCost` is PKR and is not used here.

---

## 1. Headline

1. **The relaunch worked, and the site is still about 2× pre-launch.** Organic clicks went
   from ~6/day (Jan–Apr) to ~22/day (Jun–Aug). They fell to 10.6/day in October and
   are 12.9/day in December. Impressions are at a record 593/day.
2. **Organic CTR has halved (4.7% → 2.2%).** Three causes: our own PIR ads sit above our
   #1–3 organic listings; most new impressions are prefab and informational terms that
   don't click; and mobile average position slipped from 5.4 to 10.3.
3. **Ads: the extra spend in November bought nothing.** October: $1,498 for 410
   conversions. November: $2,579 for 398. Cost per conversion went $2.18 (Sep) → $3.65 →
   $6.48 → $6.21 (Dec). The 19 Dec cap to $1,500/month is backed by the data.
4. **Cold store Ads got expensive and then went dark.** Its cost per conversion went $2.49
   (Oct) → $6.83 (Nov) → $11.44 (Dec). It spent **$0 from 10 to 14 Dec**, right after a
   campaign edit made on 9 Dec from the Google Ads mobile app with the owner's own login. That's
   five lost days, roughly 25 conversions at November's rate.
5. **Bidding is optimised toward taps, not leads.** December's 179 Ads conversions are 60%
   WhatsApp-button taps, 24% in-ad WhatsApp chats, 15% phone taps and **1% forms (2)**.
   Every action is valued at 1.
6. **The 15–20 Dec work shows early signs but is too new to judge.** Cold-store and city
   pages ranked much better in the week of 14–20 Dec. Pages we didn't touch rose too, so
   most of that is the site recovering from a late-November ranking dip. Clicks are
   flat so far.

---

## 2. What we changed, and what it did

| Change (date) | Result | Verdict |
|---|---|---|
| New site (24 Apr) | Organic 6 → 22 clicks/day by June; CTR 1.9% → 4.7%; position 12.8 → 6.8 | **Worked** |
| PMax killed, Search rebuilt (17 Aug) | 21,150 bot sessions and ~3,500 fake lead events in Aug gone; Ads conversions now match GA4 lead taps | **Worked** |
| Search campaigns scaled (Sep–Oct) | Paid lead taps (GA4) 162 → 348 a month at $2–4 per conversion | **Worked** |
| Budget raised again (Nov) | +72% spend, −3% conversions | **Wasted**; now capped |
| PIR ads over our own #1–3 organic (from Aug) | PIR page organic 232 → 89 clicks per 28 days | **Cost us organic** |
| PIR title/H1 fix (18 Oct) | PIR page organic 89 → 111 clicks/28d; "sandwich panel price in pakistan" 13 → 23 clicks at #2.4 | **Working** |
| Contact form → Sheet (24 Sep) | 25 saved form leads in 90 days | Works; low volume |
| Cold-stores retitle, depth, 18 descriptive links (15–19 Dec) | `/services/cold-stores` avg position 24.9 → 8.6 week on week; 0 clicks yet | Early; partly site-wide |
| Blast freezer, PIR sections, city prices (19 Dec) | Blast freezers 13.2 → 5.8; Lahore 10.6 → 6.2 (0 → 3 clicks); Karachi 14.7 → 6.2 | Early positive |
| Ads cap, restructure, negatives (19–20 Dec) | 2 days: $63 → 9.7 conversions ($6.50). 35 of the 48 wasteful search terms (≥$3, no conversion) are now blocked | Too early |
| After-hours calls → WhatsApp (19 Dec) | 2 `call_after_hours` so far | Too early |
| Ads lead form (20 Dec) | 0 submissions so far | Review 2 Jan |
| `/sandwich-panels` guide (21 Dec) | Not indexed yet | Review ~21 Jan |

---

## 3. Organic search (GSC)

### Monthly

| Month | Clicks/day | Impr/day | CTR | Avg pos |
|---|---|---|---|---|
| Jan–Apr 2026 (old site) | 5.6–6.9 | 239–331 | 1.8–2.6% | 11.4–13.2 |
| Jun | 22.9 | 552 | 4.14% | 6.8 |
| Jul | 22.0 | 471 | 4.68% | 7.1 |
| Aug | 22.1 | 470 | 4.71% | 7.7 |
| Sep | 16.8 | 389 | 4.33% | 6.5 |
| Oct | 10.6 | 318 | 3.34% | 7.4 |
| Nov | 12.2 | 388 | 3.14% | 8.8 |
| Dec 1–21 | 12.9 | 593 | 2.18% | 10.1 |

**Mobile is where position slipped:** 5.4 (Aug–Sep) → 8.1 (Nov) → 10.3 (Dec), while mobile
impressions grew to a record. Desktop held at ~10.

### The late-November dip has reversed (one week of data)

Weekly average position, excluding prefab pages: 6.2–6.6 in early November, 10.8–11.9 from
23 Nov to 13 Dec, and **6.4 in the week of 14–20 Dec**. Clicks held steady through it
(80–95 a week).

Page positions, week 7–13 Dec → 14–20 Dec:

| Page | Before | After | Touched 15–19 Dec? |
|---|---|---|---|
| /services/cold-stores | 24.9 | 8.6 | yes |
| / (homepage) | 15.0 | 9.2 | yes |
| /services/refrigeration-systems | 19.5 | 9.3 | link only |
| /services/blast-freezers | 13.2 | 5.8 | yes |
| /cold-storage-karachi | 14.7 | 6.2 | yes |
| /cold-storage-lahore | 10.6 | 6.2 | yes |
| /services/pir-sandwich-panels | 5.3 | 4.5 | yes |
| /services/prefabricated-structures | 11.4 | 7.5 | **no** |
| /about | 8.4 | 7.1 | **no** |

Untouched pages rose too, so this is mostly site-wide recovery. Whether our changes add to it
shows up in the 12–21 Jan re-checks already scheduled.

### By pillar (clicks per month; December extrapolated from 21 days)

| Pillar | Jul | Aug | Sep | Oct | Nov | Dec (pace) |
|---|---|---|---|---|---|---|
| PIR / panels | 297 | 284 | 147 | 110 | 116 | **~161** |
| Cold store | 217 | 187 | 163 | 86 | 95 | ~92 |
| Homepage | 83 | 108 | 85 | 60 | 64 | ~72 |
| Refrigeration | 38 | 37 | 57 | 28 | 30 | ~28 |
| Prefab (deprioritised) | 40 | 61 | 32 | 38 | 43 | ~31 |

PIR is recovering. Cold store is flat at half its July level, which is the main organic gap.

### Where the impressions are going

- **Prefab: 2,322 impressions in 28 days (17% of the site)** at position ~10. "prefabricated
  building" alone went 164 → 676 impressions, with 0 clicks. It's deprioritised, but prefab
  organic visitors convert well (0.55 key events per session, the second-best landing page).
- **"sandwich panel": 272 impressions, position 6.5, 0 clicks.** The search is
  informational; the new `/sandwich-panels` guide targets it.
- **"pharmaceutical cold room": position 2.2, 38 impressions, 0 clicks.** The pharma page's
  average position went 5.7 → 13.8 over the two periods. GROWTH-PLAN calls pharma the
  biggest opportunity, and it isn't moving.
- **"cold store manufacturers in pakistan"** is still small and on the homepage (#2.2 on
  4 impressions in the last week). "commercial cold storage" sits at #45 and
  "cold storage in pakistan" at #30.

---

## 4. Google Ads

### Monthly (USD)

| Month | Spend | Conversions | Cost/conv | Cold store $/conv | PIR $/conv |
|---|---|---|---|---|---|
| Sep | $359 | 165 | $2.18 | $2.94 | $1.56 |
| Oct | $1,498 | 410 | $3.65 | $2.49 | $4.42 |
| Nov | $2,579 | 398 | $6.48 | $6.83 | $6.27 |
| Dec 1–21 | $1,112 | 179 | $6.21 | $11.44 | $4.01 |

December should land at about $1,440–1,470, under the $1,500 cap (current budgets $36/day).

### Last 30 days

| Campaign | Spend | Conv | Impr. share | Lost to budget | Lost to rank |
|---|---|---|---|---|---|
| Cold store | $1,202 | 105 | 53% | 32% | 15% |
| PIR & PUF Panels | $1,071 | 205 | 33% | 37% | 31% |
| Doors (from 20 Dec) | $1 | 0 | — | — | — |
| Brand (from 19 Dec) | $0 | 0 | 1 impression | — | — |

PIR converts at half Cold store's cost and loses more share to budget. The January split
(PIR $22, Cold $21) is the right direction.

### Daily, around the changes

| Dates | Cold store | PIR |
|---|---|---|
| 5–9 Dec | $20–37/day | $20–31/day |
| **10–14 Dec** | **$0** (dark) | $16–26/day |
| 15–19 Dec | $271 for 22 conv ($12.30 each) | $106 for 27 conv |
| 20–21 Dec (new budgets, $5 target CPA) | $29.50 for 2 conv | $32.30 for 7.7 conv |

Change log, 23 Nov – 22 Dec: every human edit (1, 3, 5, 9 and 17 Dec) came from the owner's
own Google login (web, mobile app, or applied recommendations). Every API edit is Claude's
(599 changes on 19–20 Dec). The 9 Dec and 17 Dec Cold store edits were made in the mobile app and
aren't in DAILY-TASKS.

### Where the money goes

- **"insulated roof panels" (broad) is 47% of PIR spend**: $507 in 30 days, 109 conversions
  at $4.65. Quality Score is 5, with **below-average ad relevance**. Neither Roof & General
  ad has the headline "Insulated Roof Panels": they say "Insulated Wall & Roof Panels" and
  "Insulated Roofing Panels".
- "cold storage cost" (broad): $346, 33.5 conversions at $10.30, QS 6.
- Search terms, 30 days: of 48 terms that cost ≥$3 with no conversion ($286), 35 ($230) are
  now blocked by the 19–20 Dec negatives. Of the rest, $14 is competitor names (the
  Competitors ad group buys these on purpose) and most of the remainder is on-topic.
  **The negative list is in good shape.**
- Brand: 1 impression in 3 days, ad strength Poor. "izhar foster" ranks #1 organically with
  31 clicks from 44 impressions, so the brand campaign is worth little unless a competitor
  bids on the name.

### What counts as a conversion

| Primary action (value 1 each) | Nov | Dec 1–21 |
|---|---|---|
| WhatsApp button tap (GA4 `whatsapp_click`) | 234 | 108 |
| In-ad WhatsApp chat ("Conversation started") | 106 | 43 |
| Phone tap (GA4 `phone_click`) | 39 | 26 |
| Contact form (GA4 `form_submit`) | 9 | 2 |
| Cost-calculator / wizard quote | 10 | 0 |

The GTM action carrying Enhanced Conversions (`IF – Lead (All Channels)`, value 30) is
secondary, and so is the lead-form action "Old one". So Smart Bidding learns from taps and
can't tell whether a tap became a conversation.

---

## 5. GA4: leads

### Lead taps (`lead_intent`) by channel

| | Jun | Jul | Aug | Sep | Oct | Nov | Dec 1–21 |
|---|---|---|---|---|---|---|---|
| Organic | 61 | 67 | 76 | 92 | 57 | 47 | **61** (pace ~90) |
| Paid Search | — | — | 41 | 162 | 348 | 319 | 150 |
| Direct | 5 | 6 | 84 | 14 | 11 | 15 | 12 |

August also had ~3,500 bot events from PMax (not shown). **Organic leads are recovering:**
11.9% of organic sessions produced a lead tap in November, and 19.6% in December. Paid
taps per week halved from ~93 (early Nov) to ~47 (mid-Dec), mostly from the Cold store
blackout and lower spend.

### The contact form (90 days)

`/contact`: 567 sessions → 298 started the form → **27 submitted, and 13 more attempts were
blocked by validation** → 25 saved to the Sheet. One submit attempt in three fails
validation.

The site-wide `form_start` count (730) also includes calculator inputs (cost calculator 230,
panel price 149), so the old "142 starts → 5 submits" paid-leak figure in DAILY-TASKS
overstates the leak.

### Landing pages, last 30 days (key events per session)

| Page | Paid | Organic |
|---|---|---|
| /services/pir-sandwich-panels | 891 sess · 0.33 | 108 · 0.32 |
| /services/cold-stores | 348 · 0.36 | — |
| /blog/cold-storage-cost-…-guide | 174 · 0.22 | 31 · 0.13 |
| /tools/cost-calculator | 69 · 0.14 | — |
| / (homepage) | — | 68 · 0.60 |
| /services/prefabricated-structures | — | 29 · 0.55 |
| /services/blast-freezers | — | 16 · 1.19 |

Pausing the guide-landing ad on 19 Dec matches this: the guide converts at two-thirds the
rate of the service page.

### Data quality

- Direct still carries datacenter bots: 14–19 Dec, 55 sessions from Boardman, US (AWS),
  plus Chicago and Council Bluffs (Google Cloud), with ~0 s duration and no engagement.
  They caused the "Other" spike on 15–18 Dec. The GA4 internal-traffic filter is still
  undone.
- `lead_received` is still not a key event.

---

## 6. What to do next, in order

### This week

1. **Log phone-app edits.** Cold store went dark for five days after the 9 Dec mobile-app edit
   (owner's login); another followed on 17 Dec. If the pause was deliberate, fine, but note
   every manual change in DAILY-TASKS so the data can be read. *(Owner, 1 min per change)*
2. **Roof & General ad: add "Insulated Roof Panels" as an exact headline** (plus "Roof Panel
   Price in Pakistan"). The keyword is 47% of PIR spend at QS 5 with below-average ad
   relevance. One point of QS on it is worth more than any other single Ads change.
   *(Account change; needs owner OK)*
3. **Contact form validation:** find the field behind the 13 blocked submits (probably phone
   format: 03xx, +92 and spaces should all pass) and loosen it. One attempt in three fails.
   *(Code; `js/contact-lead.js`)*
4. **GA4 admin:** mark `lead_received` as a key event. Add a data filter for the US datacenter
   traffic. *(UI, 10 min)*

### Measurement: the lever behind everything else

5. **Teach bidding what a real lead is.** Taps make up 75% of Ads conversions, and nobody
   knows how many become chats. Two steps:
   - Now: each week, sales counts new WhatsApp chats per line (WhatsApp Business shows this).
     Comparing that with the tap counts gives a tap-to-chat rate per campaign.
   - Build: put a short reference code in every prefilled `wa.me` message, linked to the
     visit's gclid (beacon → Sheet). Sales mark which references became real enquiries, and
     we import those as an offline conversion (GTM-SETUP §A12). Then switch the primary
     goal from taps to qualified leads.

### Ads (already scheduled, keep the dates)

6. **1 Jan:** budgets $47/day (Cold $21, PIR $22, Doors $3, Brand $1). Don't go higher:
   November showed the ceiling.
7. **2 Jan:** Cold store's $5 target CPA is well below its real December cost ($11.44). If
   conversions drop more than 30%, loosen it to $7–8. Review lead-form rows, doors search
   terms, the Competitors group (keep it if under $8 per conversion), and the
   Search-partners tripwire.
8. Brand: leave it at $1, or pause it. It's not worth fixing unless competitors bid on
   "izhar foster".

### SEO

9. **Cold store organic is a map-pack problem now.** The map pack shows on 10 of 14 mobile
   searches, mobile position fell 5.4 → 10.3, and we have 21 reviews against KoldKraft's
   ~100. Google Business Profile category plus a review drive is the biggest cold-store
   lever, and it's outside the website. *(Owner)*
10. **Pharma:** "pharmaceutical cold room" sits at #2.2 with 0 clicks, and the page dropped
    5.7 → 13.8. Look at the live SERP and write a brief before touching the page.
11. **Prefab:** don't build anything. Do check that the prefab page links to PIR roof and wall
    panels, so 2,300 monthly impressions can reach a priority pillar.
12. **Re-checks already booked:** 12 Jan (cold storage), 16 Jan (blast freezer, PIR, cold room
    panels, manufacturers), 21 Jan (`/sandwich-panels`). Judge the 15–20 Dec work then, not
    before.

---

## 7. Review of Claude's own changes, 15–21 Dec (added 2026-12-22)

The site changes have 7 days of data and the Ads changes have 2. The verdicts below are early
reads, not results.

### Ads (19–20 Dec, 599 API changes)

Per day, 1–18 Dec (Cold store's 13 active days) → 20–21 Dec:

| Campaign | Spend/day | Conv/day | $/conv |
|---|---|---|---|
| PIR & PUF Panels | $25.20 → $16.20 | 6.3 → 3.8 | $4.00 → $4.22 |
| Cold store | $40.40 → $14.75 | 3.4 → 1.0 | $11.90 → $14.75 |

| Change | Early read | Action |
|---|---|---|
| Budget cap, money moved to PIR | PIR's cost per conversion holds at ~$4.20 | Keep |
| Cold store $5 target CPA | Spends its full $14; 2 conversions in 2 days. The target is less than half its real cost (~$12) | Review 28 Dec; don't stack changes on 2 days of data |
| Cold store restructure | "Manufacturers" spends $4.85/day on "cold storage company in pakistan": 0 conversions, $17.90/conv over the prior 30 days. It's a third of the budget. The best old keyword, "cold storage warehouse cost" ($3.10/conv), fell from $1.94 to $0.85/day | **Paused 22 Dec** |
| PIR restructure | Roof & General still carries it ($7.80/day). The new groups get $0.50–1.70/day. Ad strength Excellent/Good | Keep; "Insulated Roof Panels" headline **added 22 Dec** |
| Brand campaign + "izhar foster" negatives | 1 impression in 3 days. Brand searches cost $0 in the 30 days before, so there was nothing to protect | **Paused 22 Dec** |
| Doors campaign | 8 impressions, 2 clicks, $1.09 in 3 days; the market is tiny | Review 2 Jan |
| Negatives (≈100 added) | Block 35 of 48 wasteful terms; nothing good blocked so far | Keep |
| 9 ads rewritten | All approved, Excellent/Good, except Competitors and Brand (Poor) | Keep |
| Lead form asset | 0 submissions | Review 2 Jan |
| Call asset in office hours | Working | Keep |
| 1 Jan budget job | It was session-only; that session has ended, so it **won't run** | Cold $18 / PIR $25 / Doors $3 scheduled for 1 Jan (session job; rule or by hand as fallback) |

### Site (15–21 Dec)

Rates per 100 visits, 24 Nov–14 Dec → 15–21 Dec:

| | Organic | Paid |
|---|---|---|
| WhatsApp taps | 14.3 → 15.7 | 12.4 → 13.2 |
| Phone taps | 2.2 → 4.3 | 2.6 → 2.6 |
| Quote-button clicks | 6.8 → 9.6 | 7.9 → **4.1** |
| Saved form leads | 1 in 279 visits → 1 in 115 | 4 in 1,173 → 0 in 341 |

| Change | Early read |
|---|---|
| Redesign + single WhatsApp button (15 Dec) | Tap rates held or rose. Paid quote-button clicks halved: check where the quote button sits on the PIR and cold-stores pages on mobile |
| `/services/cold-stores` retitle + depth (15 Dec) | Position 24.9 → 8.6 in a week, partly site-wide; 0 clicks yet |
| Sitemap fix, 20 pages added (15 Dec) | `/cold-storage-near-me` impressions 97 → 579 per 28 days |
| Manufacturer links, PIR sections, blast freezer, city prices (19 Dec) | Homepage 15.0 → 9.2, blast freezers 13.2 → 5.8, Lahore 10.6 → 6.2 (0 → 3 clicks), Karachi 14.7 → 6.2 |
| After-hours calls → WhatsApp (19 Dec) | After-hours WhatsApp taps 4.4/day → 7.7/day (includes a weekend); 2 call sheets shown |
| `/sandwich-panels` (21 Dec) | Not indexed yet: request indexing in Search Console |

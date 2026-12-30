# Izhar Foster — Daily Task List

**Last updated:** 2026-12-30
**Score baseline:** 78/100 (ACTION-PLAN.md, 2026-05-02)
**Canonical roadmap:** [GROWTH-PLAN.md](GROWTH-PLAN.md) | Resolved conflicts: [DECISIONS.md](DECISIONS.md)

Work top-to-bottom. Mark done with `[x]`. Each PR title must reference the GROWTH-PLAN section it implements.

---

## 2026-12-30 — GP§14 / GP§6: Ads review; roof panel section on the PIR page

**Results, 20–29 Dec against 1–19 Dec:** cost per conversion $6.21 → $3.62, cost per click $0.94 → $0.50, conversions per day 8.9 → 9.9, spend per day $55 → $36. 18 of Cold store's 44 conversions came from food-machinery searches on partner sites; without them the account is at $4.31 and Cold store at $5.82.

- [x] **Paused the broad keyword "how to start cold storage business"** (Cold store › Business & Investment). 20–30 Dec: $47.67, of which $0.82 was on searches mentioning cold or storage. The phrase version stays on. Undo: enable `adGroupCriteria/201675931903~618891868744`.
- [x] **10 phrase negatives on the shared list (116 → 126):** food product, food products, food machinery, kitchen, restaurant equipment, sme, best business, business strategy, start a business, business karne. No conflict with enabled keywords. Undo: remove those 10.
- [x] **`services/pir-sandwich-panels#roof-panels`:** roof panel section with prices (same 50/75/100 mm rates as the main table), a worked example, and calculator + WhatsApp buttons; jump link in the hero; link from `/sandwich-panels`. Why: "insulated roof panels" is 38% of PIR spend at Quality Score 4 with a below-average landing page. Check: `node _kr_scrape/verify-roof-section.mjs`.
- [ ] **Owner to confirm** the ribbed roof profile sells at the same per-m² rates as the main price table.
- [x] **1 Jan budget increase cancelled (owner, 2026-12-30): stay at $35/day** (Cold $14, PIR $18, Doors $3; max ~$1,064 a month). Owner's count: 97 inquiries Dec 1–30, the best month, on 44% less spend than Nov; 3.3 a day before the 19–22 Dec changes, 3.2 after. Revisit when the leads are marked Yes/No.
- [ ] **13 Jan:** Quality Score of "insulated roof panels" (was 4); cost per conversion without the junk searches; Yes/No marks on the 15 ad-form leads (24–30 Dec). Add budget where the Yes leads come from.
- [x] **Competitor gap check (Pakistan):** planner demand, 90 days of GSC and ad searches, and live google.com.pk results for 20 buyer searches. Absent from page 1 with no ads of our own: refrigerated trucks, "blast freezer", "walk in freezer", potato cold storage. KoldKraft is on page 1 for trucks, blast freezer price and potato. "ca store" is CA Sports cricket shops, so it is not a keyword. Pharma, roof panels and "walk in chiller pakistan" are already #1: no ads needed.
- [x] **4 ad groups added to the Cold store campaign, no budget change ($14/day):** Blast Freezers (202639505946), Walk-In Freezers (202843041309), Refrigerated Trucks (206756421041), Potato & Onion Stores (202833490483). 49 exact/phrase keywords, 35 ad-group negatives, 1 ad each. Undo: pause those four ad groups.
- [x] **`services/refrigerated-vehicles`:** title and H1 now say "refrigerated trucks" and "chiller vans"; new `#truck-price` section with a WhatsApp button. Added a link from the demand blog to the meat and poultry page (last crawled 22 Sep).
- [ ] **6 Jan:** check the 4 new ads are approved, then their search terms; block junk early.
- [ ] `verify-wa-split.mjs` stops at the live-chat check (`a.lc-opt-wa` not found). It fails the same way without this change; the test or the live-chat panel needs updating.

## 2026-12-28 — GP§11: board update page + 22 more negatives

- [x] **Board update published** at `/reports/board-084d2db3.html` (noindex meta + `X-Robots-Tag` + robots `Disallow: /reports/`; not in sitemap). Covers inquiries vs spend, Google search vs ads, cities, countries, lead quality, done/next. Bots (non-PK low-engagement, Aug PMax) and 7 spam form rows excluded.
- [x] **22 more shared negatives (94 → 116):** phrase: food processing / production / industry, industrial food, rock wool, rockwool, ppgi, sika, bituflex, polyurethane foam, styrofoam, graphite foam, loco bond, sme connect, refrigerator, business opportunities, business equipment; exact: business, businesses, business in pakistan, builders, contractors, warehouses. Source: 90-day search terms. These had cost about $300, triggered by broad "insulated roof panels", "puf insulated sheet", "cold room manufacturer", "cold storage machine price". Competitor names (MA Engineering etc.) deliberately NOT blocked: the Competitors ad group targets them.
- [x] **Board page rewritten as "2026 in review" + new §06 Competition & rankings.** Live Google.com.pk page-1 check (28 Dec) of 21 buyer searches: page 1 on 19, #1 on 7 (cold room price, cold storage cost, pharma cold storage PK, sandwich panel price, PIR panel, PUF panel price, insulated doors); Koldkraft page 1 on 9 / #1 on 2. GSC Pakistan non-brand Jan → Dec 28d: 304 → 1,450 terms, top-3 100 → 375, page-1 230 → 1,234. Ads impression share (28 Nov–27 Dec): Cold 46% (lost 27% budget / 27% rank), PIR 30% (38% / 32%), Doors 66%.
- [x] **Manufacturer gap: one page per query (homepage owns "manufacturer").** GSC: homepage pos 7 / live #4 for "cold store manufacturers in pakistan" (88 imp / 90 d; "cold storage manufacturer" + "supplier" 15 clicks); `services/cold-stores` carried "Cold Store Manufacturers in Pakistan" title + H1 since 15 Aug (aeb9d9d) and only moved ~80 → 64. Changes: homepage title "Cold Storage & Sandwich Panel Manufacturer in Pakistan | Izhar Foster" (69), new meta + og:title, hero tag "Cold store & sandwich panel manufacturer · Lahore · Since 1959", "Our facility" → "Our factory", homepage no longer links "cold store manufacturers in Pakistan" to cold-stores. `services/cold-stores` → "Industrial & Commercial Cold Stores in Pakistan" (title/meta/og/H1/schema alternateName). 11 internal "manufacturer" anchors repointed to `/`. Sitemap lastmod bumped. **Check 2027-01-25:** GSC page for the query should be `/` only; homepage "cold storage" / "cold store in pakistan" positions must not drop. Undo: revert this commit.
- [x] **Lahore & Karachi city pages: local proof.** GSC: `/cold-storage-lahore` pos 5.7 for "cold storage lahore" (63 imp, 3 clicks / 90 d; homepage also shows at 17); `/cold-storage-karachi` pos ~12 (page 2) for "cold storage (in) karachi"; Karachi page 1 is storage operators + Esad Panel "Cold Room Karachi". Changes: Lahore page lists all 9 Lahore projects + HAC Agri (Phool Nagar) and Naubahar (Gujranwala) as text cards (copy taken from each case study's own description; no generic photos under client names); Karachi page adds USAID Sindh card + visible office "17-J Block 6, PECHS"; all 13 city-area project pages link back ("Part of our cold storage work in Lahore/Karachi"). Titles: "Cold Storage Lahore — Coca-Cola, METRO, Haier & 6 More" (69), "Cold Storage in Karachi — Cold Rooms, 3PL & Pharma" (65); new metas. Fixed pre-existing bug: `.proj-grid`/`.proj-card` had no CSS (photos rendered 1000 px, unstyled) — rules added to style.v2.css, `?v=20261228pc` on the two city pages. **Check 2027-01-25:** Lahore page CTR (was 4.8% at pos 5.7), Karachi page position for "cold storage in karachi".
- [x] **Blast freezer gap: one page per intent.** Live #6 for "blast freezer price in pakistan" was the BLOG (`blast-freezer-vs-blast-chiller-pakistan-guide`, title "…Uses & Cost", full price list), not `services/blast-freezers` (GSC pos 4.3, 71 imp, 5 clicks / 90 d). Both split "blast freezer" (blog 76 imp / service 53, both ~6.5). Page 1 above us = shops selling cabinet blast chillers (Atosa, Angelo Po, 15-tray SS) — a product we don't build. Changes: service title "Blast Freezer Price in Pakistan 2026 — Rooms & IQF" (65, same pattern as the PIR price page that ranks #1), og:title, "Turnkey price PKR 35–55k / m³" in the at-a-glance box → `#price`, cabinet-chiller qualifier under the price; blog title "…Uses & Sizing", meta no longer says pricing, price list cut to one line + link to `services/blast-freezers#price`. **Check 2027-01-25:** GSC page for "blast freezer price in pakistan" should be the service page; blog keeps "blast freezer/chiller temperature".
- [ ] **Competitor gaps from the SERP check:** "manufacturer"/"company" searches (Koldkraft & Kooltech #1–3, we're #4; sandwich panel manufacturer #7), cold storage karachi (not on page 1), cold storage lahore #4 behind Koldkraft, blast freezer price #6, "sandwich panel" slipped 2.7 → 7.2. Correction: the city pages and the blast-freezer page (with prices) already exist, so these are ranking gaps, not missing pages. City-page proof and blast freezer fix done 28 Dec (see above). All four SERP gaps addressed; re-run the SERP check after 25 Jan.
- [ ] **Website form spam:** 7 of 50 Website Leads rows are bot gibberish (random-letter city/capacity). Add a server-side check in `api/leads.js`.
- [ ] **WhatsApp & Call Leads tab still empty (28 Dec).** Follow up with the owner.

## 2026-12-23 — GP§14: lead quality: block off-business searches

**Source:** owner: of 19 leads on 21–22 Dec only 4–5 were good; the rest wrong or unrelated (Ads logged 18). Inquiry chart 12-23: Dec 1–23 = 16 WhatsApp / 31 Website / 29 Call = 76.

- [x] **Overseas traffic is not from Ads.** Ads user-location report 16–22 Dec: 451/451 clicks from Pakistan; all 3 campaigns target "presence" only. The GA4 non-PK sessions (293 vs 469 PK) are ~all Direct with ~0 engagement (US 120 sessions / 10 engaged) = bots. Fix belongs to the GA4 datacenter filter (owner item).
- [x] **13 phrase negatives added to the shared list "Izhar Negative keywords"** (69 → 82): roof ideas, aluminium, aluminum, frp, fiber, fibre, color sheet, colour sheet, building materials, construction services, construction company, business ideas, chillers for sale. "fridge" and "used" were already there. "roofing" deliberately NOT blocked: it would kill the PIR "puff sheet roofing" keyword. No conflict with any enabled keyword. Undo: remove those 13 from the shared set.
- [x] **Broad keywords tightened:** paused broad "puff sheet roofing" (phrase copy already live) and broad "cold storage warehouse cost" (added phrase copy, Cold store › Cost & General). Undo: re-enable the two broad ones.
- **14-day sizing (9–22 Dec, $254 search-term spend):** home roofing/building $24.93 (7 conv), logistics/renting/"near me" ~$53 (9), prefab $13.27 (5.3), fridges/for sale $9.07 (1), "business ideas" $2.20. Overlapping buckets, ≈$100 total.
- [x] **Owner rule (23 Dec): only big commercial projects; no private buyers, no single houses.** Added 12 more phrase negatives (82 → 94): house, houses, home, ghar, residential, heat proof, heat proofing, water proof, waterproof, water proofing, waterproofing, cheap. No keyword conflicts. 60-day household searches had cost only $11 (23 clicks, 0 conv), so this is hygiene; it doesn't explain the bad leads.
- [x] **Owner minimum: 20-ton cold store (23 Dec). Now in all 6 Cold store campaign ads.** Headline "Cold Stores 20 Tons & Above", **pinned to position 2** so it always shows. Description "Commercial projects only: cold stores of 20 tons and above. No home or single-room jobs." Replaced lines: "Commercial & Industrial Only" (5 ads; it was unpinned and rarely shown) and "Compare Before You Order" (Competitors). Descriptions replaced: Cost & General D4, Cold Room Prices D4 (it invited *restaurants*, below the minimum), Business D4, Competitors D2, Manufacturers D3, Machines D4. All 15H/4D kept; ads approved, new text in review. Backup: workbench `/mnt/files/izh/rsa_backup_2026-12-23.json`. Not changed: PIR and Doors ads (panel minimum not defined), lead form (no size question yet).
- [x] **Owner clarified later on 23 Dec: "it's not about size, we just want commercial projects."** Swap applied (see below): pinned H2 "Commercial Projects Only"; description "For commercial and industrial projects only: factories, exporters, warehouses, pharma. No homes."
- [x] **20-ton wording replaced (23 Dec)** after the owner's clarification: pinned H2 is now "Commercial Projects Only" in all 6 Cold store ads; description "For commercial & industrial projects: factories, exporters, warehouses, pharma. No homes."; Cold Room Prices restaurant line restored. Verified: no "20 ton" text left.
- [x] **Conversion action `IF – Qualified Lead (Offline)` created** (id 7959846646, UPLOAD_CLICKS, secondary, 90-day window, default value 200). Next: Leads Sheet "Qualified" column → weekly upload → make primary at ~30.
- [x] **Market demand pulled (Keyword Planner, PK):** total commercial search demand is ~6k/month and mostly already bought; Cold store IS 45%, PIR 34% (9–22 Dec). Plan for outbound + qualified-lead feedback in local `MARKET-PLAN-2027.md` (gitignored).
- [x] **Leads Sheet: added the "WhatsApp & Call Leads" tab (24 Dec)** with dropdowns (Channel, Business type, Product, Commercial?, Status, How they found us). Website Leads tab untouched. Finding: Website Leads has 35 rows since Sep and **all are Status "New", 34 "Pending"**. Sales hasn't been updating it. Only 5 rows in Dec, while the owner's chart shows 31 "Website" inquiries, so the chart is counted elsewhere. The owner is telling the team to log every lead in this one Sheet.
- [ ] **Owner to confirm** which searches the 4–5 good leads came from, before blocking the unclear groups: prefab, logistics/renting space, home-roof insulation.
- [ ] **30 Dec:** search terms 23–29 Dec; ask owner for the good/bad split of that week's leads.

## 2026-12-22 — GP§6: Bing Webmaster review: 19 titles cut to ≤70 chars, IndexNow ping script

**Source:** the owner's two Bing Webmaster exports dated 22 Dec (`FailingUrls`, `KeywordReport`, in Downloads, not in the repo).

- [x] **The 10 failing URLs are Bing's "title too long" rule (>70 chars).** The export doesn't name the rule, so it was found from the data: 9 of the 10 had titles of 71–83 chars. The 10th, `/services/cold-stores`, was 77 until 15 Dec (now 51), so Bing scanned it earlier. Description length, H1, alt text, canonical and lang don't separate failing from passing pages. Pages at exactly 70 aren't flagged.
- [x] **Every sitemap page over 70 rewritten (19, not just the 10 Bing has scanned so far).** Now 56–68 chars, brand suffix kept, Google's click-earning query kept at the front (GSC page×query, 22 Sep–20 Dec): *blast freezer price in pakistan* (7 clk), *sandwich panel price in pakistan* (now an exact phrase in the title), *cold storage business in pakistan*, *cold storage near me*, *pharmaceutical cold storage*. `og:title` unchanged. Max title on the site is now 70.
  - Overlap noted, not fixed: `/services/refrigeration-systems` ranks 5.5 for *ammonia glycol refrigeration system* (69 imp, 0 clk) while the dedicated ammonia-glycol page has 0 impressions. The dedicated page's title now leads with "Ammonia & Glycol Refrigeration Systems"; the refrigeration page keeps "Ammonia, Glycol" so nothing is lost while Google re-sorts. Re-check 12 Jan.
- [x] **`scripts/indexnow-ping.sh`.** The IndexNow key has been live since May, but nothing pinged it. Run after a deploy: `bash scripts/indexnow-ping.sh` (last commit) or `… <range>`; `--dry-run` prints only. Sends only URLs in `sitemap.xml`.
- [x] **IndexNow pinged for the 19 URLs on 2026-12-22 (HTTP 200, after `a0d4019` went live).** Next: re-export the Bing "title too long" report around 5 Jan. Expect 0 URLs.
- **Bing keyword report (what it says):** 490 queries, **779 impressions, 54 clicks (6.9% CTR)**; 99% of impressions are at positions 1–10. Bing's limit is search volume, not rank. Clicks come mostly from the engineering tools (A2L room size, refrigerant charge, 3D cold room, heat load) and the brand. Top impressions with 0 clicks: *insulated industrial doors* (21, pos 4.9), *refrigerant charge* (11, pos 7.5), *cold room price pakistan per square foot* (8, pos 2.5). Counts too small to act on one query.
- [x] **Bing Webmaster connected (Composio, site `https://www.izharfoster.com/`, which also reports the apex URLs).** What the API adds:
  - **IndexNow works:** 6 of 11 retitled pages that could be inspected were recrawled on 22 Dec, 15:33–15:48 UTC, minutes after the ping. The other 8 inspections were throttled by Bing.
  - **Site totals:** Jul 21–Sep 20 = 2,420 impressions / 60 clicks; Oct 21–Dec 20 = 3,703 / 39. Impressions +53%, clicks −35%. The loss is spread thin: A2L tool −6, cost guide −5, homepage −3. Bing is ~20 clicks a month in total, small next to Google.
  - **Index:** 124 URLs in June, 99 now (83 in the sitemap). Crawl-issues list is empty.
  - **Legacy WordPress URLs:** 35 still on record. 34 redirect to the right new page (two hops: trailing slash, then the mapping); `/0000/` is a 404 (junk). They've had **0 impressions since July**, so Bing has finished the migration. No action.
  - *insulated industrial doors* now ranks `/blog/insulated-industrial-doors-types-benefits-guide` (the old `/uncategorized/…` URL no longer shows).

## 2026-12-22 — GP§11: GSC + GA4 + Ads review, launch to 21 Dec

Full analysis: [PERFORMANCE-REPORT-2026-12.md](PERFORMANCE-REPORT-2026-12.md).

Organic is ~2× pre-launch: 12.9 clicks/day against ~6 on the old site, with a 22/day peak in Jun–Aug. CTR has halved (4.7% → 2.2%) and mobile position went 5.4 → 10.3. Ads cost per conversion: $2.18 (Sep), $3.65 (Oct), $6.48 (Nov), $6.21 (Dec). November's +72% spend bought −3% conversions. The 15–20 Dec work is too new to judge. Rankings jumped in the week of 14–20 Dec (`/services/cold-stores` 24.9 → 8.6), but untouched pages rose too.

- [ ] **Owner:** Cold store spent **$0 from 10 to 14 Dec**, right after a 9 Dec campaign edit from the Google Ads mobile app (owner's own login; there is no second manager). Another app edit followed on 17 Dec. Log manual app edits here so they can be read against the data. Claude's edits show as API changes (19–20 Dec).
- [ ] **Ads (needs owner OK):** Roof & General: add the exact headline "Insulated Roof Panels" (and "Roof Panel Price in Pakistan"). The keyword "insulated roof panels" is 47% of PIR spend ($507/30d, 109 conv), QS 5, below-average ad relevance, and no ad uses its exact words.
- [ ] **Contact form:** 27 submits and 13 `form_submit_invalid` in 90 days, so 1 attempt in 3 fails validation. Find the field (likely phone format) and loosen it.
- [ ] **GA4 UI:** make `lead_received` a key event; add a data filter for datacenter traffic (Boardman, Council Bluffs, Chicago, ~0 s, the source of the 15–18 Dec "Other" spike).
- [ ] **Measurement:** 75% of Ads conversions are taps, all valued at 1, and 2 of December's 179 were forms. Ask sales for a weekly count of new WhatsApp chats per line. Then plan the WhatsApp reference-code → gclid → offline import build (GTM-SETUP §A12).
- [ ] **Pharma:** "pharmaceutical cold room" at #2.2 with 0 clicks (38 impressions/28d); the page's average position went 5.7 → 13.8. Brief first: live SERP, then title/snippet.
- [ ] Prefab: 2,322 impressions/28d (17% of the site), and its organic visitors convert at 0.55 key events per session. Check that the prefab page links to the PIR roof and wall panels section. Build nothing new.
- [x] **Ads, applied 2026-12-22 (owner: "yes make all three changes")**, each validated first and read back:
  - (a) Paused the keyword "cold storage company in pakistan" in Cold store › Manufacturers (`adGroupCriteria/201675932303~958766736200`). It costs $6.37 per conversion over 90 days but $17.90 over 30; its search terms are people looking for a named cold storage to rent from (Taj, Ittefaq, Awami, Liberty Multan), not buyers. Undo: enable it.
  - (b) Paused `GADS_SEARCH_Brand_PK` (24648273969): 1 impression in 3 days, and brand searches cost $0 in the 30 days before it. "izhar foster" stays negative in the other campaigns. Undo: enable it.
  - (c) "Insulated Roof Panels" headline: added to Roof & General ad 822607903118 (14 → 15 headlines); in ad 821378818783 it replaces "BS EN 14509 Aged Lambda", the least shown (197 impressions in 90 days). Both still approved. Backup: `/mnt/files/izh/backup_roof_general_ads_2026-12-22.json` in the Composio workbench. Undo: swap the text back.
  - December now runs at Cold $14 + PIR $18 + Doors $3 = $35/day; the month ends at about $1,460 at most.
- [ ] **28 Dec:** Quality Score / ad relevance of "insulated roof panels" (was 5 / below average); Cold store conversions under the $5 target CPA (loosen to $8 if it is under 1 a day).
- [x] **1 Jan budgets: Cold $18, PIR $25, Doors $3, Brand paused (= $46/day, max ~$1,398)**, owner-approved 2026-12-22. Scheduled as a session-only job (e03bac14, 31 Dec 22:13 MST = 1 Jan 00:13 ET) in the 2026-12-22 session; it runs only if that session is still open. Fallback: two Google Ads automated rules (Tools → Bulk actions → Rules → Change budgets → "Set budget to", Once, 1 Jan 2027 12:00 AM), or set by hand. **Superseded 2026-12-30: cancelled, stay at $35/day.**
- Last 4 days (owner asked, 2026-12-22). Before = 15–18 Dec; after = 20–22 Dec (changes applied 19–20 Dec; 22 Dec partial). Account cost per conversion $8.30 → $6.05. Cold store $14.63 → $11.74. PIR $3.98 → $4.41. Conversions per day 9.3 → 4.8, because spend per day went $77 → $31 for the $1,500 cap. GA4 paid lead taps per paid session 16.1% → 15.7%. Forms: 1 in 8 days (18 Dec).
- [ ] Paid quote-button clicks per 100 visits halved after the 15 Dec redesign (7.9 → 4.1). Check the quote button's position on the PIR and cold-stores pages on mobile.
- [x] **Same leads for less budget, applied 2026-12-22** (owner: "work on optimization to reach same leads in less budget, you can do it"). Each validated first and read back.
  - Diagnosis (90 days): Cold store cost per click $0.45 (Oct) → $1.04 (Nov) → $1.46 (Dec) for about the same clicks (893 → 1,002 → 418 in 22 days); cost per conversion $2.49 → $6.83 → $11.33. Every Cold store keyword shows it ("cold storage cost" $2.24 → $5.88 → $9.20). Search partners stayed at $0.87–2.74 per conversion, converting 15.3% vs 15.9% on Google Search.
  - **Cold store bidding:** moved from the campaign's own tCPA $5 to portfolio strategy `biddingStrategies/12404276030` ("Cold store - MaxConv tCPA $5 - max CPC $1.00"): same $5 target plus a $1.00 max CPC (the API allows a CPC cap only on portfolio strategies). Undo: set the campaign back to standard Maximize Conversions, target CPA $5, and remove the portfolio.
  - **PIR search partners on** (2-week test). Undo: turn Search partners off on the campaign.
  - Jan goal: ~9 conversions/day on $46/day. PIR at $25/day ran $4.00–4.41 per conversion (~6/day); Cold store at $18/day needs ≤ $6 per conversion for the other ~3/day.
- [ ] **28 Dec review:** (a) Cold store avg CPC (was $1.06 on 19–22 Dec) and cost per conversion (was $11.74). If it gets under 1 conversion a day for 3 days running, raise the cap to $1.30. (b) PIR partners: share of PIR spend and cost per conversion against Google Search. Turn them off if they are above 20% of PIR spend and cost more per conversion than Search, or if sales see empty/one-word WhatsApp chats.
- **Real inquiries (owner's chart, to 18 Dec)** against Ads spend. Total inquiries: Jul 51 ($0), Aug 90 ($223, mostly bots), Sep 81 ($359), Oct 90 ($1,498), Nov 95 ($2,579), Dec 1–18 59 ($979). Per day: 2.7 (Sep), 2.9 (Oct), 3.2 (Nov), **3.3 (Dec 1–18, the best)**. Spend rose 7× from Sep to Nov for +14 inquiries a month. Google Ads conversions were 3–4× the total real inquiries from all sources (Nov: 398 vs 95).
  - [ ] Owner: what does "Website" count (36–58/month, against 7–13 GA4 form submits)? Can sales mark each inquiry's source (Google ad / Google search / other)? A weekly count would let budget changes be read in days.
  - [ ] Decision: hold January at the current $35/day instead of the scheduled $46/day, and watch real inquiries weekly.
- [x] **Ads vs organic overlap (owner: "make sure we don't compete with organic keywords"), 2026-12-22.** Pakistan, 90 days: $81 of ~$4,400 ad spend landed on searches where we rank organically ≤ #3.5; about half was already blocked. Added 10 exact negatives to the shared list "Izhar Negative keywords" (all campaigns; 59 → 69): pre fabricated structure, pre fab structure, fabricated structure, insulated sandwich panels, insulated sandwich panel roof, sandwich panel wall, puf panels, cold storage pakistan, cold stores, pharmaceutical cold room. Ads still run where organic is #4 or lower. Undo: remove them from the list.
- SEO checks, 2026-12-22 (Serper SERP pk, GSC inspection):
  - "cold storage" page 1 is now the 2026 film *Cold Storage* (IMDb, Wikipedia, Rotten Tomatoes, Prime Video) plus cloud-storage pages. The head term's drop is external; track "cold store", "cold storage in pakistan" and city terms instead.
  - We're #1 for "pir sandwich panel", "pir panel" and "pharmaceutical cold room" with no ads above us. Clicks are near 0 on small volumes (43–110 impressions in 90 days). Left alone: changing the PIR title would risk the price terms it wins.
  - Search split between two of our pages: EPS prices (blog vs PIR page), 4×8 sheet prices (PIR page vs panel-price tool), "cold storage business in pakistan" (cost guide vs how-to-start). The primary page leads in each.
  - `/services/cold-stores` re-crawled 20 Dec (Google has the 15–19 Dec version). `/services/pir-sandwich-panels` last crawled 16 Dec, so the 19 Dec sections aren't seen yet. `/sandwich-panels` is still unknown to Google.
  - [x] **Owner, Search Console → URL inspection → Request indexing:** `/sandwich-panels` and `/services/pir-sandwich-panels`. Requested 2026-12-22. Re-inspect around 28 Dec: `/sandwich-panels` indexed, and the PIR page's last crawl after 19 Dec.
- [x] Negative list checked: 35 of the 48 wasteful search terms (≥$3, no conversion, 30d) are blocked by the 19–20 Dec negatives. What's left is competitor names (intended) and on-topic terms.
- [x] Corrected: the "142 `form_start` → 5 submits" paid form leak below counted calculator inputs. Contact page alone: 298 starts → 27 submits in 90 days.

---

## 2026-12-21 — GP§6: "sandwich panel" head term: new guide page; brand SERP review

Live SERP (Serper, google.com.pk, 2026-12-21). **"sandwich panel" is an informational query:** Wikipedia, Designing Buildings, Tata Steel, ScienceDirect, two "how to choose" guides, Sika Pakistan, Balex's knowledge base and an image site. No Pakistani seller ranks, and our price-led PIR page doesn't appear. GSC 90d: 455 impressions, position 7.1, 3 clicks, nearly all on the PIR page. Every commercial variant already ranks:

| Search | Position |
|---|---|
| pir sandwich panel | #1 |
| sandwich panel price in pakistan | #2, behind maengineeringsolution.pk |
| sandwich panel manufacturers in pakistan | #3, behind KoldKraft and the cosapanel "9 manufacturers" list (we're in that list) |
| sandwich panels pakistan | #3 |
| sandwich panel lahore | #5 |

The gap is page type, not the PIR page.

- [x] **New `/sandwich-panels` guide** (`sandwich-panels.html`), written for the informational intent:
  - Answer-first definition and an original SVG cross-section with numbered parts.
  - How panels are made, and why the aged λ (BS EN 14509) matters.
  - Core table: PIR / PU (PUF) / EPS / rock wool, with λ, fire behaviour and best use.
  - Roof, wall, cold room and partition panels; thickness by temperature; sizes (4×8 = 2.97 m², ×32 sq ft per sheet, up to 50 ft).
  - Comparison with brick, concrete and plain sheet; pros and cons; a 6-step buying checklist.
  - A short 2026 price summary (cost-guide figures) linking to the PIR price list and calculator, so the PIR page keeps the price queries.
  - The local names buyers use (PUF panel, puff sheet, sandwich sheet, thermocol panel).
  - 8 FAQs; the visible text matches the FAQPage schema.
  - TechArticle schema with `about` → the Wikipedia sandwich-panel entity.
- [x] Links to it: the PIR page (`#what-is`), the PUF vs EPS vs PIR blog, the PIR thermal blog, the panel price tool, a card at the top of `/blog`, and llms.txt. Added to the sitemap manifest in `scripts/build-sitemap.sh` (sitemap.xml itself is rebuilt on deploy).
- [x] Checked at 375 and 1280 px: no overflow, no console errors, WhatsApp line rotation works.
- [x] Live (`e466340`), in the deployed sitemap; sitemap resubmitted in Search Console. URL inspection: "unknown to Google" (just published). **Owner: click "Request indexing" on `/sandwich-panels` in Search Console**; the API can't do that step.
- [x] Brand: `parentOrganization` on the homepage now carries Izhar Engineering's URL. `sameAs` was already complete (Maps, LinkedIn, Facebook, Instagram, YouTube).
- [ ] **Owner, brand SERP:**
  - "izhar foster" ranks #1 but Google shows **no knowledge panel**. Keep the Google Business Profile complete and verified, and consider a Wikidata item that cites the about page.
  - Google ranks a second Facebook page (`facebook.com/izharfosterrefrigeration`) that isn't in our `sameAs` (`izharfosterofficial`). Merge or retire one.
  - izharengineering.com ranks #3 for "izhar sandwich panel" with its own PU/PIR panel page. Ask the group web team to link it to `izharfoster.com/services/pir-sandwich-panels` instead of competing.
- [ ] Site consistency: the PIR page and the PUF vs EPS vs PIR blog disagree on EPS λ (0.034 vs 0.036), PU λ (0.024 vs 0.023) and lifespan (50+ vs 20–25+ years). The new guide uses ranges that fit both; pick one set and align.
- [ ] `_kr_scrape/verify-wa-split.mjs`: the last block waits for `a.lc-opt-wa` on the wizard. That live-chat panel no longer exists in `main.v2.js`, so the check times out. Every other check passes. Update or remove the block.
- [ ] **Re-check ~2027-01-21:** does `/sandwich-panels` rank for "sandwich panel" / "what is sandwich panel" / "types of sandwich panel", and does the PIR page hold #2 for "sandwich panel price in pakistan" (no cannibalisation)?

## 2026-12-20 — GP§14: Google Ads recommendations reviewed; ad copy, negatives

Owner, 2026-12-20: "review numbers and google ads is asking for too many recommendations … do what is recommended and bring us leads at low cost." Optimisation score 73.9% → 91.9%. December spend is about $1,074 of the $1,500 cap with 12 days left, so no budget can go up this month.

30 days: Cold store $1,299 / 112 conversions ($11.60 each), impression share 54% (31% lost to budget). PIR $1,197 / 210 ($5.70 each), impression share 33% (35% lost to budget, 31% to rank).

- [x] **9 ads rewritten** (Cold Room Doors, High-Speed & Industrial Doors, Door Price, CA & Specialist Doors, Business & Investment, Wall & PIR Panels, PIR Manufacturer, Cold Room Panels, Brand). Generic headlines ("Made in Lahore Since 1959", "Strip & Air Curtains Too") now say the searched term ("Walk-In Freezer Doors", "Gas Tight Doors", "Cold Room Sandwich Panels", "Fire Rated Sandwich Panels"). That is the "improve your ads" recommendation, done by hand rather than with Google's auto-generated text. All 9 approved; ad strength still recalculating. "Fireproof" left out on purpose: PIR is fire-rated, not fireproof. The Competitors ad stays as it is, because trademark rules keep competitor names out of ad text. Old text is backed up in the Ads workbench.
- [x] **9 negatives** added to the shared list (all 4 campaigns): ltr, litre, liter, peb, "rock wool", eximpo, [cold storage karachi], [cold storage contact number], [cold chain].
- [x] **Recommendations dismissed, with reasons:**
  - Search partners on PIR, Doors, Brand: kept to Cold store only. See the partner check below.
  - Display expansion ×2 and Performance Max: PMax was killed on 2026-08-17 for buying junk leads.
  - Broad keyword "cold room builders": its search terms were unrelated company names.
  - Extra ad for Roof & General: it already has an Excellent and a Good ad.
  - Cold store budget increase: the December cap is binding.
- [x] **Lead form assets** (2 recommendations): a form inside the ad. Worth it only if the leads land in the leads Sheet automatically (webhook). Otherwise they sit in Google Ads unread. **Switched on 2026-12-20 (owner: "yes switch it on")**: asset 450091268666 on Cold store + PIR, in Google review. Both recommendations dismissed as done.
  - [x] Webhook built and live: `api/ads-lead-form.js` (`9cd37ea`, key rotated `7653135`). It checks Google's key against a SHA-256 hash in the file, because the repo is public. It maps name, phone, city and "What do you need?" into the same signed Apps Script → Sheet path as the contact form (`clean()` is reused from `api/leads.js`). Source is `google / cpc`, the tool is `ads_lead_form`, and the gclid is kept for offline import. Local tests: 228 passing, the site form path included.
  - [x] Google accepts the form on this account (dry run passed): name, phone, city, "What do you need?" (Cold store / PIR sandwich panels / Refrigeration system / Insulated doors / Something else), "more qualified" intent, for Cold store + PIR.
  - [x] Live test: a simulated Google lead was saved to *Website Leads* (Apps Script confirmed). A re-send dedupes; a wrong key gets 403. **Delete the row named "TEST Lead Form"** (notes start "TEST lead sent from Google Ads").
  - [x] Leads land in the *Website Leads* tab ([GOOGLE-SHEETS-LEADS.md](GOOGLE-SHEETS-LEADS.md)). Filter on Source tool = `ads_lead_form`. Campaign reads "Ads: Cold store" or "Ads: PIR & PUF Panels"; Product is the "What do you need?" answer.
  - [x] Conversion action: Google records submits under "Old one" (id 7707455219, LEAD_FORM_SUBMIT). The API won't rename it. It is **secondary**: counted in All conversions, not used for bidding.
  - [ ] **2027-01-02:** review the lead-form rows in the Sheet. If most are real people who answer, make "Old one" primary so bidding learns from them. If they're junk, remove the asset from both campaigns.

**Second pass, same day** (owner: "get me most leads on cheapest ad cost"):
- [x] Budgets moved toward the cheaper leads, total unchanged at $36/day: Cold store $17 → $14, PIR $15 → $18. PIR costs $5.70 per conversion against Cold store's $11.60, and both lose about a third of impressions to budget. Undo: put them back at 17/15.
- [x] Jan 1 plan changed to match: Cold store $21, PIR $22, Doors $3, Brand $1 = $47/day (was 24/19). The session job was replaced.
- [x] Paused the broad keyword "cold storage cost in pakistan" (Cost & General): $63 for 1 conversion in 30 days. It matched renters and company names ("cold storage contact number", "potato cold storage near me", "indus cold storage"). "cold storage cost" (broad, $10.60 per conversion) still covers the real queries.
- [x] 5 phrase negatives on the shared list: "fridge", "milk chiller", "chiller for milk", "blood bank refrigerator", "pharmacy refrigerator". 90 days: $90 for 3 conversions, all appliance buyers. "near me" stays: $69 for 16 conversions.
- [x] Checked and left alone:
  - Devices: Cold store desktop costs $17.90 per conversion against $11 on mobile, and Smart Bidding already lowers desktop bids.
  - Age and gender: bands too small to exclude.
  - Cities: Karachi costs $12.50 per conversion against $8.80 in Lahore, but location bid adjustments are ignored under Maximize Conversions.
  - Hours: the 08:00–22:00 PKT schedule works, with no spend outside it in the last 7 days. Old night-time spend ran at roughly twice the daytime cost per conversion.
- [x] **Search partners check, Cold store, 30 days** (owner asked "search partner might be bad idea?"):
  - Partners: $99 (7.6% of the campaign), 220 clicks, 33 conversions = $3.00 each. 27 were WhatsApp taps, 5 phone taps, 1 form. 97% mobile.
  - Google Search: $1,201, 79 conversions = $15.20 each. 27 of those are in-ad WhatsApp chats, which partner sites can't show. Counting site taps only, Google Search costs $23 per tap against $3 on partners.
  - GA4: partner visitors stay 88 s against 186 s, and 66% are engaged against 76%. That is shorter visits, not bots. Bot traffic shows near-zero time and engagement.
  - Partner share of daily spend was 10–12% on Dec 18–19, under the new $5 target CPA. It is not climbing.
  - **Verdict: keep partners on for Cold store only.** A partner tap needs to be only about 1/8 as likely as a Google Search tap to become a real chat to pay its way. The worst case is about $100 a month.
- [ ] **2027-01-02 partner tripwire:** turn Search partners off on Cold store if their share of spend is above 20% for the week, or if sales see empty or one-word WhatsApp chats from new numbers. The lasting fix is the conversion-quality item below (values plus offline import), so bidding learns from real leads, not taps.

## 2026-12-19 — GP§6: cold room panels ranking fix

GSC, 16 months: "cold storage panels" 23 imp pos 4.0, "cold room panels" 8 imp pos 4.4, "cold store panels" 7 imp pos 6.3, "cold room panels manufacturer" 5 imp pos 1.2. All of these ranked on the **homepage**. The "price" variants ranked on the PIR page: "cold storage panels price" 8 imp pos 3.8, "cold room panel price" 3 imp pos 3.3. No page targeted the term, so Google split it between two URLs. Keyword Planner (PK) puts every variant at the 10/month floor. That is a long tail, not a head term, so this extends the PIR page rather than adding a thin new page.

- [x] **`services/pir-sandwich-panels.html` gets a `#cold-room-panels` section**, placed after the cold-store routing block:
  - Definition, naming cold storage and cold store panels as synonyms.
  - Thickness-by-temperature table: chiller 60–80, cold chiller 80–100, pharma 100, freezer 100–125, blast 150+ mm. These bands are the cold room design guide's own.
  - What makes a cold room panel different: cam-lock joints, freezer floor and frost heave, ceilings hung from steel past ~4 m, facings, 50 ft lengths.
  - A price line using the page's own 80/100 mm bands, linking to `#price` (new id) and `#price-by-city`.
  - Elsewhere on the page: a "Cold room panels" line in Panel types; FAQ 08 "How thick should cold room panels be?" (visible + FAQPage schema); meta description now says "wall, roof & cold room panels"; Service `dateModified` 2026-12-19. Title and H1 unchanged.
- [x] **Contextual links to `#cold-room-panels` (7):** walk-in-cold-rooms ("PIR cold room panels"), cold-stores (existing text "cold store panels"), cold-storage-near-me, metro-ravi case study, cold room design guide (`#walls`), cost guide (panel table note, to `#cold-room-panel-thickness`), 3D cold room builder.
- [ ] **Re-check GSC ~2027-01-16:** do the cold room/storage panel queries move from `/` to the PIR page, and does the PIR page hold pos ≤4?
- [x] **Panel prices aligned to the cost guide** (owner, 2026-12-19: "align PIR panel prices to cost guide"). See the next section.

## 2026-12-19 — GP§6: panel prices aligned to the cost guide

The cost guide is now canonical for panel prices as well as room prices (DECISIONS #7). Every panel-only price on the site now uses its `#panels` table (PIR 50 mm 4,500–7,500 · 75 mm 5,500–8,800 · 100 mm 6,500–10,500 · 125 mm 8,000–13,000 · 150 mm 9,500–15,500 PKR/m²) and its `#cities` premiums over Lahore.

- [x] **`services/pir-sandwich-panels.html`:**
  - Price table: the 5 cost-guide thicknesses with PKR/m² and PKR/sqft. It was 50/60/80/100/150 with 60 and 150 "project-priced". The three columns put the use under the thickness, because the 4-column version broke digits apart on phones.
  - City table: the cost guide's percentages (Punjab +1–3%, Karachi +3–5%, Islamabad/Rawalpindi +5–8%, Peshawar/Quetta +6–10%) replace the flat Rs 150/350/450 per m² freight; Karachi and Islamabad are separate rows now.
  - 4×8 sheet line: Rs 13,400–22,300 ex-works, 13,800–23,400 Karachi, 14,000–24,100 Islamabad/Rawalpindi.
  - Cold room price line; Service `offers` 4,500–15,500 (was 6,500–12,500). The meta description already said 4,500–15,500.
- [x] **Panel price calculator** (`js/tools/data-panel-prices.json`, `js/tools/panel-price.js`, `tools/panel-price.html`):
  - Base bands set to the cost guide. 60 and 80 mm are interpolated between neighbouring rows and flagged as such; 125 and 150 mm are now publishable.
  - Flat freight replaced by `city_premium_pct` (low % on min, high % on max); 6 zones, with Karachi split from Islamabad and coastal Sindh added. Old `karachi_islamabad` links map to Karachi.
  - EPS multiplier 0.60 → 0.67, which reproduces the guide's EPS column; PU stays at 0.85.
  - FAQ schema, method text, sources and the field hint rewritten. Script and JSON are loaded with `?v=20261219` so cached copies can't mix.
- [x] **Blogs:**
  - PUF vs EPS vs PIR: summary table, thickness table (all three cores from the guide), 4×8 sheet prices, and both FAQs (visible + schema).
  - How-to-start: core table and PIR thickness list.
  - PIR thermal primer: the 100 → 125 mm cost step is ~20–25% (was 15–20%, with a "18–24 month" payback). The EPS 100 → PIR 125 premium on 2,000 m³ is Rs 14–28 lakh at PKR 3,500–5,500/m² (was Rs 4–7 lakh); the 25-year saving it quotes (Rs 35–55 lakh) still exceeds it.
- [x] **Karachi page:** "125 vs 100 mm costs PKR 350–450/m² more, pays back in 2–3 years" replaced with "about PKR 1,500–2,500 per m² at our cost guide rates", with no payback figure.
- [x] **Styleguide sample table** updated to match.
- [x] **Checks:** `node _kr_scrape/verify-panel-prices.mjs` (needs :8090) passes 89/89. It covers every city and thickness in the calculator, the EPS check, the legacy link, the interpolation warnings, Service offers, JSON-LD parse, no old figures, and no overflow or JS errors at 375 and 1366 px on 6 pages.
- Not changed: the cost calculator's `panel_pkr_per_m2` (supply + install, already fitted to the guide's room totals). The cost guide's own text says "PIR's 10–15% premium over PU and 25–35% over EPS", but its table works out at ~12–18% and ~40–50%. That is a wording issue inside the canonical source, left for the owner.

## 2026-12-19 — GP§6: blast freezer ranking fix

Diagnosis (GSC): `/services/blast-freezers` is climbing on its own. Mobile `blast freezer price in pakistan` went #7.1 (Sep) → #2.1 (Dec), and `blast freezer` #6.7 (Oct) → #3.8 (Dec). But the head term `blast freezer` (142 imp/90d, **0 clicks**) is split between the service page and the blog guide (#5.7). The blog guide had no body link to the service page, and only 7 pages linked it in body copy (73 anchors were the footer's "Blast Freezers"). Biggest informational gap: `how cold is a blast freezer` (100 imp, blog #27).

- [x] `services/blast-freezers.html`: `#price` opens with an answer-first price summary (the page's own published bands, no new figures); "built to order" line for `for sale` queries; meta description now leads with price. Title and H1 unchanged, since the page is rising.
- [x] Blog guide: `#how-cold` "How cold is a blast freezer?" (−35 to −40 °C air, 3–8 m/s, −18 °C core in 4–8 h, vs a normal freezer). Plus 3 links to the service page: answer, conclusion and related reading.
- [x] 12 more contextual links: cost guide, start-a-business guide, export, demand, doors and refrigeration posts; Karachi and Lahore pages; Connect Logistics and Iceland case studies; refrigeration and PIR service pages.
- [x] **Price conflict resolved** (owner, 2026-12-19: "use the cost guide prices on all three pages"). Service page and blog guide now quote the cost guide's PKR 35,000–55,000 per m³ turnkey (panels, refrigeration, doors, installation; before civil works), with worked examples by room volume (rate × volume, nothing new). IQF tunnels, IQF spirals and plate freezers say "quoted per project", since the cost guide has no figure for them. Blog's "+30–50% for ammonia" dropped for the same reason. Price lead, table, meta description and all three FAQ copies (visible, details, FAQPage schema) updated on each page.
- [x] **Lahore page aligned to the cost guide** (owner, 2026-12-19). Price FAQ (visible + FAQPage schema) now gives PKR 18,000–28,000/m³ chiller and 25,000–38,000/m³ freezer turnkey before civil works, with examples: 200 m³ chiller PKR 3.6–5.6 m, 1,000 m³ chiller 18–28 m (freezer 25–38 m), 5,000 m³ chilled warehouse 90–140 m. "Lahore projects price 8–15% better" replaced with the cost guide's panel premiums: Karachi +3–5%, Islamabad/Rawalpindi +5–8%, flattening on bulk orders.
- [x] **Karachi and Islamabad pages aligned to the cost guide** (owner, 2026-12-19). Their cost FAQ (visible + FAQPage schema) now uses the same per-m³ rates and examples as Lahore. City differences come from the cost guide's panel premiums: Karachi +3–5% (was "5–12% higher than Lahore"), Islamabad/Rawalpindi +5–8% (was "close to Lahore"), flattening on bulk orders. Islamabad also gives the cost guide's pharma rate (PKR 28,000–42,000/m³). The Karachi delivery FAQ and two near-me mentions said transport adds "PKR 80–150/m²", which contradicted the PIR page's Rs 350/m² freight; all now say 3–5% (Karachi) / 5–8% (Islamabad) on panel prices.
- [ ] Re-check GSC around 2027-01-16: which page ranks for `blast freezer`, and `how cold is a blast freezer` position.

---

## 2026-12-19 — GP§13: after-hours calls go to WhatsApp; official WhatsApp logo; mobile bar copy

Owner brief: calls outside Pakistani office hours aren't picked up, so ask for WhatsApp then. WhatsApp itself is answered instantly at any hour. Use the real WhatsApp logo, and make the mobile CTA copy convert.

- [x] `window.IzharHours` in `js/main.v2.js`: Mon–Fri 09–18, Sat 09–13 PKT (matches the `openingHoursSpecification`). Test switch `?hours=open|closed`.
- [x] **Mobile bar.** In hours: "Chat on WhatsApp / Engineers online" · "Call now" · "Get quote". After hours: Call removed, WhatsApp widened to "WhatsApp us now / Instant reply, day or night".
- [x] **After-hours call sheet.** Any `tel:` tap (170+ links) opens "Our phones are off. WhatsApp isn't." with a WhatsApp button first and "Call anyway" as a small link. The intercepted tap no longer logs `phone_click`, so unanswered night calls stop counting as Ads CONTACT conversions. New event `call_after_hours` (EVENTS.md §3).
- [x] **Official WhatsApp glyph everywhere** (`WA_LOGO`): mobile bar, in-article cards, calculator buttons, closing banners, 60+ static "WhatsApp our team" buttons, desktop pill (now green with the logo). Removed the "WA" text link printed under the footer on 83 pages, and the hand-drawn icon.
- [x] **Google Ads:** the account-level call asset (042-35383543), shown on every campaign 24/7, is now scheduled Mon–Fri 00:00–08:00 and Sat 00:00–03:00 account time (New York), i.e. 10:00–18:00 / 10:00–13:00 PKT in winter and 09:00–17:00 / 09:00–12:00 in summer. It stays inside office hours through the US DST switch. Rollback: clear `call_asset.ad_schedule_targets` on asset 402543125006.
- [x] Cache versions bumped to `?v=20261219wa` (main.v2.js is served `immutable`).
- [x] Tests: `verify-ads-tracking.mjs` all 50 checks pass, with 3 new after-hours checks; tracking pins `?hours=open` so it passes at any time of day. `verify-door-price.mjs` 66/66. `verify-wa-split.mjs` hits the same live-chat timeout before and after this change (open item above).
- [ ] Owner: set the same hours on the Google Business Profile, so the map-pack "Call" button matches.

---

## 2026-12-19 — GP§6: PIR sandwich panel ranking fix

Diagnosis (GSC): the price terms are healthy (`sandwich panel price in pakistan` #2.4, `puf panel price` #1.5, `pir sandwich panel` #1.9). Three gaps:
1. **Head term `sandwich panel`** (457 imp/90d, 3 clicks): desktop #1.6–3.4 in Jun–Aug, #7.4 in Dec; mobile 6.3 → 8.5. The title was already price-led in Jun–Aug, so the title is not the cause. The page never said what a sandwich panel is.
2. **Manufacturer terms lost:** `sandwich panel manufacturers in lahore` (253 imp/16 mo) and `… in pakistan` (203) ranked about #5 on the legacy `/pir-panels/` URL, whose H2 said "Sandwich Panels Manufactures". They have had no impressions since October; the new page never inherited them.
3. **City price terms #6–9**, split between `/tools/panel-price` and the PIR page: Karachi (190 imp), Islamabad (179), Rawalpindi (127 + 141 for 4x8). No page gave a delivered price for those cities.

- [x] `services/pir-sandwich-panels.html`: new `#what-is` ("What is a sandwich panel?"), `#price-by-city` (delivered PKR/m² for Lahore, Punjab, Karachi/Islamabad/Rawalpindi, KPK/Balochistan = page bands + the calculator's own freight rates; per-4×8-sheet figures), `#manufacturers` ("Sandwich panel manufacturers in Pakistan: what to check", 5 questions, site facts only). Title and H1 unchanged.
- [x] Contextual links to the PIR page from 15 pages: homepage since-strip, Lahore ("sandwich panel manufacturer in Lahore"), Karachi and Islamabad (city price anchors → `#price-by-city`), prefab, CA stores, panel price tool, and 8 case studies. Before: 73 of ~100 anchors were the footer's "PIR Sandwich Panels".
- [ ] Re-check GSC around 2027-01-16: `sandwich panel` desktop/mobile position, whether manufacturer queries return, city price terms.

---

## 2026-12-19 — GP§6: "cold store manufacturers in pakistan" ranking fix

Diagnosis (GSC, 16 months): Google ranks the **homepage** for this query (617 imp, avg #5.6; mobile #3.1 in Nov, #8.0 in Dec, which lines up with the December core update, before the Dec 15 changes). `/services/cold-stores` has never ranked for it (29 imp, #46.7) even after the Dec 15 retitle, because 78 of 79 internal anchors to it said "Industrial & Commercial Cold Stores" and none said "manufacturer". Competitor pages are thin (KoldKraft homepage 650 words, Kooltech 313, Koldware 827), so relevance signals, not content depth, are the gap.

- [x] **Internal links with descriptive anchors, 18 pages** (Step 2 of the Dec 15 plan). One natural sentence each, anchors varied: homepage since-strip, Lahore/Karachi/Islamabad/near-me city pages, solutions, industries, projects, pharma, refrigeration, walk-in rooms, two cold-storage blog posts, and 5 case studies (Connect Logistics, Emirates, Iceland, Sharaf, TCCEC).
- [x] Homepage hero sub now opens "Cold storage in Pakistan, …" (exact phrase once, per Step 2).
- [x] **`GP§6 #20` done:** `services/cold-stores.html` gains "What to ask any cold store manufacturer in Pakistan" (`#choosing`), an answer-first paragraph plus 5 buyer questions using site facts only.
- [ ] **Owner — map pack** (shown on 10 of 14 mobile searches; we appear in 1): GBP primary category "Refrigeration equipment supplier" or "Cold storage facility" checked against KoldKraft's; ask recent clients for reviews (21 vs KoldKraft's ~100).
- [ ] **Owner — citations:** list the business on the main Pakistani B2B directories with exactly the same name, address and phone as GBP.
- [ ] Re-check GSC around 2027-01-16: which URL ranks for the query, and mobile position. Expect 2–4 weeks for re-crawl; a switch from homepage to the service page may dip briefly first.

---

## 2026-12-19 — GP§14: door size & price calculator; Ads cut to the USD 1,500 cap; doors campaign built paused

Review + changes: `ADS-DOORS-2026-12.md`. Ads plan: ADS-PLAN §B8 (cap) and §B13 (doors).

- [x] Ads, live: Cold store $30 → $17/day with a $5 target CPA; PIR $20 → $15/day. 85 new negatives (318 total); shared negative list attached to both campaigns (it was attached to none). Undo values are in the report.
- [x] Ads: "Cold Room Doors" sitelink added to the Cold store campaign (free door exposure on paid traffic).
- [x] Ads: `GADS_SEARCH_Doors_PK` built **PAUSED**: $3/day ($200/month cap), Maximize Clicks with a $0.80 max CPC, 3 ad groups, 41 exact/phrase keywords, 60 negatives, ads in review.
- [x] `tools/door-price.html` + `js/tools/door-price.js` + `js/tools/data-door-prices.json`: door size from traffic, five door/curtain options with PKR price ±20%, door-loss energy (ASHRAE Ch. 24) and 10-year cost. Tool card on `/tools`, links from both door blog posts, `llms.txt`.
- [x] `services/insulated-doors.html`: sizes & prices table, thickness and curtain tables, calculator + WhatsApp buttons in the hero (both on the first phone screen), forklift-clearance FAQ, FAQ schema rebuilt.
- [x] Events `door_estimated` / `door_lead` documented in EVENTS.md §8.2. Not key events.
- [x] `node _kr_scrape/verify-door-price.mjs`: 66/66 passing. `verify-ads-tracking.mjs` passes.
- [x] **Owner (gate before deploy):** door option prices confirmed 2026-12-19: (heated frame Rs 12k/m, motor Rs 350k, vision panel Rs 45k, stainless +18%, gas-tight +15%, strip Rs 9k/m², air curtain Rs 120k + Rs 90k/m). These are estimates on top of the base door prices already in the cost calculator.
- [x] Deployed `82bb915`. Door Price ads → `/tools/door-price`; doors sitelink now says "Sizes and PKR prices"; "Door Price Calculator" sitelink on Cold store + Doors; **doors campaign enabled** at $3/day.
- [x] Door keyword research (Keyword Planner, 3,533 ideas): added 70 cold room/CA door keywords, a **CA & Specialist Doors** ad group (gas-tight, CA, ripening, hermetic), Zamtas, and 47 house/shop/AC-curtain negatives. 115 keywords in total, all exact or phrase.
- [x] Own-ranking check: the big #1–3 PIR terms already get no ad impressions. Only $29.64 of $2,309 (90 days) leaked onto top-3 terms. 4 exact negatives added where we rank and the ad converts nothing.
- [x] Competitors ad group in Cold store: KoldKraft, Cold Craft, MA Engineering, Koldware, Kooltech, Coldmax, Sultani, with a comparison ad that never names them.
- [ ] SEO competitor fight, GP§6: "cold store manufacturers in pakistan" fell from #3.9 to #8.3 on mobile, behind KoldKraft, Kooltech and Koldware. Then sandwich panel (#7.1), blast freezer (#6), cold store (#6.1), cold storage lahore (#7.7), sandwich panel price in rawalpindi/islamabad (#9.4/#7.0).
- [x] Cold store ad pointing at the cost-guide blog paused: $17.70 per conversion against $8.65 for the ad landing on /services/cold-stores (30 days).
- [x] **PIR restructured** (same day, owner-approved): 6 ad groups. Roof & General keeps "insulated roof panels" ($1,639 / 377 conv in 90 days) and both existing ads. New groups: Panel Prices (→ `/tools/panel-price`), Cold Room Panels, Wall & PIR Panels, PUF Panels, Manufacturer, each with a matching ad. 23 keywords moved and paused in the old group, 13 added. Undo: re-enable the 23 paused keywords in Roof & General and pause the 5 new groups.
- [x] **Brand campaign** `GADS_SEARCH_Brand_PK` (id 24648273969): $1/day, target 95% absolute-top impression share with a $0.50 CPC cap, 18 "izhar foster" keywords, pinned "Official Site" headline. "izhar foster" added as a negative in the other 3 campaigns. "izhar engineering" / "izhar group" deliberately not targeted: those searchers want izhar.com or other group businesses.
- [x] **Cold store restructured** (same day, owner-approved): 6 ad groups. Cost & General keeps "cold storage cost" ($661 / 156 conv in 90 days) and the proven ad. New groups: Cold Room Prices (→ `/services/walk-in-cold-rooms`), Refrigeration Machines (→ `/services/refrigeration-systems`), Business & Investment, Manufacturers (→ `/services/cold-stores`), plus Competitors. No routing negatives on Cost & General: its machine/maker/room search terms convert at $1.30–2.90, cheaper than the dedicated keywords. 14 keywords moved and paused, 20 added. Undo: re-enable the 14 paused keywords in Cost & General and pause the 4 new groups.
- [x] ~~**Biggest remaining lever, Quality Score:** both campaigns are one ad group each, all broad match. $396 of 30-day spend sits on QS 3 keywords ("cold storage machine price", "cold storage business in pakistan", "sandwich panel roof price") with below-average ad relevance. Split into themed ad groups (PIR: roof / wall & cold room / price; Cold store: cost & price / business & investment / machines → refrigeration page / manufacturers), each with matching headlines and landing pages. Do one campaign at a time, PIR first.~~ PIR done; see above.
- [ ] **Conversion quality:** bidding optimises toward taps (WhatsApp 197 + phone 38) and in-ad WhatsApp messages (97); real forms/quotes are 8 a month. Next steps: give each conversion a value (quote/form > message > tap), then offline import of qualified leads (GTM-SETUP §A12). Calls from the ads' call button (CONTACT, Google-hosted) are not biddable today.
- [x] Brand defense: done, `GADS_SEARCH_Brand_PK` (see above).
- [ ] 2027-01-02: first doors search-term review; check the Competitors ad group's cost per conversion (keep it if under $8).
- [ ] **2027-01-01:** budgets Cold $24 · PIR $19 · Doors $3 · Brand $1 ($47/day, at most about $1,429 a month). A session-only scheduled job will try at Dec 31 22:13 MST (= Jan 1 00:13 ET). If Claude isn't running then, do it by hand or with a Google Ads automated rule.
- [ ] **2027-01-02:** check the cold store campaign under the $5 target CPA. If conversions fell more than 30%, loosen it to $7.
- [ ] Paid form leak: 142 `form_start` → 5 `form_submit` in 30 days. Shorten the form or lead with WhatsApp on paid landings. *(2026-12-22: `form_start` also fires on calculator inputs, so this overstates the leak. The real gap is validation: see the 2026-12-22 entry.)*

## 2026-12-15 — Redesign and lead-flow changes live

- [x] Brand-blue redesign, single WhatsApp button and confirmed-save contact form published with today's pricing work. Notes: `CONVERSION-REDESIGN-2026-12.md`, `COMPONENT-AUDIT-2026-12.md`, `LEAD-FLOW-REVIEW-2026-12.md`. To undo only the redesign: `git revert -m 1 <merge commit>`.
- [ ] Send one real test enquiry from `/contact` and check it reaches the Sheet. The suites mock the backend.
- [x] Tablet header fixed: the quote button ran off the right edge from 721 to about 810px. The phone menu now covers up to 860px (`css/refinement.css` and `js/main.v2.js` share that number). Also fixed on phones: opening the menu after scrolling hid the close button.
- [x] Homepage H1 has its search wording back: "Industrial & commercial cold stores built around your business." The redesign had shortened it to "Cold storage built around your business."
- [ ] `_kr_scrape/verify-wa-split.mjs` still expects the removed chat widget and crashes there; update sections 3 and 3b.

## 2026-12-15 — GP§6: cold storage ranking review; sitemap build fixed

Full analysis: [SEO-COLD-STORAGE-2026-12.md](SEO-COLD-STORAGE-2026-12.md). Pakistan cold storage clicks 32 → 14 (28 days, peak vs now) on flat impressions. Live position is #4 for both "manufacturers" terms, behind KoldKraft and Kooltech, although our link profile is stronger than theirs.

- [x] **Live sitemap was missing 20 pages.** `scripts/build-sitemap.sh` runs on every deploy and overwrote the hand-edited `sitemap.xml` from an old list. Pages added (61 → 81 URLs), and unlisted pages are now appended automatically. **Do not hand-edit `sitemap.xml`.**
- [x] **`/services/cold-stores` says what it is again** (owner approved 2026-12-15). Title `Cold Store Manufacturers in Pakistan | Izhar Foster`, matching H1, description, OG title and `Service` schema; label changed from "Industrial & Commercial Refrigeration" to **"Industrial & Commercial Cold Stores"** in 85 places plus 4 inline links. After the 16 Aug rename, organic visits to the page had gone 13 → 0 while paid went 85 → 377. Reverses the naming decision recorded under 2026-08-16.
- [x] Business guide had **zero internal links** at 1,050 impressions a month; now linked from 11 pages, including a card on the blog index.
- [ ] Near-me page body links 2 → 8. The cost guide and the PUF vs EPS vs PIR guide also have no card on the blog index.
- [x] Sitemap resubmitted to Search Console 2026-12-15 (accepted, 81 URLs).
- [x] **`/services/cold-stores` deepened and live.** 2026 price table, 9 named projects by sector, a six-step build process, 12 FAQs (5 new or rewritten, copy and schema), lead time 6–24 weeks by size.
- [x] **Build prices standardised on the cost guide** (owner confirmed 2026-12-15): chiller PKR 18,000–28,000, freezer 25,000–38,000, blast 35,000–55,000, pharma 28,000–42,000, CA 45,000–80,000 per m³, before civil works. Corrected in the business guide and the demand-rising blog. The business guide's payback table was also wrong (18.8 crore ÷ 1.6 crore a year is about 12 years, not 5–6); it is now 9.5 crore and about 6 years.
- [x] `blog/puf-vs-eps-vs-pir-sandwich-panels-pakistan.html` project prices corrected to the cost guide too (owner OK 2026-12-15).
- [x] Cost calculator FAQ #1 now gives the cost guide's rates and says why the calculator's own estimate is higher (owner OK 2026-12-15).
- [x] **Calculator refrigeration prices match the cost guide** (owner OK 2026-12-15). Now PKR 4.5 lakh per plant plus PKR 130,000 per HP for CDU, 161,000 rack, 225,000 ammonia-glycol, 203,000 ammonia DX; CA equipment extra 340,000 per HP so CA totals stay put. Opening estimate (1,000 m³ chiller) went from PKR 3.6–5.4 crore to 2.4–3.5 crore. **`cost_estimated` / `cost_lead` values in GA4 drop from this date**, so don't read that as smaller deals.
- [ ] Owner to confirm the rack and ammonia rates: the guide doesn't price them separately, so they keep their old percentage above CDU.
- [ ] Small rooms disagree: a 100 m³ chiller is PKR 47–70 lakh in the calculator, but the cold stores page and three others say PKR 8–15 million for 50–200 m³. Owner to say which is right.
- When rates in `js/tools/data-pricing.json` change, bump the `?v=` on its fetch in `js/tools/cost-calculator.js` and on the script tag in `tools/cost-calculator.html`.
- [ ] Calculator FAQ #2 says about 29% is added for engineering and margin; the tool adds 17%, then 18% margin (about 38% in total). Owner to decide the wording.
- [ ] Rent: the guides say PKR 6–12 per kg per month chilled and a 4–6 year payback, but the business guide's model needs PKR 4 to reach about 6 years. At PKR 6 it pays back in about 3. Owner to confirm real rents.
- [ ] **Owner:** Google reviews (21 vs KoldKraft's 100); two-week exact-negative test on cold storage cost terms.
- [ ] Re-pull around 2027-01-12, or two weeks after the December core update finishes.

---

## 2026-10-18 — GP§6: organic drop diagnosed — mostly our own ads; titles/H1 fixed

Full analysis: [SEO-ORGANIC-DROP-2026-10.md](SEO-ORGANIC-DROP-2026-10.md). Organic clicks −51% (669 → 328, 4 wks against peak); position steady; all key pages indexed.

- [x] **Cause 1, about 60%: paid cannibalisation.** The PIR & PUF Panels campaign (from wk 34) sits above our own #1–4 organic listings. PIR organic 72 → 13 sessions/wk, paid 0 → 236. "sandwich panel price" CTR 14–16% → 3–4% at an unchanged position. Total lead taps are up ~7× (111/wk in wk 42).
- [x] **Cause 2, about 20%: broad terms slipped to page 2** (cold storage, cold store, sandwich panel(s), puf insulated sheet price). PIR title now `PIR (PUF) Sandwich Panel Price in Pakistan 2026 | Izhar Foster`; H1 now contains "sandwich panels"; homepage title restored to `Cold Storage & PIR Sandwich Panels in Pakistan | Izhar Foster`.
- [x] Causes 3–4 (brand demand −35%, deprioritised prefab) recorded; no action.
- [ ] **Owner (Google Ads UI):** two-week holdout, with exact negatives on the six terms where we rank #1–4 (list in the report). Compare organic + paid `lead_intent` for the PIR page. (Wk-42 paid spike = intended budget increase, confirmed 2026-10-18; paid lead taps ~49 → 91/wk.)
- [ ] Re-pull around 2026-11-08.

---

## 2026-09-24 — GP§13: contact form saves to a Google Sheet; WhatsApp always beside it; calculator double-counts removed

- [x] **Lead inbox:** `contact.html` → `js/contact-lead.js` → `/api/leads` (`api/leads.js`, HMAC-signed) → Apps Script (`integrations/google-sheets/Code.gs`) → private *Website Leads* tab. The row includes the full click ID for offline import. Setup: [GOOGLE-SHEETS-LEADS.md](GOOGLE-SHEETS-LEADS.md). Built from the other agent's draft; finished, tested, documented.
- [x] **"Request a callback" and a full-size green "WhatsApp now" side by side**, always. WhatsApp carries whatever has been typed, plus the lead ref after a save.
- [x] **No lead is lost if saving fails** (including now, before the Sheet is wired). The form opens WhatsApp with the details filled in and promotes the green button.
- [x] `generate_lead` fires only after the Sheet confirms. Enhanced Conversions `user_data` restored (the draft had dropped it). Transaction ID = lead UUID. `form_submit` is kept for the GA4 funnel. New `lead_received`.
- [x] **Calculator double-counting removed:** the cost calculator and ROI calculator fired their own `lead_intent` on top of track.js, so one WhatsApp tap counted as 2 Ads conversions, and "Request a quote" navigation counted as a lead. They now emit `cost_lead` / `roi_whatsapp_click` for reporting only.
- [x] Suites updated to the new contract: verify-ads-tracking 47/47 (mocks a confirmed save), verify-wa-split 38/38 (covers the fallback).
- [x] Vercel env vars `LEAD_SHEETS_WEBHOOK_URL` + `LEAD_SHEETS_SECRET` set (Production, via CLI). Web app is public (returns `{"ok":false}` to unsigned requests).
- [x] **Sheet connected and verified 2026-09-24.** Web app `AKfycby_aOw6…/exec` (a second deployment; the first URL still serves old code, so ignore it). Live contact form → row saved → `generate_lead` + `lead_received`. Three "TEST — delete me" rows were written during verification.
- [ ] GA4: mark `lead_received` as a key event.
- [x] **Skip-to-WhatsApp on the 5-step concept wizard**, on every step, carrying the answers so far (`wizard_skip_whatsapp`). The wizard hides the mobile bar, so it had no way out.
- [x] **Every "Request quote"/"Get quote" lands on the form** (`contact#quote`, 78 header links + mobile bar + legacy chat), not ~2,200px above it on mobile.
- [x] **Sticky contact nudge** on every page except contact/wizard/ROI/privacy (`buildNudge` in main.v2.js). Copy by page type (guide/tool/service/other). Shows at 35% scroll or first calculator input; dismissible per session. Desktop: bottom bar clear of the FAB. Mobile: strip above `.mact`; skipped on mobile calculators, whose sheet already has WhatsApp. Events `nudge_view` / `nudge_dismiss`.

---

## 2026-09-23 — GP§13: desktop WhatsApp goes to WhatsApp; calculator + header leaks fixed

Full data and reasoning: [PERFORMANCE-REPORT-2026-09.md](PERFORMANCE-REPORT-2026-09.md) (28d GSC + GA4, 26 Aug – 22 Sep).

- [x] **Ads "−72% conversions" diagnosed.** The previous period was PMax "Campaign #1" bot traffic (20.8k sessions, 22.3k key events), which ended 18 Aug. The 118 current conversions match GA4 paid `lead_intent` (117): about $2.28 per real lead tap.
- [x] **Desktop green WhatsApp FAB → direct `wa.me`** with the page subject. It used to open the bot: 22 opens → 0 briefs. The bot (pill) now lists WhatsApp first and no longer asks for a phone number. `js/chat-widget.js`
- [x] **WhatsApp button in the mobile calculator result sheet**, mirroring the tool's `#cta-wa`/`#wib-wa` (it carries the estimate). The sheet hides `.mact`, so calculator pages had no WhatsApp in view. `js/main.v2.js`
- [x] **Header CTA clipped at ≤1440 px** (off-screen entirely at 1024). Links tightened; landline hidden below 1400.
- [x] `#job-open` / `#job-save` hidden ≤720 px.
- [x] `?v=20260923` on `style.v2.css`, `main.v2.js`, `chat-widget.js` (85 pages). **`main.v2.js` is served immutable for 1 year by `vercel.json` — bump its `?v=` on every change, same as the CSS.**
- [ ] UI-only: remove PMax Campaign #1; Search Partners/Display off; GA4 key events → `lead_intent` + `generate_lead` only; Ads API access for 326-413-6797.
- [ ] Test: bid down/pause exact "sandwich panel price" terms for 2 weeks. The PIR & PUF Search campaign (100→425 sessions) looks like it is taking clicks from organic (PIR page 224→116 clicks at pos ~4).

---

## 2026-09-02 — GP§14: 3D cold room configurator, cold room guide, logo repair

- [x] **`js/tools/walkin-builder-3d.js` + `css/walkin-builder.css`** — live 3D configurator on `/tools/walkin-builder`, matching the visual layer on `fostercoolers.us/quote-builder` (which runs Three.js) but **without WebGL**. Assembled / cutaway / exploded modes, an eight-stage **build animation** their tool does not have, drag-to-orbit, and a panel schedule. 35 faces, zero dependencies.
- [x] **CSS 3D, not `model-viewer`.** The repo already has `IzharViz` (procedural glTF → base64 → Blob URL per change). Rejected for this: it re-encodes on every keystroke, which stutters on mid-range Android, and model-viewer + three.js is ~300 KB before first paint. CSS transforms update in-frame, keep labels as DOM text, and make the assembly sequence a class toggle.
- [x] **Cutaway falls out of `backface-visibility`.** Every wall is built as two skins — outer facing out, inner facing in. Hiding the outer skins leaves each wall facing into the room, so the two nearest the camera cull themselves as you orbit. No per-frame visibility maths.
- [x] **Viewer lives in `.calc-form`, not `.calc-aside`.** `style.v2.css` sets `.calc-aside{display:none}` at ≤720px and `main.v2.js` lifts only `.calc-result` into the bottom sheet — a viewer in the aside would vanish on phones. Sticky in both layouts.

### Three pre-existing defects found and fixed on that page

- [x] **Methodology block was the A2L calculator's text** — "The A2L minimum room area calculator determines the smallest floor area…" on the walk-in builder. Exactly the clone hazard CLAUDE.md §C warns about; the visible copy above it looked right, which is why it survived review. Rewritten to the actual ASHRAE Ch. 24 method.
- [x] **Print PDF produced an empty report.** `buildPDF()` returned `{title, subtitle, rows, note}`; `generatePDF()` in `_shared.js` consumes `{sections, math, sources}`. Everything was silently dropped — and because `sources` was empty, `appendMethodologyPanel()` bailed, so the Methodology & citations panel never injected either. Both now work.
- [x] **Mobile had no CTA at all.** With `.calc-aside` hidden, the "Send this spec to engineering" and WhatsApp buttons never rendered on a phone. Added a mobile-only CTA inside the form, mirroring both hrefs (WhatsApp via `Izhar.whatsappUrl`, so line routing holds).

### Logo and colour

- [x] **`images/logo.svg` was a 191 KB SVG wrapper around a base64 PNG** — not a vector at all, on 81 pages. Re-encoded the embedded PNG to a 32-colour palette at unchanged 680×160: **191,347 → 14,503 bytes (−92.4%)**, visually identical. Filename kept, so no HTML changed. Note for future work: there is still no true vector logo in the repo; `logo-light.svg` is a *different* design (460×130, different tagline), not a colour variant.
- [x] **Logo was invisible on the mobile tool header.** At ≤720px `body.has-dark-header` turns the header navy and recolours the hamburger, phone and CTA — but not the logo, which is a solid brand-blue plaque. Added `filter: brightness(0) invert(1)`, which flattens the plaque to white and lets the navy read through the knockout lettering. Verified by render.
- [x] **`--brand-500` corrected `#084296` → `#084595`**, sampled from the logo. Three different blues were in circulation (`#2160A8` in memory, `#084595` in DAILY-TASKS, `#084296` in the token). `#084595` is the real one.

### Layout rebuilt — the model and the controls now share the screen

- [x] **Reported: "content is scrolling behind the 3D model".** Reproduced and it
  was worse than a z-index issue. The viewer was `position: sticky` inside the
  form, so the form slid underneath a 447px block; with the 64px header and the
  fixed `.mact` bar the usable form area on a 390×844 phone was about 200px and
  fields were sliced at the boundary.
- [x] **Sticky removed entirely.** `.wib-app` is now a bounded grid — two columns
  on desktop (model left, controls right), stacked on mobile (model top,
  controls below). The panes are siblings, so neither can overlap the other and
  the only thing that scrolls is the step pane inside its own box.
- [x] **Four-step panel** (Temp / Size / Options / Result) with a persistent
  action bar carrying the live kW and Back/Next, so the headline number never
  leaves the screen. Options and Result panes go two-column on mobile.
- [x] **`.calc-result` dropped from this page**, which stops `wireCalcResultSheet`
  in `main.v2.js` building the bottom sheet — the shell's own bar replaces it,
  and the duplicated kW readout is gone.
- [x] **Reserved room for `.mact`** (66px, fixed, ≤720px). Without it the shell's
  action bar sat underneath the site's WhatsApp/Call/Get-quote bar.
- [x] **Model roughly doubled on mobile** (~100px → ~164px tall). The mode row
  stays in flow so it never covers the model; the build-stage row is reduced to
  a progress line plus a counter pinned to the top edge.

Three bugs found while doing it: a `.wib-pane[data-wib-pane="2"]{display:grid}`
rule outranked `.wib-pane[hidden]{display:none}` (same specificity, later in the
file), so a "hidden" pane kept rendering and inflated every other pane's scroll
height; `Math.max(140, box.height - 24)` in the fit solved against a box taller
than the stage actually was and clipped the model on short screens; and the
stage is a flex child whose height is not settled at mount, so a one-shot
measurement left a stale scale — now observed with `ResizeObserver`.

### Cache-busting — CSS could ship against a stale copy

- [x] **The builder rendered unstyled after deploy.** Not a deploy failure: live
  `walkin-builder.css` was byte-identical to the repo. The browser was holding
  the previous copy. Real bug for every returning visitor, because the two
  assets are cached on very different terms — HTML is
  `max-age=0, must-revalidate` while CSS is `max-age=86400,
  stale-while-revalidate=604800`. New markup, week-old styles.
- [x] **`?v=20260902` appended to every `style.v2.css` and `walkin-builder.css`
  link across 85 pages**, matching the `?v=2` convention the favicons use.
  `style.v2.css` needed it too — it carries the `--brand-500` correction and the
  dark-header logo filter, which would otherwise not apply to returning users.

> **⚠ Bump the `?v=` string whenever either stylesheet changes**, or the same
> failure recurs. The durable alternative is a `vercel.json` header rule serving
> CSS with a short `max-age` and letting `stale-while-revalidate` handle it —
> not done, so the manual bump stands.

### New guide — GSC-driven

- [x] **`blog/cold-room-design-build-guide-pakistan.html`** (2,786 words, 12 H2s, 3 tables, 4 JSON-LD blocks: Article + **HowTo** + FAQPage + Breadcrumb, all parse). Targets the `cold room` cluster, chosen from a live GSC pull (2026-06-01 → 08-30, `https://izharfoster.com/`).
- [x] **Why that cluster.** `/tools/walkin-builder` returned **no GSC rows at all** (shipped 08-18, not yet ranking) and `/services/walk-in-cold-rooms` has only 298 imp / 6 clicks. Meanwhile `cold room manufacturer` (pos 2), `cold room panels manufacturer` (pos 1.2), `cold room specialist` (pos 1), `cold room wall material` (pos 1), `cold room contractors` (pos 1), `cold room installation cost` (pos 2) all rank well on almost no volume — the site ranks for the cluster but no page owns it. H2s and the FAQ are written directly onto those queries.
- [x] Linked from `tools.html`, `services/walk-in-cold-rooms.html`, `blog.html` (lead card), the tool page's build-stage list, and `sitemap.xml`. Tool card renamed **"3D Cold Room Builder"**; WebApplication `featureList` updated.

**Verification:** `verify-wa-split.mjs` 38/38, `verify-ads-tracking.mjs` all pass, no console errors and no horizontal overflow at 1440 and 390, all 22 internal links on the guide resolve.

**Not done:** no true vector rebuild of the logo (needs the original artwork or a tracing pass — the current file is still a raster inside an SVG). Guide has no bespoke OG image; it uses `og-default.jpg`.

---

## 2026-09-02 — Google Ads keyword cleanup built from the search-terms export

**Trigger.** Client applied Google's recommended keywords manually; broad match entered both Search campaigns. Export (26 Aug – 1 Sep, 322 itemised terms) confirms the damage.

- [x] **Diagnosis from real spend data, not GA4 inference.** Account $59.85/7d, 100% Search, **PMax $0.00 — the pause held**. CTR 11.30% at $0.27 CPC, so the ads are fine; the problem is what they buy. **137 broad terms took $8.06 = 32% of itemised spend for 1 conversion.** Only **14 of 322** terms had any negative applied.
- [x] **Quantified the invisible half.** "Other search terms" (not itemised by Google) is **$34.98 of $59.85 = 58% of spend**. You cannot negate what Google will not name, so match-type tightening is the only lever that reaches it — a second, independent reason to remove broad.
- [x] **[ADS-NEGATIVES.md](ADS-NEGATIVES.md) published** — keyword removal procedure + 6 paste-ready shared negative lists, each built only from terms that actually served in the window. **$9.65 = 39% of itemised spend recoverable**, 288 of 910 impressions.
- [x] **Found a junk vertical nobody had named: retail display refrigeration.** Varioline, Caravell, AHT, `pepsi chiller`, `3 door chiller` — 21 terms, $1.24. These buyers want a display cabinet or bottle cooler, not a walk-in cold room. Not covered by any of the seven 17 Aug lists.
- [x] **Flagged that lists may exist but not be attached** — 308/322 terms showing no negative applied is the signature of shared lists created and never linked to the campaigns.
- [x] **Two decisions handed back, not assumed:** (1) own-brand `izhar` terms — recommend negativing, since the site ranks #1 organically for all of them and paid is buying owned traffic; (2) **EPS** — 17 terms, $1.07, and `eps sandwich panel price in pakistan` was the 5th-largest spender, but the site's own blog argues *against* EPS on fire performance. Commercial call, not a data one.
- [x] **Corrected my own earlier attribution.** I had blamed auto-apply recommendations for the broad match. The client applied them manually. Auto-apply should still be switched off as a guard, but it was not the cause — recorded so the runbook does not carry a wrong root cause.

**Still the ceiling:** the export's 22 conversions at $2.76 are `cta_quote_click` and `tool_calculated`, not leads. Every Ads conversion figure is a tap count until GA4 key events are inverted. Expect reported conversions to fall sharply when that is fixed — that is the fix working.

---

## 2026-09-02 — Mobile conversion furniture rebuilt from the GA4 funnel (GP§13) — `8091a5a`

**Data trigger.** Clean post-PMax window (18 Aug – 1 Sep, 15 d) shows mobile is the *strong* half of the audience and the one that cannot convert: 607 mobile sessions, 30.1% bounce vs desktop's 42.7%, 65% of all organic clicks at position 5.40 vs desktop's 11.03 — and **3 form submissions**. Four independent contact routes all completed between 1.6% and 5.6%: chat 5/101, form 3/54, wizard 1/21, calculator 3/186. That is one systemic pattern, not four coincidences — every path to contact was a multi-step form. Meanwhile `whatsapp_click` beats `form_submit` **19:1** on mobile.

- [x] **Mobile action bar `.mact`** (`js/main.v2.js` + `css/style.v2.css`, ≤720 px). Fixed bottom row — **WhatsApp · Call · Get quote** — on all 83 pages that load `main.v2.js`, built at runtime so no HTML sweep was needed. WhatsApp takes 1.5fr of the grid and the real `#25D366`; the message is pre-filled with the page's own H1 so sales opens with context instead of a cold "hi". Number resolves through `window.IzharWA.link()` per the two-line routing rule, with a line-1 fallback. Call routes to the documented sales mobile `+923004842467` — deliberately *not* the routed WA line, which is not listed as a phone anywhere on the site. 48 px targets, `env(safe-area-inset-bottom)`, `data-track-section="mobile-bar"` so the bar's contribution is measurable against the old FAB.
- [x] **The bar replaces the FABs below 720 px, it does not join them.** `.ifc-fab`, `.ifc-panel`, `.lc-root`, `.lc-backdrop` and `.fab-wa` are hidden with `!important` (the chat widget injects its CSS into `<head>` *after* the stylesheet, so it wins any tie). Two things pinned bottom-right on a 390 px screen is exactly how a WhatsApp-green circle labelled "Open WhatsApp engineering chat" ended up intercepting WhatsApp intent into a five-step form. **Desktop is untouched** — the chat widget still owns ≥721 px, where sessions run 572 s and behave like research.
- [x] **Contact form cut 10 visible fields → 3** (`contact.html`). Name, phone, and "What do you need?" with a placeholder that does the work of the seven dropped fields. Company, email, location, industry, product, capacity and temperature moved into `<details class="form-more">` — closed on phones, opened on desktop by a 2-line inline script that runs before paint (no CLS). **`<details>` hides, it does not remove**, so all ten fields still post and `handoff()` is unchanged; both `required` fields stay visible, because a required field inside a closed `<details>` fails validation invisibly. Added `autocomplete`/`inputmode` on every field — autofill is a free conversion win on mobile.
- [x] **Tool result CTAs flipped on mobile** (`css/style.v2.css`, ≤720 px). All 9 calculators led with "Request a quote" (→ the form that completes at 5.6%) and demoted WhatsApp to an outline button. Reversed via ID selectors — `#cta-wa` (1,0,0) already outranks `.btn.btn-primary` (0,2,0), so no `!important`. `#cta-wa` already carries the computed spec (`whatsappUrl(longSummary)`), so the tap hands sales the full calculation. Covers both container variants (`.calc-cta-pair` on 8 tools, `.lead-cta-row` on cost-calculator), and therefore also the `.calc-result-sheet`, which *moves* the real CTA pair into itself rather than cloning it.
- [x] **Bar yields to whatever legitimately owns the bottom** — open nav, `.calc-result-sheet`, `.calc-modal.is-open`. On calculator pages the 140 px result sheet already carries its own WhatsApp CTA *with the number in it*, so the bar correctly stands down there rather than stacking two bottom bars.

**Verified.** New suite `_kr_scrape/_verify-mact.mjs` — **90/90** across 8 pages at 390×844 plus desktop 1440 regression (bar hidden, chat FAB alive, form open with all 10 fields). `verify-ads-tracking.mjs` **46/46** (mandatory — `contact.html` changed; PII negative check still passes non-vacuously). `verify-wa-split.mjs` **38/38**. No horizontal overflow, no JS errors, footer clears the bar on every page.

**Two test bugs caught, not code bugs.** `getBoundingClientRect()` reports non-zero sizes for elements inside a closed `<details>` because Chromium hides it via `::details-content { content-visibility: hidden }`, which lays out lazily rather than removing the box — `checkVisibility({contentVisibilityAuto:true})` is the correct API and confirms exactly 3 visible fields. And the bar "failing" to sit flush on `/tools/panel-price` was the yield rule working as designed.

**Still open — UI-only, and still the highest-value action in this repo's backlog.** See the GA4 key-event item below: `cta_quote_click` (78) and `tool_calculated` (19) are *still* key events while `form_submit` (11), `lead_submitted` (10), `chat_submit` (73), `wizard_submit` (17) and `cost_lead` (17) are **not**, and `generate_lead` **fires zero times**. Every fix above increases WhatsApp and form volume; none of it reaches Google Ads as a conversion signal until that table is inverted.

**Google Ads API is still unreadable.** `LIST_ACCESSIBLE_CUSTOMERS` returns only `6434503242` (USD / America-Phoenix, one paused "Campaign #1", not Izhar) and `3264136797`, which 403s with `USER_PERMISSION_DENIED` on every query including metrics-free ones. `LIST_SUB_ACCOUNTS` returns empty for both. The signature — listed as accessible but refused on read — is a client account reachable only via a manager, and Composio does not send the `login-customer-id` header. Fix is to add the connected Google identity as a **direct** user on the Izhar Ads account, then reconnect.

---

## 2026-08-17 — PMax killed, Search rebuilt in two campaigns; the conversion signal is the real bug

**Trigger.** Faisal reported 20 inquiries over two days, of which **3 were qualified** — the rest were "Hi / Sok / 🌹🌹🌹" from PMax traffic. PMax paused the same day.

### Root cause found (GA4 20 Jul – 16 Aug)

- [x] **GA4 recorded 18,073 conversions against 17,758 Cross-network sessions.** More conversions than sessions is impossible with real leads — micro-events are flagged as key events. By volume the culprits are `izhar_session_start` (16,716), `engaged_session` (15,433), `chat_open` (14,473), `cta_quote_click` (13,405). Google Ads was bidding against this, so PMax correctly concluded the cheapest click was the best click.
- [x] **Quantified the gap.** `lead_intent` fired 3,022 times in 28 days; sales logged ≈300 inquiries/month. **Roughly 9 in 10 button taps never became a conversation.**
- [x] **PMax was 96% of all traffic** — 17,758 of 19,406 sessions. Organic was 771. The April→August inquiry chart is therefore almost entirely PMax, and 85% of it was junk.

### Shipped

- [x] **`services/cold-stores.html` H1 rewritten** — `Industrial & commercial <em>refrigeration</em>` → `Industrial & commercial <em>cold stores</em> — refrigeration engineered around your product`. Two defects in one edit: ads promise "Industrial Cold Stores" and Google's landing-page-experience score reads the H1; and `cold store manufacturers in pakistan` has fallen to **pos 18.6** (from 4.7 pre-redesign) while the H1 contained no instance of "cold store". Refrigeration positioning from 2026-08-16 preserved, `<title>` untouched.
- [x] **Campaign A live** — `GADS_SEARCH_ColdStore_PK`, $10/day, 23 exact/phrase keywords → `/services/cold-stores`, 15 headlines, 4 descriptions, 4 sitelinks, Clicks bidding with a $0.22 CPC cap.
- [x] **Seven negative keyword lists built** as shared lists — crypto/cloud, jobs/research, rental-intent, consumer food, other geos, freebie, and a new **consumer refrigeration + resellers** list written against the observed junk (fridge, AC, repair, dealer, franchise, subsidy).
- [x] **Runbook published** as a shareable artifact for Faisal — findings, both campaign specs, settings table, negatives, launch sequence, KPI targets.

### Key decisions

- [x] **Two campaigns, not one.** A shared budget starves cold stores — panels have higher volume and cheaper clicks, so Google routes everything there.
- [x] **Budget split set by organic asymmetry, not pillar order.** `/services/pir-sandwich-panels` earns **228** organic clicks/28d; `/services/cold-stores` earns **10**. A 23× gap. Paid is the only channel reaching the cold-store buyer, so cold stores takes the larger share.
- [x] **Do not bid on terms already ranked 1–3 organically.** `pir sandwich panel` (1.6), `puf panel price in pakistan` (1.6), `4x8 sandwich panel price in pakistan` (1.4), `sandwich panel price in pakistan` (2.8). Organic CTRs of 17–21% at those positions prove the SERP isn't ad-crowded, so there's nothing to defend. Added as **exact-match campaign negatives** in Campaign B instead.
- [x] **AI Max left off**, along with text customisation, final URL expansion and branded-search broadening — each is a mechanism for turning tight keywords back into PMax-style reach.

### Still open — UI-only, cannot be done from the repo

- [ ] **GA4 → Admin → Events → Key events: unmark everything except `generate_lead` and `lead_intent`.** Blocks the week-4 switch to Maximise conversions — there is nothing trustworthy to optimise toward until this is done. **Highest-value single action in this list.**
- [ ] **Google Ads → Goals → Conversions:** make `IF – Lead · Form` the sole Primary; demote `IF – Lead (All Channels)` to Secondary.
- [ ] **Tools → Recommendations → ⚙ Auto-apply: turn everything off** (account level) — left on, Google silently re-adds broad-match keywords.
- [ ] **Campaign B** — `GADS_SEARCH_PIRPanel_PK`, $5/day, 18 keywords → `/services/pir-sandwich-panels`, plus the 12 exact-match negatives protecting organic #1s.
- [ ] **Vercel/Singapore bot filter** in GA4 — still pending from [project_ga4_admin_followups]. Singapore 201, US 109, China 40, Brazil 33, Vietnam 32, all direct at ~30% engagement, all inflating reported sessions.

### Backlog raised by the same data pull

- [ ] **Recover the two redesign casualties.** `cold store manufacturers in pakistan` pos **18.6** (was 4.7), `cold storage business in pakistan` pos **20.5** (was 5.4). Flagged in the July growth report and still unhealed. The H1 fix above is the first move on the former. Cheaper than buying the same traffic in Campaign A.
- [ ] **Organic has plateaued and the lever has moved.** Clicks 591 → 608 (+2.9%), impressions 13,520 → 12,431 (**−8.1%**), CTR 4.37% → 4.89%, position 6.99 → 7.32. CTR work is landing but impressions are falling faster. **The growth lever is now impressions, not CTR** — a genuine change from the GROWTH-PLAN §6 diagnosis and worth reflecting there.
- [ ] **Pharma is the strongest untapped vertical.** `/services/pharmaceutical-cold-storage` sits at pos 7.1 with only 2.36% CTR on 424 impressions. Earns its own campaign at week 8 — ahead of dairy, meat or agri.
- [ ] **Never run potato/onion on paid.** Those queries are overwhelmingly rental intent in Pakistan. Keep the page ranking organically; the intent is already in negative list 3.

### Corrected

- [x] **The `#hidden` anchor is not a defect.** Six anchor fragments of the cost guide draw 1,226 impressions at pos ~3.7 with zero clicks, and I flagged `#hidden` as possibly exposing concealed content. It is `<h2 id="hidden">Hidden costs that wreck cold-storage budgets</h2>` — a legitimate section with a jump link. Zero-click fragment rows are normal GSC reporting; the clicks attribute to the parent URL. No action needed.

### Review points

- **Daily, weeks 1–3:** Insights → Search terms → sort by cost → negate the irrelevant. Expect 20–40 in week one. Do not judge lead quality yet.
- **Week 4:** if terms are clean and form leads are recording, switch both campaigns to Maximise conversions.
- **~1 September:** re-measure organic — that is when the 15–16 Aug page rebuilds surface in GSC.
- **Tell Faisal now:** fewer inquiries in September is the plan working. Baseline qualified rate was 15%; target is >65%.

---

## 2026-08-18 — Walk-in card duplication fixed; "Build your own walk-in" tool shipped

**Client, comparing against `fostercoolers.us/quote-builder`:** *"There is duplication of walk in cooler and blast freezer. In walk in cooler section if you can use the same details of 'build your own walk in without price' for Izhar Foster. That will be something new for Pakistani client."*

- [x] **Duplication was real and literal** — Walk-in Cold Rooms and Blast Freezers shipped the **same photograph** (`product-compact-blast-1000.jpg`) on both the homepage and `/solutions`. Walk-in now uses a brochure-sourced photo of an actual walk-in box with door, hinges and cam-lock latch (p38, 530 px native). Audited every card: all eleven images are now unique. Also fixed a stale `og:image` on the refrigeration page still pointing at the old walk-in shot.
- [x] **`tools/walkin-builder.html` + `js/tools/walkin-builder.js`** — four steps mirroring Foster's flow (temperature → dimensions → options → engineering data) but **deliberately without pricing**. Foster shows "+$540 sliding door"; we show heat load, compressor duty, annual energy, panel U-value and a printable spec sheet. That is the differentiator for this market, not a weaker version of it: a walk-in is quoted on site conditions, power supply and access, and a headline number set against those misleads.
- [x] Metric-first with foot presets (6×8 → 16×20 ft), six Pakistani design ambients up to Jacobabad 50 °C, PIR 60–150 mm at λ 0.022, and door protection as a first-class input — because it is the cheapest kilowatt available. Wired into `_shared.js` chrome for save/open/print, with WhatsApp hand-off carrying the full spec.
- [x] Linked from `tools.html` (now 9 calculators), `sitemap.xml`, and a prominent block on `services/walk-in-cold-rooms.html`.

**Two bugs caught in test, both of which would have shipped silently.** `wireToolChrome` threw (`opts.buildPDF is not a function`) *before* the first `render()`, so the page loaded showing dashes until you clicked something — fixed by rendering first and wrapping optional chrome in try/catch, so broken chrome can never take a calculator down again. And infiltration computed at **1% of load on a freezer**, which is nonsense; the lumped enthalpy fudge was replaced with the standard mass-flow form (ACH24 × V × ρ × Δh, buoyancy applied separately per this repo's convention). Infiltration now moves **6% → 37%** when door protection is removed on a 16×20 ft freezer — which is both correct and the best sales argument on the page.

**Stated limitation, on the page not just here:** the builder sizes the *holding* load — envelope, infiltration, internal gains. It does **not** include product pull-down, which dominates if warm product is loaded daily. The page says so and points at `tools/load-calculator` for the full ASHRAE Ch. 24 five-component calculation.

---

## 2026-08-16 — "Industrial & Commercial Refrigeration": rename, rewrite, reorder, new CA page

**Client (Faisal Mir), on the Cold Stores tile:** *"Please replace it with page 28 to 36 of brochure here with Heading 'Industrial & Commercial refrigeration'. We have 'Walk in Cooler' section to represent this. So remove this."* Then: rename everywhere, fix the product order, and *"complete rewrite of Cold Store according to brochure"* with a better thumbnail.

- [x] **Renamed to "Industrial & Commercial Refrigeration"** — card label on home and `/solutions`, footer across 70 files (77 labels), plus the page's own `<title>`, `<h1>` and `Service` schema name.
- [x] **Removed the duplicate he pointed at.** The card blurb ("Walk-in chillers, blast freezers, multi-zone ambient warehouses…") and the seven room-type H3s are gone, replaced by one pointer to the **Walk-in Cold Rooms** and **Blast Freezers** pages that already represent them.
- [x] **Body completely rewritten from pp.28–36** — 1,058 words: ozone-friendly/FireSafe positioning (p28), ammonia-glycol plant with screw/piston, NH₃/R404A/R507/CO₂ and PLC supervision (p29), Heatcraft rack systems with all eight feature bullets and 320 hp (p31), CDU packs, turnkey applications (p32), humidity/CO₂/ethylene (p35), meat-poultry-seafood (p36), ice-bank for ice cream/dairy (p30), and five named projects.
- [x] **Product order set exactly as instructed** (10 items) on the homepage grid, `/solutions`, the footer and the `ItemList` schema. "CA Stores" → **Controlled Atmospheric Stores**. All four "Solar assisted" references removed from Marine & Boat.
- [x] **New page** `services/industrial-commercial-ca-stores.html` from brochure pp.58–64 — GAC 5000 analysis group, Swingtherm-BS with per-crop ethylene ppm, Intelligem IG for DCA/Swinglos, Fighter/Bravo/Swan nitrogen at 95–99%, HAC Agri 3,000-ton/20-room reference. In `sitemap.xml`, cross-linked from `/services/ca-stores`.
- [x] **Imagery from the brochure.** The tile was a walk-in cooler door — the exact thing the page is no longer about. Now the Zanotti ammonia-glycol plant room (p29). Four page figures cropped from pp.29/31/32/34 into `images/refrigeration/` (704 KB). **Brochure pages are flattened 72-dpi JPEGs, so native detail caps at 637–740 px** — every asset is generated at 600 w plus its own native width and never upscaled, with `sizes` capped to match. Page hero uses the real high-res plant photo instead, since a 1320 px hero would have upscaled a brochure crop 2×.
- [x] **`.prose-figs`** added as an alias on the existing `.reefer-figs` component rather than new CSS, so the figure pair is a tested layout.

- [x] **Split into a hub and three system pages** — one 1,058-word page covering three different refrigeration architectures was the wrong shape. `/services/cold-stores` is now the hub carrying positioning, applications, projects and partners, with each architecture on its own page: **`/services/industrial-refrigeration-ammonia-glycol`** (p29), **`/services/commercial-refrigeration-rack-systems`** (p31) and **`/services/cdu-refrigeration-systems`** (p28). Hub links out with a load band for each (<200 kW CDU · 200–500 kW rack · >500 kW ammonia); every spoke links back and sideways. All three in `sitemap.xml`.
- [x] **Title and hero rebuilt from the brochure** — title is now `Industrial & Commercial Refrigeration — FireSafe Cold Stores`, using p28's own phrase "FireSafe cold store"; hero is the p32 cold-store interior, cropped **below** the IZHAR watermark so the full 792 px native width survives (1.79:1 banner), with the container capped at 920 px so the upscale is 1.16× rather than 1.67×.
- [x] **Caught three inheritance bugs in the cloned spokes.** They were generated off `ca-stores.html` and silently carried CA-store content: the visible FAQ block (*"How much shelf-life gain…"*, *"What gas levels do you target?"*), the matching `FAQPage` schema, an entire CA applications grid, and CA fields inside `Service` schema (`serviceType`, `audienceType`, and `additionalProperty` still listing O₂/CO₂ ranges and Fruit Control as the partner). All replaced with per-page equivalents — 4 real FAQs each in copy **and** schema. Left unfixed this would have published wrong FAQ rich results on three pages.

- [x] **Spokes expanded 291–335 → 786–846 words**, using the repo's own verified engineering constants rather than padding. Ammonia page gained condenser derate at Pakistani ambient (2.0%/K MT, 2.7%/K LT, 60% floor), buoyancy factors (1.45 at −25 °C), strip-curtain F=0.10, the glycol approach/pump-power trade, and charge-inventory reasoning. Rack page gained the part-load staging argument, air vs evaporative vs water condenser selection at 46–50 °C, and how three suction groups map to chill/frozen/dock. CDU page gained **brochure p38** verbatim (standard or custom sizes, with or without insulated floor, the 15-application list) plus insulated-floor guidance from the documented floor U of 0.7 W/m²K and the on-grade 18 °C vs above-grade ambient boundary rule, and IEC 60335-2-89 A2L charge limits. Each closes with links into the calculator suite — real internal linking into `tools/`, not filler.
- [x] **`united-snacks-wall-cdus`** added from brochure p37, cropped below the title text — a row of wall-mounted condensing units, one per room, which is the CDU argument in one photograph.
- [x] **Fixed a second inheritance bug the expansion exposed:** all three spokes still carried the CA page's Tool 8 pitch ("Add CA-store equipment scope — nitrogen, ethylene removal, GAC analysis") and deep-linked the cost calculator to `#cmd=apple;sp=ca_store_apple;ca=1` — an **apple CA store preset** on three refrigeration pages. Copy rewritten per page and the preset dropped; the genuine CA page keeps its preset.

- [x] **Clone-hazard checklist added to CLAUDE.md** (task algorithm C). Two separate rounds of fixes were spent on content inherited from `ca-stores.html` — FAQs, `FAQPage` schema, an applications grid, `Service` `serviceType`/`audienceType`/`additionalProperty`, and a cost-calculator deep link preset to an apple CA store. The visible copy looked correct each time, which is why it survived review. The checklist names the six greps that catch it.
- [x] **Verified on live production, not just locally.** All three new pages return 200 with the expanded content deployed and zero CA presets; `/solutions` shows the ten cards in the specified order. **Vercel scripts: 0 tags on home, cold-stores and contact** — the removal held across both deploys, so the earlier warning that the dashboard integrations would re-inject them was wrong. No dashboard action is needed.

**Mobile: products were two and a half screens down.** Measured on 390×844 the first product tile sat at **2,093 px (2.48 screens)** — hero 1,263 px, then 478 px of certification badges before a single product. Moved the cert strip below the grid, merged a heading-only section into the grid section, and cut the hero lead from 455 to 255 chars: now **1,442 px (1.71 screens)**. Also caught the heading claiming *"Six product lines"* above ten cards. The remaining 140 px top band is shared `.page-hero` padding across 17 pages — still the open item below, not changed off one page's feedback.

**Verified:** 46/46 tracking checks pass · JSON-LD parses on every touched page · no horizontal overflow at 1440/768/390 · 11 footer links resolve at every directory depth · all card and figure images load, no 4xx · no JS errors.

**⚠ SEO decision made against advice, recorded deliberately.** `/services/cold-stores` ranks **position 8.9 on 3,556 impressions** for the head term *"cold storage"*. Putting "Refrigeration" in its H1 and `<title>` removes that term from both, and risks overlap with `/services/refrigeration-systems`. Flagged twice; the client confirmed twice; implemented as instructed. The URL is unchanged, so it is fully reversible. **Watch this query in GSC over the next 4–6 weeks** — if it slides, the cheapest fix is restoring "Cold Store" to the `<title>` only, which is invisible on the site and where the ranking actually lives.

---

## 2026-08-16 — Vercel Analytics + Speed Insights removed entirely

Client instruction: remove all Vercel events and disable Vercel Analytics. Both products stripped (Speed Insights confirmed in scope). **GA4 + GTM are untouched and remain the only analytics funnel** — all 46 regression checks pass.

- [x] **78 HTML pages** — `/_vercel/insights/script.js` and `/_vercel/speed-insights/script.js` plus their comment lines removed (308 lines). Done over `git ls-files` so the gitignored `_scrape/` dumps were never touched.
- [x] **`js/track.js`** — deleted the `window.va` / `window.si` queue stubs and the `va('event', …)` leg inside `track()`. The funnel is now dataLayer (GTM-WBNZLVC7) + `gtag` (GA4 G-PLY0DZWNEM) only.
- [x] **`vercel.json` CSP** — dropped `va.vercel-scripts.com` from `script-src` and both `vitals.vercel-insights.com` / `vitals.vercel-analytics.com` from `connect-src`.
- [x] **Docs corrected** — `EVENTS.md` (destinations, the numbered `track()` steps, the DevTools recipe) and `FUNNEL.md` no longer claim events reach Vercel. `CLAUDE.md` check count corrected 34 → 46.

**The regression suite needed a real fix, not a green-washing.** It captured outbound payloads by stubbing `window.va` and reading `window.__sent`. With `va` gone that array is always empty, which would have made the **critical PII negative check pass vacuously** while `form_submit still reaches GA4` failed. Rewired to read `window.dataLayer`, then scoped to entries carrying `page_type` — the stamp `track()` puts on everything it emits. That deliberately excludes the Enhanced-Conversions `generate_lead` push from `contact.html`, which *does* carry raw `user_data` by design for GTM to SHA-256 in-browser. Asserting "no PII anywhere in dataLayer" would fail on that by design; asserting it on the `track()` funnel is what the check always meant. `form_submit still reaches GA4` runs off the same string, so the negative can no longer pass on an empty array.

**Verified:** zero `_vercel` network requests and `window.va === undefined` on home, cold-stores and contact; the two `/_vercel/*` 404s that used to appear in local console are gone; 46/46 checks pass, exit 0.

**⚠ Still to do in the Vercel dashboard — the repo change alone is not enough.** Web Analytics and Speed Insights are enabled as project integrations, and an enabled integration re-injects its script at build time. Turn both off under **Project → Analytics** and **Project → Speed Insights**, or the next deploy puts them back.

---

## 2026-08-16 — "Industrial & Commercial Cold Stores" put first (brochure pp.28–36)

**Client feedback:** *"we are in the manufacturing of industrial/commercial/large cold stores. Those are not mentioned in website. It should be mentioned in the start."* He was right, and the gap was total — the word **"commercial" appeared zero times on the homepage**, "industrial" twice. The site described cold stores by *temperature* (chiller, freezer, blast) and never by *scale or refrigeration architecture*, which is how an industrial buyer actually specifies. Source: brochure pp.28–36, extracted as flattened page JPEGs (pypdf; the pages carry no text layer).

**The taxonomy is p28's own, verbatim:** industrial cold warehouse on an **ammonia system** · commercial cold store on **rack technology** · medium-size cold store on a **CDU system**. Used as the spine everywhere below.

- [x] **Homepage hero rewritten** (GROWTH-PLAN §13) — H1 `Engineered cold. Delivered on time.` → **`Industrial & commercial cold stores. Delivered on time.`** The old H1 carried zero keyword, which is the "impressions-rich, click-poor" diagnosis in one line. Subline now leads with `−40°C blast freezers to +25°C ambient · ammonia, glycol and CDU systems`. This is the hero rewrite GROWTH-PLAN §190 already specified. Value prop kept; approved design otherwise untouched.
- [x] **Homepage `<title>`** → `Industrial & Commercial Cold Storage · PIR Panels | Izhar Foster`. **`Cold Storage` stays contiguous** so the pos-8.9 / 3,556-impression head term is prefixed, not broken. `og:*` and the `LocalBusiness` JSON-LD `description` restated to match — H1, snippet and entity now say one thing.
- [x] **`services/cold-stores.html` — pp.29–36 built out.** New H2 *Industrial and commercial cold stores — three system architectures* with a citable answer-block (load, not floor area, sets the class: <200 kW CDU · 200–500 kW rack · >500 kW ammonia at Pakistan's 46–50 °C ambient), then H3s for **ammonia/glycol plant** (screw or piston, NH₃/R404A/R507/CO₂, glycol + alcohol intermediates, PLC supervision — p29), **Heatcraft rack systems** (−35 to 0 °C, all eight p31 feature bullets, 3–8 compressors, 3 suction groups, 320 hp), **CDU packs**, and **humidity / CO₂ / ethylene control** (p35 — Izhar introduced CO₂ evacuation, ethylene absorbers and hi-tech humidifiers to Pakistan).
- [x] **Four named projects linked** from the new section — Sharaf 50 ft (p33), Emirates Logistics (p34), Gourmet Ice Cream (p30), Oye Hoye (p36). All four case-study pages already existed and were previously unlinked from the category page.
- [x] **Page title → `Industrial & Commercial Cold Store Manufacturers in Pakistan`**, keeping the `Cold Store Manufacturers in Pakistan` exact phrase intact (GROWTH-PLAN §6 row 15 wanted "manufacturer" targeted — still is). Meta trimmed 220 → 156 chars so it stops truncating, and `Service` schema description rewritten around the three architectures.
- [x] **FAQ #09 added** — *"What is the difference between industrial and commercial cold storage?"* — visible copy and `FAQPage` schema together (8 → 9 questions). Answers the query shape directly, which is what AI Overviews lift.
- [x] **`llms.txt`** — the Cold Stores line described room temperatures only; now carries all three architectures with their kW bands, plus the atmosphere-control capability. The overview paragraph says "industrial and commercial cold stores".

**Verified:** all JSON-LD parses on both pages (3 blocks home, 4 blocks cold-stores); no horizontal overflow at 1440/768/375; italic-gradient `<em>` tail not clipped on the longer H1; all six new internal links resolve to real files. Homepage "commercial" 0 → 10, "industrial" 2 → 11.

**Claim published on the client's confirmation:** p28's *"the only company in Pakistan capable of meeting international standards and operating globally."* Flagged as an unverifiable superlative on a head-term page; client confirmed it is validated, so it ships.

---

## 2026-08-15 — Domain estate audit: five domains, one brand

Client asked what to do with **izharfostercoldstore.com**. Audited it and found the estate is wider than two sites.

| Domain | Status | What it is |
|---|---|---|
| **izharfoster.com** | Live (Vercel) | The real site — 79 pages, GSC-verified, ranking |
| **izharfostercoldstore.com** | Live (WordPress/Hostinger) | 7 pages, agency-built, **empty homepage `<title>`** |
| **fostercoldstoreandsandwichpanels.com** | **Dead** — DNS resolves nothing | Still in Google's index |
| **fostercoolers.us** | Live | US-targeted, "Foster Refrigerators USA" branding |
| **foostercooler.us** | Dead | Unverified property sitting in the GSC account |

**The conflict is direct.** izharfostercoldstore.com's H1 is *"Pakistan's #1 Cold Store Manufacturer"* — the exact phrase `/services/cold-stores` was retargeted to win earlier today. Two of our own domains bidding for one slot, and the weaker one may be the one Google picks:

- Homepage `<title>` **empty** — the strongest on-page signal, blank.
- Titles bare elsewhere ("About Us", "Contact us"); `/products` titled "Projects".
- 965-word homepage. WordPress defaults exposed: `/hello-world/`, `/category/uncategorized/`, `/author/redcreativeadsgmail-com/`.
- **Brand facts contradict ours** — "50 years" vs our since-1959 (67 years); no mention of 1959, "largest" or sandwich panels.
- Same `info@izharfoster.com`, **different phone** (+92 311 4385003). NAP conflict, which matters because GSC reports `/cold-storage-near-me` as *"URL is unknown to Google"*.

- [x] **Wrote [MIGRATION-izharfostercoldstore.md](MIGRATION-izharfostercoldstore.md)** — page-by-page 301 map, ready-to-paste `.htaccess` for LiteSpeed, ordered runbook and test commands. **Every destination verified live (200)** before being written into a permanent redirect.

**Two things whoever executes this must not skip:** verify the old domain in Search Console **before** redirecting (verification needs the live site, and Change of Address needs both properties), and **keep the domain renewed** — if it lapses the redirects die and the equity goes with them. Do not simply switch the site off; a hard delete discards the links a 301 would have passed on.

**Not measured:** per-domain link equity. Ahrefs and Semrush are connected to the workspace but **not authorised**, so referring-domain counts could not be pulled. That number decides whether this is a tidy-up or a priority.

**Flagged for legal, not SEO:** `fostercoolers.us` trades as "Foster Refrigerators USA". "Foster Refrigerator" is an established refrigeration brand internationally — worth confirming there is no trademark exposure before investing further in that name.

---

## 2026-08-15 — Cold-store first: the product page was invisible for its own category

**Direction set by the client: "we want to be a CA store and cold store first company."** Sized both against 90 days of GSC before acting.

**Cold store — supported by the data.** Real demand, and we already own the money end: *cold storage investment cost in pakistan* pos **2.3** (11.4% CTR), *cold storage price in pakistan* pos **2.0** (22.4%). The gap is the commercial head terms — *cold store manufacturers in pakistan* (137 imp, **pos 11**), *cold store in pakistan* (102 imp, pos 4.9), *cold store* (146 imp, pos 5.7), *cold storage near me* (180 imp, **pos 21.6, zero clicks**), *cold storage business in pakistan* (247 imp, pos 26 on the homepage).

**CA store — cannot carry traffic, and saying so early avoids a wasted year.** Ninety days: *controlled atmosphere storage* **3 impressions**, *controlled atmosphere cold storage* 1, *ca cold storage* 2. `/services/ca-stores` 243 imp / 4 clicks / pos 11.1. **~560 impressions in three months, about six a day.** CA stays as a *credibility* asset — the only company in Pakistan capable of CA, HAC Agri 3,000-ton — that closes cold-store deals. **Judge it on deals, never on traffic.**

**The finding that actually mattered.** `/services/cold-stores` — the dedicated product page — **did not appear in the top 12 pages for cold-store queries at all**, while the homepage absorbed 1,148 impressions of them. Where the product page did rank it sat at **position 72 (*cold storage near me*), 86 (*business in pakistan*), 86 (*in pakistan*), 96 (*in karachi*)**. Cause: the title targeted "Cold Store Manufacturers in Pakistan" but the **H1 carried no keyword at all** ("Cold stores engineered around your product — not a catalogue"), and the phrase "cold storage in Pakistan" appeared **zero times** on the page. Title said manufacturer, page said nothing, so Google picked the homepage.

- [x] **H1 rewritten** to "Cold store manufacturers in Pakistan — engineered around your product, not a catalogue." Voice kept, phrase landed.
- [x] **Entity/answer block added** — states plainly what the company is, the temperature and capacity range, the plant, the cities and the client sectors. Self-contained and quotable, same AI-first pattern as the cost guide.
- [x] **`/cold-storage-near-me` internal links 3 → 66.** It had almost no link equity and ranked nowhere for its own term, while ten other pages fought over *cold storage near me*. Now in the footer product list site-wide.

**Cannibalisation, measured, for whoever picks this up next:** *cold storage near me* is served by **10 pages** (best: /cold-storage-lahore at pos 11); *cold storage business in pakistan* by **17 pages**. The cost guide's six fragment URLs (#panels, #per-m3, #hidden, #overview, #operating, #refrigeration) hold **~1,000 impressions at zero clicks** between them. Assigning one page per query cluster is the next structural job.

**Panels stay the acquisition engine.** 55% of organic clicks. Someone pricing sandwich panels in Pakistan is very often building a cold store — the job is to *route* that traffic into the cold-store funnel, not cut it.

**Not touched:** the homepage (CLAUDE.md marks it approved) and all `/services/` URLs. The legacy `/uncategorized/ca-stores-...` URL GSC still reports was checked and already 301s correctly to the current post — no action needed.

---

## 2026-08-15 — GSC/GA4 review, and the CTR + AI-citability fixes it pointed to

**Ran the numbers rather than assuming.** GSC 28d (Jul 16–Aug 12): **650 clicks / 13,126 impressions / CTR 4.95% / pos 7.10**, against 607 / 14,644 / 4.15% / 7.18 prior — **+7.1% clicks on 10.4% fewer impressions**. The CTR thesis in GROWTH-PLAN §0 is working. Mobile ranks pos 5.28; **desktop pos 9.80** — the weaker half by a wide margin.

**Correction to the 2026-08-10 entry.** That entry concluded paid traffic was junk. It is not, at least not now. Cross-network runs **74.2% engaged, 110s average, 2.14 pages/session**, converts to WhatsApp at **9.8% vs organic 6.0%**, and is **94.9% Pakistan**. `whatsapp_click` went from 1–6/day in late July to **296 / 277 / 300 on Aug 12–14**. The client's "more leads on WhatsApp" is corroborated by the data. Do not cut the campaign. The Singapore bot slice is now 108 sessions at 20s — 0.8%, noise.

- [x] **Rewrote 6 titles and 4 descriptions** on the pages GSC showed ranking well and converting badly. Four titles were over 60 chars and being truncated; the cost page carried **no number** despite ranking 2nd–3rd for cost queries. All now ≤58 chars, query front-loaded, number included where intent is commercial.
- [x] **Direct-answer block on the cost guide** — it ranked pos 2.3–3.0 for *cold storage cost in pakistan* / *cold storage investment cost in pakistan* and converted at **2.1–2.6%**, because the article opened on *"it depends on six things"* with the PKR figures 2,000 words down. Now a self-contained, quotable passage stating PKR 18,000–28,000/m³ chiller, 25,000–38,000 freezer, 35,000–55,000 blast, above the fold at 798px desktop / 637px mobile. Matches the FAQ schema that already held those numbers. **This is the AI-first play**: an engine can lift the passage without surrounding context.
- [x] `llms.txt` last-verified refreshed to 2026-08-15.

**The opportunity list, in order** (from GSC, not opinion):
1. **Panel pricing is the organic engine** — `/services/pir-sandwich-panels` alone is **243 of 650 clicks (37%)**; with the cost guide it is **55% of all organic clicks**. Every click gainer this period was a panel-price or city variant (karachi 0→5, lahore 0→3, 4x8 8→12). **City-level panel-price pages are the clearest supported gap** — those cities already rank without dedicated pages.
2. **Five rankings earning zero clicks**: *cold storage* (157 imp, pos 9.4), *sandwich panel* (183 imp, pos 5.3, 3 clicks), *cold storage for sale in pakistan* (126 imp, pos 7.3), *cold storage near me* (65 imp, pos 16.4), *blast freezer* (44 imp, pos 6.8). Plus `/about` 596 imp → 3 clicks and `/contact` 287 imp → **0**.
3. **Brand slipped**: *izhar foster* 33 → 24 clicks at position 1.0 — rank unchanged, so something changed in SERP presentation. Worth a look.

**Left alone deliberately:** the homepage title (CLAUDE.md marks the homepage approved — do not regress), and every `/services/` URL. Those 17 pages carry the rankings this whole entry describes.

**Open:** the GA4 `/solutions` key-event anomaly — 6 sessions reporting 249 key events. Nothing should be built on key-event counts until that is explained.

---

## 2026-08-15 — Client feedback round: Products wording, second call line, findability

Client review of the morning's deploy. Five changes plus one reverted mistake.

- [x] **Refrigerated Vehicles was in no footer at all** — which is why the client's "could not find it as a new client" was correct, and why building the page out that morning changed nothing for a browsing visitor. Now in the footer product list on 66 pages, a card in the homepage product grid at **position 3** (first row, after Cold Stores and Pharmaceutical), and a card on the listing page. Commit `79f86a5`.
- [x] **"Solutions" renamed to "Products"** in the nav, footer heading and breadcrumbs across 76 pages. The listing page `<title>` deliberately keeps *"Cold Storage Solutions Pakistan"* — that string is keyword targeting, not a nav label.
- [x] **Reverted: the URL move that came with it.** `79f86a5` also moved `/solutions` → `/products` with 301s, and a `/services/` → `/products/` migration was staged behind it. The instruction was "don't change url — just in the UI". Both undone in `275c14a`; the `/services/` one never reached a commit. **Net: the wording changed, every URL is what it was.** `/products` now 404s and `/solutions` serves 200.
- [x] **Second call line** (`+92 300 4842467`) beside the Lahore landline — footer on 78 pages, a `Phone · Sales` row on contact, and the mobile nav drawer. Desktop header only from **1600px**: measured, a second `.nav-phone` overflows the nav by 255px at 1280 and 100px at 1440, the two commonest desktop widths. The drawer is the one that matters — `.nav-phone` is hidden below 1100px, i.e. for 97% of paid traffic.
- [x] **Contact form is a single `Send` button.** The competing "Send by email instead" button was removed on request. The email route survives as a plain mailto in the note so desktop visitors without WhatsApp are not stranded, and `handoff('email_form')` stays wired for a one-line restore. The tracking suite's three email-button checks were **rewritten to assert the new state** rather than left passing against markup that is gone.
- [x] **about.html** — Izhar Foster moved to position **02**, directly after Izhar Engineering; group list renumbered.
- [x] **Favicon recoloured to the corporate blue.** It was a navy `#0A1F3D` square with a **green** `#3FA85F` compressor — off-brand and, at 16px, low contrast. Now the blue square with a white mark. The blue is `#084595`, **sampled from the wordmark embedded in `images/logo.svg`** rather than taken from notes: the value recorded in memory (`#2160A8`) was stale and would have been visibly wrong. Regenerated `favicon-mark.svg`, `favicon-16/32.png` and `favicon.ico` via `_kr_scrape/render-favicon.mjs` (headless Chromium → PIL, re-runnable after any SVG edit).
- [x] **Concept wizard was below the fold on every desktop.** The 2026-08-10 fold fix was written inside `@media (max-width: 720px)`, so only phones got it — at 1280×800 the hero still ran **589px, 74% of the viewport**, putting question one's first answer at **891px**, unreachable without scrolling. The same failure that was fixed on mobile, left standing on the screens where the tool gets demoed. Now compressed in three tiers, because the constraint is *height*, not width: ≥721px wide, then `max-height: 820px` (1366×768 laptops), then `max-height: 740px` (resized windows, drops the lead exactly as mobile does). Hero 608→381px on desktop; question and the first two rows of answers clear the fold at 1440×900, 1280×800, 1366×768, 1440×700, iPad, iPhone SE and Android. Measured, not eyeballed.
- [x] **New regression script:** `_kr_scrape/verify-call-lines.mjs` — header gating by width, footer presence, drawer contents, contact rows, tap targets.

**Not touched, deliberately:** `apple-touch-icon.png` and `android-chrome-192/512.png` use a different design — wordmark on a light ground — and contain no corporate blue either. Recolouring them is a design decision, not a colour swap, so it was left for the client. `site.webmanifest` `theme_color` is still `#0A1F3D`, which sets the mobile browser chrome, not the icon.

**Lesson.** Two of these — the missing footer link and the duplicated FAQ found earlier — were invisible from the code and obvious to anyone actually browsing the site. Building a page is not the same as making it reachable; check the nav and footer as part of shipping a page, not after a client says they cannot find it.

**Open, awaiting the client:**
- **"Industry"** — a one-word message with no context. `industries.html` exists but is not in the nav; could mean add it, rename it singular, or something else. Not guessed at.
- **"It should not be solution or services"** — the nav now says Products, but the pages still live at `/services/<slug>`. Removing the word from the address bar is a 17-page URL migration on the top-ranking pages. Worth doing deliberately with 301s if the client wants it; explicitly **not** done today, since the instruction after the first attempt was to leave URLs alone.

---

## 2026-08-15 — Refrigerated Vehicles built out from the brochure; FAB fixed

**The orange halo was two buttons, not one button.** `main.v2.js` builds an ember `.lc-trigger` at `bottom:20px/right:20px`; `chat-widget.js` builds the green WhatsApp `.ifc-fab` at 22px. The green one won on z-index, but `.lc-trigger`'s rim and its `.lc-trigger-pulse` halo — orange, animating to scale 1.6 — leaked out around it. The widget already stripped the legacy `.fab-wa` pill; it now removes `.lc-root` too. The wizard and ROI pages return early from the widget, so they keep the live-chat FAB as their only one.

- [x] **Refrigerated Vehicles §The programme** — brochure pp.65–71 built out on `services/refrigerated-vehicles.html`: the one-scope positioning (p66), the Thermo King T-Series heat options in full (p67), how a body is built at Multan Road (pp.68–69), and all three **Zanotti selection tables** as real HTML (pp.70–71) — five families for small/medium, four for large/trailer, one for moving cold rooms, each with T<sub>c</sub>/T<sub>a</sub> body-volume envelopes.
- [x] **8 photographs extracted** from the PDF to `images/vehicles/` (webp + jpg at 1000w/600w, plus a 1200×630 OG card). Script: `_kr_scrape/extract-vehicle-images.py`, idempotent. Brochure pages are flattened 72-dpi JPEGs, so **native detail caps at ~780 px** — every crop is down-scaled to at most its own render width and never upscaled, and display widths are capped to match.
- [x] **Blog post** — [Sizing a Refrigerated Truck for a +40 °C Summer](blog/refrigerated-truck-sizing-pakistan-zanotti-thermo-king.html). Leads on the ambient derate (a quarter to a third of capacity between +30 °C and +40 °C), carries a worked 20 m³ example where the same body needs three different unit families, and covers the heating problem. Card added to `blog.html`, URL in `sitemap.xml`.
- [x] **SEO** — BlogPosting + BreadcrumbList schema on the post; Service schema on the page now carries a 6-image array and `dateModified` 2026-08-15; OG image swapped off `og-default.jpg` onto the new card.
- [x] **Fixed: the FAQ section was duplicated verbatim** on the vehicles page — the same six questions rendered twice in a row. One copy removed.
- [x] **Corrected the T-Series claim.** The page said a flat "6,220 W heat capacity". The brochure is more specific: that is T-600R/T-800R heating *with the water heat kit*; T-1000R is 6,000 W (+46%); heater bars add 1,900 W on electric stand-by; no extra refrigerant charge either way. Updated in prose, accordion and schema together.
- [x] **Verified.** `verify-wa-split.mjs` 38/38 (now includes a one-FAB-per-page check), `verify-ads-tracking.mjs` 45/45, JSON-LD parses on all three files, every image reference resolves, and no horizontal overflow at 375/390/720/900/1100/1280/1440/1920 px.

**Partner-scope call.** Brochure p66 names **Songz (China)** alongside Zanotti and Thermo King for truck refrigeration, but [DECISIONS.md](DECISIONS.md) confirms Songz for **HVAC only** (brochure p.39). The page therefore names only Zanotti and Thermo King. If Songz does supply reefer units, DECISIONS.md needs updating first — then the page.

**Still open:** the prose FAQ (h3s inside the article) and the FAQ accordion state the same six answers twice on the page. That is pre-existing and may be deliberate — prose for AI citation, accordion for UX — so it was left alone rather than rewritten unasked.

---

## 2026-08-15 — Second WhatsApp line; enquiries split 50/50

**Why.** At Rs. 5,000/day the call volume outgrew one phone. Client asked for a second WhatsApp number, `+92 300 4842467`, with the load divided evenly. That number was already on the site as Kamran Anwar's direct line (`about.html`, and a `sales` ContactPoint in the contact schema) — it is now a WhatsApp destination too.

- [x] **Runtime routing, not 77 edited files.** `waRouting()` at the top of `js/main.v2.js` assigns each visitor a line and rewrites every `wa.me` href — and, where the anchor prints the number as its own label, the visible text — before the page is interactive. The static HTML still ships line 1, so nothing regresses if JS fails.
- [x] **Assignment is sticky per visitor, not per click.** A buyer who messaged line 1 last week reaches the same rep on the next visit; per-click randomisation would split one negotiation across two people. Sticky in `localStorage` under `izhar_wa_line`.
- [x] **Every hand-off path routed, not just the anchors.** Chat widget, live-chat panel, mobile nav drawer, contact form, concept wizard, ROI calculator, panel-price tool and the shared tool chrome all read `window.IzharWA.number()`; each keeps a hard-coded line-1 fallback.
- [x] **Contact page lists both lines side by side**, opted out of rotation via `data-wa-fixed`, with a matching pair of `ContactPoint` entries in the schema. It is the one place a buyer sees and picks between both numbers.
- [x] **The split is auditable.** `whatsapp_click` and `lead_intent` now carry `wa_line` (`a`/`b`). Segment GA4 on it to confirm the divide rather than trusting it.
- [x] **Verified.** `node _kr_scrape/verify-wa-split.mjs` — 32 checks (fairness over 80 fresh visitors, stickiness, DOM rewrite, contact-page opt-out, form hand-off, storage-blocked degradation). `verify-ads-tracking.mjs` still 45/45, including the no-PII check.

**Re-balancing later** (e.g. one rep on leave) is a `weight` change in the `LINES` array in `js/main.v2.js` — no HTML touched. Force a line for testing with `?wa=a` / `?wa=b`.

**Watch:** the split is a per-visitor coin flip with no server to keep a counter, so a single day can land 60/40 and still be working correctly. Judge it over a week, on `wa_line`, not on either rep's impression of how busy they were.

---

## 2026-08-10 — Traffic quality fixed; measurement now matches reality

**The intervention worked.** Turning off PMax Final URL expansion + video enhancement collapsed the junk: Cross-network sessions went 1,343 (Aug 7) → 101 (Aug 8) → 58 (Aug 9), a ~95% drop.

**The number that proves it.** Sales' own inquiry log (WhatsApp/email/call, kept in a spreadsheet, not in any dashboard) showed **6 WhatsApp inquiries for all of August** while Google Ads reported **177 conversions for Aug 5–7 alone** — >96% of recorded conversions never became a message. After the fix, `lead_intent` runs ~5.5/day against ~3.3 actual inquiries/day: same order of magnitude. Lead-intent rate fell from 20% of sessions to 3.6%, which is a plausible B2B figure where 20% was fiction.

- [x] **Root cause was traffic quality, not measurement.** In May, with no ads running, 16 WhatsApp inquiries arrived — so a WhatsApp tap from organic traffic *does* become a message. The tap is only a bad signal on cheap Display/YouTube inventory, where a large floating green FAB gets fat-fingered. PMax at $5/day had found the cheapest impressions on the internet and Smart Bidding, told a tap was worth $30, got very good at buying accidental taps.
- [x] **`.nav-cta .btn-primary` was `display:none` on mobile** at both breakpoints — no quote CTA and no phone in the header, for 97% of paid traffic. Restored as a compact 112×44 pill; verified no overflow at 360/390/430px. Commit `8d4084c`.
- [x] **Concept wizard was unusable on a phone.** `.page-hero` was 726px of an 844px viewport, so the first answer option sat at 1,009px and every tap moved the page ~800px. Hero 726→244px, first option 1,009→543px, Next-tap jump −806→0px. First wizard completion since arrived the same day. Commit `56e5a5a`.
- [x] **`session_start` was a GA4 reserved event name** fired as a custom event, roughly doubling every session figure in reporting. Renamed `izhar_session_start`. Commit `5c8444a`.
- [ ] **Build the Search campaign** (ADS-PLAN §B2/B3) and pause `Campaign #1`. PMax cannot offer Maximize Clicks with a CPC cap, which is why buying data safely was impossible. $5/day on Search buys ~15–25 clicks from people typing `cold storage cost in pakistan`.
- [ ] **Rename `Campaign #1`** → `GADS_PMAX_ColdChain_PK`.
- [ ] **Keep the inquiry chart updated monthly.** It is the only scoreboard that measures something real, it exists nowhere in Google's tooling, and it is what caught a campaign that would otherwise have looked like a triumph and been scaled.

**Lesson for future sessions:** three diagnoses this session were wrong — an auto-opening chat overlay (it was the off-canvas drawer reporting a rect while hidden), bot traffic (it was GA4 same-day processing lag), and the contact form as the main leak (it gets 1.1% of traffic; the wizard had 10×). Each was corrected only by looking at a number or screenshot not yet consulted. **Cross-check platform metrics against a source outside the platform before acting on them.**

---

## 2026-08-04 — Conversion-leak fixes from live paid traffic

First day of paid traffic (12 `google / cpc` sessions of 129 total). GA4 is on Asia/Karachi so this is a true Pakistani day. **Every guided lead path converted to zero:** 8 `cta_quote_click` → 5 `form_start` → **0** `form_submit`; 10 `chat_open` → 5 `chat_step` → **0** `chat_submit`; 1 `wizard_start` → 4 `wizard_step` → **0** `wizard_submit`. Only leads all day were 4 raw WhatsApp taps. One visitor fired **89 `cost_estimated`** events and contacted nobody — the hottest lead of the day, lost at the hand-off.

- [x] **Contact form: 4 required fields → 2.** Was demanding name + company + phone + email before it would do anything. Now name + phone only; company and email optional and labelled so. Trade-off accepted: a lead without email weakens Enhanced Conversions matching, but EC is not wired yet and conversion rate was zero, so volume wins. Commit `ee930c4`.
- [x] **Contact form had no non-WhatsApp exit.** The only hand-off was `window.open(wa.me)` — on desktop that is WhatsApp Web behind a QR/login wall, so desktop visitors without it could not submit **at all**. Added a "Send by email instead" button building a `mailto` with the same body. Both paths share `buildEnquiry()`, so email fires `generate_lead`, `markLead()` and the `Ref:` code identically, tagged `lead_channel: email_form`. Commit `ee930c4`.
- [x] **`services/pir-sandwich-panels` — price intent above the fold.** Dominant query `sandwich panel price in pakistan` (2,411 imp); 12 mobile paid sessions at **100% bounce**. First screen at 390×844 was H1 + a spec paragraph (λ, ASTM E84, zero ODP, HCFC-141b) with **no visible CTA** — only the floating WhatsApp bubble. Calculator was 3,565px down (4.2 screens), first price 17,753px (21 screens), page 20,164px tall. Calculator link now at **388px**. Commit `2ef99e3`.
- [x] **`services/cold-stores` — cost intent above the fold.** `cold storage cost in pakistan` is the best-converting query shape (5.8% CTR) but the cost calculator sat **12 screens down** (10,106px), first PKR figure 11.7 screens, first button 4.6 screens. Calculator CTA now at **514px**.
- [x] **Fixed a contrast bug I introduced doing the above.** Used `.btn-outline`, whose `brand-600` text is for light backgrounds; on the dark navy hero it measured **1.58:1**, failing WCAG AA (3:1) and rendering the CTA nearly invisible. Switched to the existing `.btn-outline-light` → **15.32:1**. Swept 15 pages for the same fault: **zero** others — the 7 service pages using `.btn-outline` all place it on light sections correctly.
- [x] **Regression suite → 45 checks** (was 38), adding: only 2 required fields, form submits on name+phone alone, phone still normalises to E.164, email button fires a tracked lead tagged `email_form`.
- [ ] **~160px empty band above the breadcrumb** wastes 19% of the mobile fold on every service page. Fixing means touching shared hero padding in `style.v2.css` — too broad to change off one page's data, but worth a deliberate pass.
- [ ] **Tap targets under 44px** (WCAG 2.5.5): breadcrumb `HOME` 36×18, social icons 33×33, "All channels" 96×17. Shared components.
- [x] **NOT bots — GA4 same-day processing lag. Corrected 2026-08-04 after the owner pushed back.** An earlier version of this entry called 54 unattributed sessions "near-certainly bots". Wrong. Proof: `(not set)` was **45 sessions today, 0 on Aug 3, 1 on Aug 2** — bots do not vanish from historical days. `google / organic` engagement was **25/32 (78%) on Aug 3 vs 1/34 (3%) today** for the same source on the same site. `google / cpc` grew **12 → 27 sessions between two queries an hour apart**, i.e. data still landing. And `(data not available)` is literally GA4's own label for data still being processed. **Never draw engagement or bounce conclusions from a same-day GA4 query** — attribution and engagement metrics are not yet computed. The Vercel bot filter is still worth adding for other reasons, but it was not the cause here.
- [!] **Consequence: the "100% mobile bounce" figure used to justify the panel-page fix was an artefact.** The fix stands anyway — it rested on DOM measurements (calculator 4.2 screens down, first price 21 screens down, no visible above-fold CTA), not on GA4. But the bounce framing was unsound and should not be repeated.
- [ ] **Re-check the funnel on complete data.** The zero-submit findings are probably real — `form_start` 5 processed while `form_submit` stayed 0, and both process alike — but confirm against a settled day before treating the leak as quantified.
- [ ] **Chat widget and concept wizard both converted 0 today** — same hand-off audit needed as the contact form got.

**Audit-method note:** the first fold audit wrongly reported an auto-opening chat panel covering the viewport. The screenshot disproved it — the DOM query was catching the off-canvas consultant drawer, which reports a bounding rect while visually hidden. A second pass under-reported price depth because it skipped elements over 200 characters, which is exactly where long price paragraphs live. **Measure with a TreeWalker and confirm against a screenshot; rect-only visibility checks lie.**

---

## 2026-08-03 — Google Ads + GTM conversion tracking (Phase A shipped)

New docs: **[GTM-SETUP.md](GTM-SETUP.md)** (Phase A — tracking) and **[ADS-PLAN.md](ADS-PLAN.md)** (Phase B — campaigns/keywords/copy/budget). Regression suite: `node _kr_scrape/verify-ads-tracking.mjs` (34 checks, needs the :8090 server).

- [x] **Consent Mode v2 on all 77 pages.** Defaults deny `ad_storage`/`ad_user_data`/`ad_personalization`/`analytics_storage` for EEA/UK/CH and grant everywhere else (incl. PK), and run *before* `gtag.js` and GTM. The loader shipped guarded (inert until a real container ID existed) so the site was deployable before the container was created; the real ID landed the same day and the guard was removed.
- [x] **Fixed: `<meta charset>` was ~450 bytes deep on 76 pages**, sitting behind the gtag snippet. Adding tags above it would have pushed charset past the 1024-byte sniffing window and mojibake'd the site's `−18°C` / `m³` / `λ` glyphs. Charset hoisted to first-in-head; now at byte 40 everywhere.
- [x] **Fixed: paid clicks were being attributed as organic.** Google auto-tagging lands visitors with `referrer: google.com`, so every `gclid` visit was filed `google_organic` — which would have inflated SEO numbers with paid traffic the moment ads went live. Click IDs now checked before all other rules → `google_ads / cpc`.
- [x] **Click-ID capture + 90-day persistence** (`gclid`/`gbraid`/`wbraid`/`msclkid`) and a short `IF-<last12>` ref stamped into every WhatsApp hand-off — the join key for offline conversion import (GTM-SETUP §A12), which is the real unlock for a multi-week, multi-million-rupee sale.
- [x] **All 4 lead channels now logged for Ads**: form (`generate_lead` with hashed email/E.164 phone/name for Enhanced Conversions), WhatsApp, phone, email (`lead_intent` + `channel`), de-duplicated in a 2s window so one enquiry ≠ three conversions.
- [x] **Fixed gap: programmatic WhatsApp hand-offs were invisible.** `concept-wizard.js` and `chat-widget.js` call `window.open()` on a built `wa.me` URL instead of clicking an anchor, so the delegated handler never saw them — those leads went unlogged and unstamped. Wrapped `window.open` centrally so current and future call sites are covered.
- [x] **Fixed PII leak I introduced mid-build.** The `window.open` hook logged the full `wa.me` URL, and for the contact form that URL's `?text=` body *is* the visitor's name, company, phone and email — so one submit posted a full lead record to Vercel Analytics and GA4. `?text=` is now stripped from every tracked URL. Caught by the regression suite's negative check, which is why that check exists.
- [x] **GTM container `GTM-WBNZLVC7` installed** on all 77 pages — loader in `<head>` (after charset + consent defaults, before `gtag.js`) and `<noscript>` fallback after `<body>`. Note: the ID appears twice per page, so a blind find-and-replace on a future change would have re-triggered the old placeholder self-guard and left GTM silently inert — see GTM-SETUP §A3.
- [x] **Google Ads conversion ID for Izhar Foster: `AW-18369062794`** (enter as `18369062794` in GTM). Differs from the school account's `18119617331`, so this is a separate account — currency/time zone still to be confirmed. The `AW-` gtag snippet is deliberately **not** hard-coded on the site; GTM loads its own gtag instance and a page-level copy would risk double-firing.
- [x] **GTM conversion pipeline LIVE and verified in the published container.** 13 variables, 7 triggers, `Ads – Conversion Linker` + `Ads – Conv – Lead (All Channels)` (ID `18369062794`, label `zvz9CLWf8dscEIrPhrdE`, value `{{Lookup – Lead Value}}`, currency USD, Transaction ID `{{dlv.click_ref}}`, trigger `CE – Lead Any` regex). Verified by fetching `gtm.js?id=GTM-WBNZLVC7`: `awct`=1, conversion ID + label present, regex present, zero PKR leftovers.
- [x] **Conversion action #1 `IF – Lead (All Channels)`** created — Primary, Submit lead form, $30, Count One, 90-day window, account-default goal. Two Google-auto-created placeholders neutralised (one Removed, one demoted to Secondary) — both had been Primary, steering the PMax campaign at a goal with no working signal.
- [x] **Time zone stays (GMT-04:00) Eastern — cannot be changed.** Accepted, not fixed. Mitigations applied: (a) **no dayparting** — ADS-PLAN §B4 now says run all hours and let Smart Bidding handle time-of-day, since schedules would be entered in ET and drift an hour at each DST change while Pakistan has none; (b) **compare 7/28-day windows, not single days**, because an Ads day runs 09:00→09:00 PKT and will never align with GA4 daily figures; (c) **offline uploads (§A12) stamp Pakistani local time with an explicit `+05:00` offset**, which Google accepts. Net impact is small — the day boundary lands at Pakistani business open, so the workday sits inside one Ads day and the budget resets as the office opens.
- [ ] **6 reporting conversion actions + tags** (`· Form`/`· WhatsApp`/`· Phone`/`· Email`/`Micro · Tool Result`/`Micro · Deep Engagement`) — all Secondary, optional. Skipped deliberately: the single Primary is what bids, per-channel values already vary via the lookup table, and GA4 has the channel split. ~20 min when granularity is wanted.
- [ ] **`CE – Lead Email` trigger had the wrong filter** (`dlv.ud.email contains email` → should be `dlv.lead_channel equals email`). Harmless while no tag uses it; fix before building `Ads – Conv – Lead Email`.
- [ ] **Enhanced conversions not wired** — the *Include user-provided data* field is absent from the Ads conversion tag template because there is no Google tag **inside** the container (ours is hard-coded on the page). Clean fix: move the `AW-18369062794` config off the 77 pages into a GTM Google tag, which also clears the "No Google tag found in this container" warning and gives `UPD – Lead` a home. Repo-side change, worth ~+10% measured conversions on form leads only.
- [x] **Dedicated Izhar Foster Ads account created: `326-413-6797`**, conversion ID `AW-18369062794`. Currency + time zone still UNVERIFIED — API audit blocked by a 403 (Composio connection only reaches `6434503242`) and a 429 developer-token quota exhaustion (~19h). Manual check required; it is the irreversible setting.
- [ ] ~~Create a dedicated Izhar Foster Ads account (PKR + Pakistan time, set at creation — both permanent).** The only account reachable is `643-450-3242`: USD, America/Phoenix, conversion actions named *London School Waris Mir Campus*, conv. ID `AW-18119617331`, GA4-linked to *London Education* `G-S3PMR30G31`. Sharing it would have Smart Bidding learn from a school's enrolments while bidding cold-storage keywords — conversion actions, audiences and negative lists are all account-scoped. Reverses the initial "use the existing account" call; see GTM-SETUP §A1.~~
- [ ] **Form UX audit is now a paid-media blocker**, not just an organic one: 82 starts → 4 submits (2026-07-19). Paid landing pages lead with WhatsApp until it's fixed (ADS-PLAN §B7).

---

## 2026-07-19 — Data-driven round (latest GSC/GA4, 18 Jun–15 Jul 28d)

Latest pull: **607 clicks / 14,644 imp / 4.15% CTR / pos 7.2** (28d). `sandwich panel price` now pos 2.8 (17% CTR). Full working-vs-needs-work in the live growth report.

- [x] **GP§14 — Panel Price Estimator: PUF/EPS/PIR material selector.** GSC showed 15+ distinct price queries (puf/eps/pu/4x8 panel price) all funnelling to one page with no material choice. Added core-material dropdown; multipliers from cross-validated PK research (Silver Steel, Golden Steel, Portaking): PUF ×0.85, EPS ×0.60 vs PIR. PUF 100mm → ~PKR 804–957/sq ft (matches market). Also fixed pre-existing bug: tool never passed `buildPDF` → methodology/PDF silently failed. Commit `165a51e`.
- [x] **GP§6 — Pharma page (NOT rewritten).** Confirmed prior diagnosis: page already deep/well-schema'd; low visibility = new-URL authority/time, not content. Rewrite would regress a strong asset. Surgical only: refreshed schema `dateModified` + internal link to Panel Price tool. Commit `165a51e`.
- [x] **Live growth report** — added §02 working/needs-work diagnosis + §11 data-driven tool/blog ideas. `/reports/growth-d9ed9f96` (noindex).
- [ ] **Blogs (drafting):** "PUF vs EPS vs PIR — Price & Performance" + "How to Start a Cold Storage Business in Pakistan (Cost & ROI)" — serve the rising panel-price + cold-storage-business clusters.

**Key finding — lead forms leak ~95%:** 82 form starts → 4 submits; 72 lead-intent → 4 leads. Biggest conversion problem on the site. Next round: audit the quote form UX.

---

## 2026-06-20 (PR2) — City pages from GSC demand

GSC city-query pull **overrode the CLAUDE.md city plan**: Multan (~1 imp, branded only) and Faisalabad (0 imp) have no organic demand — building them would be thin doorway pages. Built the two data-backed pages instead:

- [x] **`cold-storage-near-me.html`** — national-coverage hub for the "near me" query cluster (`cold storage near me` 90 + `cold store near me` 6 + `coldstore near me` 8 + ~20 long-tail variants ≈ **130 combined imp, mostly pos 5–9**). Currently mis-served — the Lahore page ranks pos 28.75 for it. Angle: honest "one Lahore plant + national install model" vs local fabricators; transport economics; manufacturer-not-reseller; city chooser. 1,203 words.
- [x] **`cold-storage-islamabad.html`** — twin-cities page. `cold storage islamabad`, `4x8 sandwich panel price in islamabad` (33 imp), `4x8 ... rawalpindi` (9 imp) — **no page existed**. Distinct engineering angle vs Lahore/Karachi: Pothohar plateau cooler design ambient (38–40°C → smaller plant, opposite of Karachi's humidity story), EPI vaccine cold chain, DRAP HQ, IESCO tariff, institutional/govt documentation. 1,655 words.
- [x] Both: LocalBusiness + FAQPage + BreadcrumbList JSON-LD (all 6 blocks validated), canonical, full chrome. Cross-linked from Lahore + Karachi related-solutions. Added to sitemap.

**Thin-content / penalty check (verified, not assumed):** body word counts 1,203 / 1,655 (clear the ~300–500 thin threshold by 2–4×). 8-gram Jaccard similarity between all 4 city pages = **0.037–0.055** (duplicate-worry line is 0.20; doorway-penalty territory is ~0.5+). Zero identical FAQ questions across pages. Each page's core claims are location-true only (Islamabad's "cooler → smaller plant" would be wrong on Karachi) — the differentiation Google rewards, not penalised city-swap templating.

**Skipped (data-justified):** Multan, Faisalabad — revisit only if GSC shows demand emerging.

Commits: `43a05bb` (CTR fixes), `df83579` (city pages) — both on `main`.

---

## 2026-06-20 — GSC review (90d 2026-03-22 → 2026-06-20)

**Headline:** 1,047 clicks / 30,377 imp / 3.45% CTR / **avg pos 9.8** (was 21.7 at 16-mo baseline — position has more than halved; site now ranks page 1 for most money terms). Growth lever stays CTR + closing the page-2/3 gap, not new keywords.

**Three leaks found + fixed this PR:**
1. **Legacy-URL duplication (GSC lag, NOT a bug).** Old WP URLs (`/pir-panels/`, `/ca-stores/`, `/cold-stores/`, `/uncategorized/*`, `/prefabricated-structures-pakistan/`) still show ~8k cumulative imp. Verified live: every one 301/308-resolves correctly to its canonical (clean chain, lands 200). No code change needed — Google catch-up only. Double-hop (308 slash-strip → 308 redirect) left as-is; forcing single-hop means disabling `trailingSlash` normalization, which would create new dupes.
2. **High-imp / low-CTR page-1 rankings.** Title/meta rewrites:
   - [x] `services/cold-stores.html` — title "Cold Store **Manufacturers** in Pakistan" (was "Construction") — serves `cold store manufacturers in pakistan` (155 imp, pos 16.9, striking distance) + CTR.
   - [x] `services/prefabricated-structures.html` — title "Prefab Structures in Pakistan — **Installed in Weeks**" (was generic) — `prefab structure` 193 imp, pos 3.5, was only 2.1% CTR.
   - [x] `services/pir-sandwich-panels.html` — meta now leads with "PIR sandwich panels made in Pakistan" + wall/roof + cold-store use — `sandwich panel` (530 imp, pos 5.1, 0.75% CTR).
3. **Pharma stranded on broad terms.** Page already comprehensive (525 lines, full IQ/OQ/PQ/MKT/WHO-PQS/DRAP). Ranks pos 2 for exact title phrase but pos 27 `pharmaceutical cold room` (125 imp), pos 76 `pharmaceutical cold storage`, pos 82 `pharma cold chain` (95 imp). Internal links + depth already strong → **authority/time** problem, not on-page. Only genuine gap: exact bigram "pharma cold chain" appeared 0×.
   - [x] `services/pharmaceutical-cold-storage.html` — added "pharma cold chain" exact phrase naturally in cold-chain section.
- [x] `sitemap.xml` — bumped lastmod 2026-05-02 → 2026-06-20 for all 4 edited service pages (freshness signal).

**Next (not this PR):** pharma authority play — external signals / backlinks; city pages for `cold storage near me` (90 imp, pos 20.6).

---

## 2026-05-14 — GA4 + GSC review (28d 2026-04-16 → 2026-05-13)

**Headline:** clicks **+22.7%** (176 → 216), CTR **+24%** (2.34% → 2.90%), impressions flat, position flat. The CTR work (PIR title rewrite, AggregateOffer schema, pharma growth bundle, 4 legacy 301s) is converting existing rankings to clicks — exactly the GROWTH-PLAN thesis. **Press the same lever harder.**

**Pharma page reality check:** `/services/pharmaceutical-cold-storage` jumped from pos 59 → pos 17.5 (huge) but **zero clicks on commercial queries**. Google still routes `pharma cold chain`, `what is cold chain`, `cold chain` (combined 174+ imp, 0 clicks) to two legacy `/blogs/what-is-cold-chain...` and `/blogs/what-is-cold-storage...` URLs ranking pos 54–84. The 301s exist (commit d366092). Content gap is the bottleneck, not redirects — service page needed informational + manufacturer + GMP commercial sections to capture both intents.

**Top 3 data insights driving this week's task changes:**
1. CTR machine works — don't pivot to new keywords, press existing list
2. Pharma rebuild is half-done — needs commercial + informational content depth (THIS PR ships it)
3. Direct = 28% engagement → bot traffic; Vercel Singapore IP filter is single highest-value GA4 cleanup

---

---

## Legend

| Symbol | Meaning |
|--------|---------|
| `[x]` | Shipped — commit exists |
| `[ ]` | Not started |
| `[~]` | In progress |
| `AP#N` | ACTION-PLAN.md item number |
| `GP§N` | GROWTH-PLAN.md section number |

---

## Week 1 (2026-05-03 → 09) — Strike-distance + trust signals

### Day 1 — Quick wins (≤2 hr total)

- [x] `AP#4` Add 74-word AI-citation passage to homepage hero (`index.html`) — commit `a9ca809`
- [x] `AP#5` Standardise all schema `telephone` to E.164 `+924235383543` — commit `7a81618`
- [x] `AP#6` Add `IndexNow:` directive to `robots.txt` — commit `7a81618`
- [x] `AP#9` Claim GBP, add Maps embed to `contact.html` + `cold-storage-lahore.html` — commit `bc78be6`
- [x] `AP#10` Add `openingHoursSpecification` to LocalBusiness schema — commit `7a81618`
- [x] `AP#11` Long-cache CSS/JS with versioned filenames + immutable headers in `vercel.json` — commit `f5ed784`
- [x] `AP#12` Static "How this calculator works" sections on all 8 tool pages — commit `a759232`
- [x] `AP#13` MKT equation + WHO PQS E003 + excursion protocol on pharma page — commit `c4d614a`
- [x] `AP#14` Expand 2 thin blog posts above 1,500 words — commit `c4d614a`
- [x] `AP#15` Move GA4 `gtag` block below `<meta charset>` + `<meta viewport>` — commit `a9ca809`
- [x] `AP#18` Add Karachi geo coordinates + `branchOf` schema to karachi page — commit `7a81618`
- [x] **GA4 attribution fix** — rename `js/track.js` user_properties + per-event params from reserved keys (`source`/`medium`/`campaign`/`attribution_*`) to `izhar_*` so they enrich GA4 native channel grouping instead of overwriting it (was producing `direct_via_legacy_redirect`, `google_organic`, `utm:chatgpt.com` as Unassigned sessions; root cause of "why so many Unassigned" diagnosis on 2026-05-04) — commit `5f4a1ac`
- [x] **GSC indexing cleanup (GP§6)** — diagnosed via Composio GSC MCP: 58 "Crawled - currently not indexed" was mostly `.html` duplicate noise (Google had already canonicalised) and three legacy WordPress sitemaps (`sitemap_index.xml`, `post-sitemap.xml`, `page-sitemap.xml`) still submitted from 2023/Jul-2025 telling Google to re-crawl ~124 dead URLs. Added 3 `.html` → extensionless 301 rules to `vercel.json` and removed malformed `Service.offers.priceSpecification` (no `price`) from `services/ca-stores.html` schema — commit `a0e6147`. **Manual GSC UI step pending:** remove the three legacy sitemaps in Search Console > Sitemaps.

### Day 2 — Content + schema (3-4 hr)

- [x] `AP#1` Link `/services/pharmaceutical-cold-storage` from homepage products grid (added dedicated 7th product card between Cold Stores and Refrigeration Systems) — commit `abff036`

- [x] `AP#2` De-anonymise pharma page reference projects — replaced "confidential client" placeholders with named clients pulled from clients.html: Getz Pharma, Sami Pharmaceuticals, Searle Pakistan, plus USAID/EPI vaccine programmes — commit `abff036`

- [x] **GP§6/§7 #1 — pharma page growth bundle** — added Stage-2 trust band (named clients · 1959 / 277,460 sqft plant · 2,100+ installations) directly under H1 + sharpened title/meta/og to lead with the exact-match query "pharmaceutical cold storage in Pakistan" (2,729 imp at pos 68 — single biggest GSC gap query). Combined with GSC sitemap cleanup (commit a0e6147 + manual UI deletion 2026-05-05), this is the full first-pass attack on the 16,740-impression pharma opportunity — commit `abff036`

- [ ] `AP#7` Fix `refrigerated-vehicles.html` og:image — replace pharma room image with `og-default.jpg`  
  **Files:** `services/refrigerated-vehicles.html`  
  **Why:** Wrong social preview; 5-min fix.

- [ ] `AP#8` Convert blog post `author` schema from `Organization` → `Person` (Muhammad Anwar Inayat) on top-3 posts  
  **Files:**  
  - `blog/cold-storage-cost-pakistan-2026-buyers-guide.html`  
  - `blog/cold-storage-solutions-pakistan-demand-rising.html`  
  - `blog/cold-storage-pakistan-export-growth.html`  
  **Why:** LLMs prefer human-attributed sources; also add one-line in-text bio.

- [ ] `AP#3` Async-load Google Fonts (`rel="preload"` + `onload`) on all pages  
  **Files:** all `<head>` blocks (13 services, 9 blog, 5 tools, root pages)  
  **Why:** 300–600 ms LCP gain on 3G; system-font fallbacks already exist.

### Day 3 — Striking-distance page rewrites (GP§6)

- [ ] **`GP§6 #1`** Rewrite `services/ca-stores.html` H1 + add factual abstract under H1  
  Current: pos 5.6, 0.2% CTR on "controlled atmosphere storage" (2,268 imp)  
  Action: one-sentence factual abstract para immediately under H1; add 12-month storage claim above fold

- [ ] **`GP§6 #2`** Rewrite `services/cold-stores.html` title + meta + add city-tag chips  
  Current: pos 8.9, 0.7% CTR on "cold storage" (3,556 imp)  
  Action: new `<title>` + `<meta description>` targeting "cold storage Pakistan"; add 5 city chips (Lahore, Karachi, Multan, Faisalabad, Islamabad) to hero trust band

- [ ] **`GP§6 #3 + #4`** Add price band table to PIR page + rewrite `<title>`  
  Current: pos 5.8, 0.9% CTR on "sandwich panel" (2,863 imp)  
  Action: 5-row thickness/U-value/price-band table (50–150 mm); quote-driven CTA; title → "FireSafe PIR Sandwich Panels — Pakistan Manufacturer | Izhar Foster"

---

## Week 2 (2026-05-10 → 16) — Trust band + content depth

### NEW data-driven priorities (added 2026-05-14 after GA4 + GSC review)

- [x] **`GP§7 #1` — pharma page commercial + informational rebuild** — added 4 new H2 sections to `services/pharmaceutical-cold-storage.html` (524 lines, +37%) targeting zero-click GSC queries: "The pharmaceutical cold chain — what it is and why every link matters" (captures `what is cold chain`, `pharma cold chain`, `cold chain meaning`, `importance of cold chain in pharmaceutical industry` — 174 imp combined, currently routed to legacy /blogs/ URLs at pos 54–84); "Pharmaceutical cold storage manufacturer in Pakistan — what we build and how we build it" (captures `cold storage manufacturer` pos 58, `cold store manufacturers in pakistan` 43 imp pos 11, `pharmaceutical cold storage manufacturer`); "Types of pharmaceutical cold rooms we build" with 8-row class table (captures `cold room in pharmaceutical industry`, `pharma cold room`, `pharmaceutical cold room`, `vaccine cold room`); "WHO GMP and the cold-chain regulatory stack" + "WHO PQS-compliant vaccine cold storage" (captures `gmp cold storage`, `WHO TRS 961`, `WHO PQS E003`). FAQ expanded 8 → 18 items covering exact-match informational queries. Service schema upgraded with `hasOfferCatalog` (8 cold-room types) and `additionalProperty` array (18 spec PropertyValues — temperature range, redundancy, panel λ, fire class, design ambient, lead times, design life, manufacturing location, operating since, installations delivered). New `MedicalWebPage` schema overlay added for pharma-authority signal. Title + meta description rewritten to lead with "GMP Cold Room Manufacturer". All 4 JSON-LD blocks parse. — **commit pending**
- [ ] **GA4 admin UI step** (you, not me; GP§11) — create "AI Assistants" custom channel group in GA4 Admin > Channel groups matching chatgpt.com/perplexity.ai/claude.ai/copilot.microsoft.com/gemini.google.com hosts; add Vercel Singapore IP filter to drop bot traffic that is currently 28%-engagement-poisoning Direct sessions. Verification window: 7 days post-filter, re-pull `sessionDefaultChannelGroup × sessionSource` and confirm Direct engagement rate jumps above 50%. See memory `project_ga4_admin_followups.md`.
- [x] **`GP§6 #20` — `cold store manufacturers in pakistan` content add** (done 2026-12-19, `#choosing` section) (43 imp, pos 11, striking distance) — add a "Cold store manufacturer in Pakistan — what to ask any supplier" H2 + factual abstract paragraph to `services/cold-stores.html`, mirroring the manufacturer section added to pharma page. Same pattern, different keyword. Use the existing 1959/277,460 sqft/2,100 installations trust facts.
- [ ] **`GP§6 PIR speed`** — promote AP#3 (Google Fonts async on `services/pir-sandwich-panels.html`). It's the #2 organic landing page (39 sessions, only 5 conversions) — page speed likely the blocker. 5 min sed across `<head>` blocks.

### Day 4 — Homepage visual hierarchy (GP§13.2)

- [ ] Move Cold Stores card to **position 1** in homepage product grid (currently position 3–4)
- [ ] Add logo strip (Coca-Cola · Pepsi · Nestlé · Engro · Pak Army · Hyperstar) **above the fold** on homepage
- [ ] Add 4-chip trust band (1959 · 277,460 sqft · ISO 9001 · 2,100+ projects) to homepage hero
- [ ] Demote prefab / cabin / plant-factory cards to "Other capabilities" section below cold-chain trio

### Day 5 — Refrigeration + PIR depth (GP§4.2, GP§4.3)

- [ ] Add named partners table to `services/refrigeration-systems.html`: Zanotti · Heatcraft · LU-VE · Bitzer  
  **Source:** DECISIONS.md confirmed partners
- [x] Add PIR vs PU vs EPS comparison table with λ values to `services/pir-sandwich-panels.html` — already on page (line 138 spec table)
- [x] Add WHO-banned PU foam differentiation callout to PIR page hero — already on page (hero + body)
- [x] Add pentane blowing-agent callout (eco-friendly; 141B replacement) — already on page (hero + spec table)
- [x] Add industrial-construction depth section to `services/pir-sandwich-panels.html` (targets GSC orphan "construction using pir panels", 475 imp pos 19.1) — d78e440

### Day 6 — CA Stores depth (GP§4.4)

- [ ] Add ULO / ILOS / Swinglos (DCA) comparison table to `services/ca-stores.html`
- [ ] Name Fruit Control Italiana as CA equipment partner
- [ ] Add named equipment: GAC 5000, Swingtherm-BS, Fighter PSA nitrogen generators
- [ ] Extend crop callouts: mango (Sindh export), pomegranate (Balochistan), citrus

---

## Week 3 (2026-05-17 → 23) — Case studies batch 1 (GP§5)

5 case studies from `~/Downloads/` project folders. Each page: `projects/<slug>.html`, 600–800 words, `Article` schema, `mentions` for equipment partners, WebP-optimised photos.

- [ ] `projects/tccec-coca-cola-lahore.html` — Coca-Cola TCCEC Lahore (6 photos)
- [ ] `projects/naubahar-bottling-gujranwala.html` — Naubahar (Pepsi) Gujranwala (11 photos)
- [ ] `projects/connect-logistics-karachi.html` — Connect Logistics multi-temp (12 photos)
- [ ] `projects/haier-lab-lahore.html` — Haier climate-chamber lab (8 photos)
- [ ] `projects/usaid-banana-ripening-sindh.html` — USAID-funded banana ripening rooms (7 photos)

**Rules (DECISIONS.md):** No invented specs. If a fact is visible in a photo, describe it visually. Industry-standard ranges stated as context, not as the project's spec.

---

## Week 4 (2026-05-24 → 30) — Case studies batch 2 (GP§5)

9 case studies from brochure. Same template as Week 3.

- [ ] `projects/sharaf-logistics-50ft.html` — Sharaf Logistics 50-ft cold store
- [ ] `projects/iceland-cold-chain-raiwand.html` — Iceland Cold Chain −28°C
- [ ] `projects/hac-agri-bhai-pheru-3000ton.html` — HAC Agri 3,000-ton CA store + ammonia-glycol (+ floor plan PDF)
- [ ] `projects/gourmet-ice-cream-plant.html` — Gourmet IQF glycol-ammonia
- [ ] `projects/emirates-logistics-lahore.html` — Emirates Logistics multi-purpose
- [ ] `projects/metro-ravi-lahore.html` — Metro Ravi retail logistics
- [ ] `projects/united-snacks.html` — United Snacks cold storage
- [ ] `projects/oye-hoye-chips.html` — Oye Hoye CO2 control storage
- [ ] `projects/engro-angro-milk-collection.html` — Engro/Angro milk collection centre

---

## Month 2 — City landing pages (GP§4.1)

Each page: 800–1,200 words. Named local project, city-specific design notes, LocalBusiness schema with correct geo.

- [x] `cold-storage-lahore.html` — exists, has geo + Maps embed (commit `bc78be6`)
- [x] `cold-storage-karachi.html` — exists, has geo + branchOf (commit `7a81618`)
- [ ] `cold-storage-multan.html` — mango / dates / ASHRAE 50°C / MEPCO / HAC Agri tie-in (`AP#20`)
- [ ] `cold-storage-faisalabad.html` — dairy belt / Interloop / FESCO (`AP#21`)

---

## 2026-05-14 — Lead-event tracking audit + full event catalogue (EVENTS.md)

User ask: "make sure we have all events to track anyone trying or created any leads or intent." Audited existing `js/track.js` (already extensive — 16 events + auto-tracking of WhatsApp/phone/email/CTA/form/tool/case-study/engagement); plugged gaps; routed all session-built tools through `window.IzharTrack.track()` so events inherit session attribution.

- [x] **`EVENTS.md`** (new) — full event catalogue. 37 events documented with trigger / params / owner / test page. Source of truth: if an event fires but isn't documented here, it's a bug.
- [x] **`js/track.js` extended** —
  - `cta_quote_click` heuristic now also recognises `/tools/concept-wizard` and `/tools/roi-payback` URLs (was: only `/contact`); adds `destination: 'contact' | 'wizard' | 'roi'` param. Also fires `cta_wizard_click` / `cta_roi_click` as more specific signals.
  - **New events:** `scroll_depth` (25 / 50 / 75 / 95% milestones), `time_on_page` (60s / 120s / 300s tiers, visibility-checked), `external_link_click` (every non-WhatsApp external host), `page_exit` (depth + dwell on `pagehide`).
- [x] **`js/chat-widget.js`** — routes through `window.IzharTrack.track()` so chat events (`chat_open` / `chat_step` / `chat_submit` / `chat_dismiss`) get full session attribution + Vercel Analytics mirror + `?debug_track=1` console output. Falls back to raw `gtag` if IzharTrack isn't loaded yet.
- [x] **`js/tools/concept-wizard.js`** — same `IzharTrack` routing for `wizard_start` / `wizard_step` / `wizard_submit` / `wizard_abandon`.
- [x] **`js/tools/roi-payback.js`** — was firing only 1 event (`roi_whatsapp_click` directly via gtag). Now fires 7: `roi_open`, `roi_commodity_change`, `roi_city_change`, `roi_currency_change`, `roi_throughput_change` (debounced 700ms), `roi_result_view` (highest-intent moment short of WhatsApp — fires once per session when a finite payback is rendered), `roi_whatsapp_click` (with full payload + `lead_intent` mirror). Also fixed the brittle `a.onclick =` pattern that overwrote handlers on every render; now uses `addEventListener` with a `data-tracked` guard.
- [x] **`FUNNEL.md` §4.5** — tracking section added with key funnel events + GA4 conversion-event recommendations.

### Next — GA4 dashboard build (manual UI work, queued)

- [ ] In GA4 admin, mark these as conversion events: `wizard_submit`, `chat_submit`, `form_submit`, `lead_submitted`, `roi_whatsapp_click`.
- [ ] Build funnel report: session_start → engaged_session → cta_*_click → wizard/chat/roi open → step ≥3 → submit → whatsapp_click. Drop-off chart per stage.
- [ ] Build custom audiences: high-intent visitors (`roi_result_view` OR `wizard_step ≥3` OR `chat_step ≥3`); dropped wizard (`wizard_start` AND NOT `wizard_submit` in 24h); AI-search arrivals; KSA visitors. See EVENTS.md §9.
- [ ] After 14 days of data, audit which events have <20 occurrences and trim them (over-tracking is noise). Conversely if drop-off shows a missing intermediate signal, add it.

---

## 2026-05-14 — Chat widget: scripted-bot CTA on every page (FUNNEL.md §2.0.1)

User ask: "now work on conversion cta chat icon chat bot, we need to generate leads". Three modes inside one widget (the user picked "i want all of them"): quick scripted chat, WhatsApp-direct, or full wizard.

- [x] **`js/chat-widget.js`** (new, ~440 lines): self-contained chat FAB + slide-up panel + 4-step scripted conversation (sector → capacity → city → phone) → WhatsApp handoff with structured brief. Pulse animation on the FAB. Typing-dot animation on bot messages. Honest framing: "Engineering desk · Online · replies in 24h" — never claims AI. Dismiss state persists in `sessionStorage` (closing once stops nagging). GA4 events: `chat_open`, `chat_step`, `chat_submit`, `chat_dismiss`.
- [x] **Site-wide injection** — single `<script src="/js/chat-widget.js" defer></script>` added after `main.v2.js` on all 66 pages with a layout shell (root, services, projects, blog, tools, city pages). Two pages excluded by the widget's own pathname check (concept-wizard + roi-payback would loop).
- [x] **Replaces the old `.fab-wa` WhatsApp pill** — same bottom-right slot, same WhatsApp escape hatch (via the "WhatsApp now" choice), but now the default path is a structured chat that captures intent before handoff. Old pill removed at runtime by the widget itself (no markup edits needed across 66 files).
- [x] **FUNNEL.md §2.0.1** — chat widget design documented.

### Next — chat widget iteration (queue once GA4 data lands)

- [ ] Watch `chat_step` drop-off in GA4 weekly. Tune copy on whichever step has highest abandonment.
- [ ] A/B the FAB label text ("Chat with engineering · reply in 24h" vs alternatives) after 2 weeks of data.
- [ ] Add a 5th step "What's your role?" (Owner / Manager / Consultant / Procurement) once we have data showing role correlates with conversion — currently keeping it 4 steps to maximise completion rate.
- [ ] Add `?prefill_sector=pharma` URL param so a CTA on the pharma page can open the chat with sector preselected.
- [ ] Multilingual: detect `lang=ar` or `navigator.language` and translate widget copy for Saudi visitors (Phase 2).
- [ ] Optional later: handover to a real CRM (HubSpot free tier? Pipedrive?) once WhatsApp inbox volume justifies it.

---

## 2026-05-14 — Conversion funnel rebuild (FUNNEL.md)

Triggered by user instruction: "Don't bullshit, research, build logic and repeat." Full GSC + competitor research run; designed and shipped a conversion-first funnel that routes every visitor to one of two new artefacts (wizard or ROI calculator) and hands off to a human engineer on WhatsApp. **Source of truth: [FUNNEL.md](FUNNEL.md)** — read this before changing any CTA.

- [x] **Research** — GSC 28-day pull via `seo-google` subagent (used 2026-04-30 Composio data already in `_kr_scrape/GSC-ANALYSIS.md`); competitor + AI-search gap analysis via `seo-dataforseo` subagent. **DataForSEO MCP failed to connect** in this session — qualitative gap analysis from competitor HTML used instead. Re-run live DataForSEO once MCP surface is wired.
- [x] **FUNNEL.md** — one-pager diagnosis: top 5 CTR-rot pages (11k impressions / <1% CTR — biggest immediate win), pharma cluster (5.5k impressions / ~0% CTR — biggest growth lever), price-signal queries (3-4% CTR, need more visibility), competitor whitespace (zero PK competitor publishes any calculator or payback number).
- [x] **Tool 10 — Cold Store ROI &amp; Payback Calculator** at `/tools/roi-payback`. 4 inputs (commodity, throughput, selling price, city) → 3 outputs (monthly spoilage loss, capex band, payback months) + 10-yr cash chart. Math from FAO Postharvest Compendium + ASHRAE Ch. 24 + 2025-26 PK/KSA tariffs. Defensible ±25% band. WhatsApp handoff. Files: `tools/roi-payback.html`, `js/tools/roi-payback.js`, `js/tools/data-roi.json`.
- [x] **5-Question Concept Wizard** at `/tools/concept-wizard`. Sector → capacity → location → timeline → contact. Country dropdown switches PK / KSA city lists. localStorage persistence, URL prefill (`?sector=pharma`, `?country=SA`, etc), GA4 events (`wizard_start`, `wizard_step`, `wizard_submit`, `wizard_abandon`). On submit, opens WhatsApp prefilled with structured brief. Files: `tools/concept-wizard.html`, `js/tools/concept-wizard.js`.
- [x] **Site-wide CTA rewire (initial pass)** — homepage hero, homepage nav-pill, KSA hub hero CTA, services/cold-stores mid-page CTA, services/pir-sandwich-panels mid-page CTA. All point to wizard primary + ROI calculator secondary.
- [x] `tools.html` — 2 new tool cards at the top (wizard first, then ROI). Tools count updated 7 → 10.
- [x] `sitemap.xml` — `/tools/roi-payback` and `/tools/concept-wizard` added; `/tools` lastmod bumped.

### Phase 2 — Conversion funnel scaling (next 2-4 weeks)

Order by impact ÷ effort:

- [ ] **CTR-rot fix on top 5 pages** — rewrite title + meta + add wizard CTA in first scroll on: `/services/cold-stores` (cold storage / pos 8.8 / 0.70% CTR / 3,573 imp), `/services/pir-sandwich-panels` (sandwich panel / pos 5.8 / 0.87% CTR / 2,876 imp), `/services/ca-stores` (controlled atmosphere / pos 5.7 / 0.18% CTR / 2,275 imp), homepage (izhar brand query / pos 9.8 / 0.11% CTR / 1,783 imp), CA stores page for "ca store" exact-match (pos 12 / 0% CTR / 870 imp). Expected: 3-6× clicks on these queries with no rank change.
- [ ] **Pharma cluster H1 + meta rewrite** — `/services/pharmaceutical-cold-storage` is at pos 40-70 on 5,500 impressions. Title/meta currently doesn't match "pharmaceutical cold storage in Pakistan" exact query. Rewrite + add wizard CTA pre-filled with `?sector=pharma`.
- [ ] **Wire wizard + ROI calc into more pages** — projects.html cred-band, all 12 service pages bottom CTA, both city pages (Lahore + Karachi), all 9 blog post end-of-article CTAs, contact.html as the "or skip the wizard" fallback.
- [ ] **Re-run live DataForSEO research** once MCP surface is wired — pull actual KSA + PK keyword volumes, top-3 competitor traffic, AI-search citation patterns for 5 buyer prompts. Replace the qualitative gap analysis in FUNNEL.md §1.5 with hard numbers.
- [ ] **Add a "compliance pre-qualifier" wizard step for KSA** — SBC 801 (fire), SFDA-GDP (pharma temp mapping), Aramco SAES-Q-001 (oil-and-gas vendor list), MODON industrial-city flag. Inject as Q3.5 when country = SA. De-risks Izhar as a vendor before the call.
- [ ] **Tool 11 — Refrigerant Cost-per-Ton-Year Comparator** (R-449A vs R-290 vs R-744). Reuses existing Tool 3 (A2L) + Tool 4 (NIST REFPROP) + public refrigerant price feeds. Owns the "EU export F-gas phase-down" conversation. Niche but defensible moat.
- [ ] **Make every existing tool route to the wizard at exit** — every tool's CTA stack should end with "→ 5-question wizard → engineer."

### Phase 3 — Conversion measurement (after Phase 2 ships)

- [ ] GA4 funnel dashboard: `wizard_start` → `wizard_step` (each) → `wizard_submit` → `whatsapp_click`. Drop-off chart.
- [ ] Composio MCP weekly autopull: GSC CTR on top-5 rot pages, position movement on pharma cluster, Tool 10 + wizard sessions/conversions. Save as `_kr_scrape/funnel-metrics-week-{N}.md`.
- [ ] Iterate copy on whichever step has the highest abandonment.

---

## Month 2 — KSA / GCC export funnel (Phase 1 shipped 2026-05-14)

Phase 1 of the Saudi Arabia export-led SEO funnel. Honest positioning: Pakistan-engineered panels and refrigeration exported to GCC, with fly-in engineering supervision. No fabricated local presence — Google penalises fake locality and would torch the Pakistan rankings if caught.

- [x] **`services/cold-storage-saudi-arabia.html`** — KSA hub page. Service schema with `areaServed` for SA + GCC, 8-question FAQ schema, BreadcrumbList, BS EN 14509 / λ 0.022 framing, 5 KSA sectors (pharma, food import & 3PL, dates/produce, dairy & beverage, industrial), honest "what we don't have" callout, fly-in engineering scope, sea-freight transit times Karachi→Jeddah/Dammam. Embeds the Cold Map.
- [x] **Cold Map component** — SVG-based interactive map (Pakistan + KSA + UAE + Oman silhouettes), 10 solid PK pins for delivered installations (Lahore HQ, Karachi/Connect Logistics, Multan, Faisalabad, Gujranwala/Naubahar, Sialkot, Islamabad, Phool Nagar/HAC Agri, Sindh/USAID banana, KPK/Apple CA), 4 hollow KSA/GCC export pins (Riyadh, Jeddah, Dammam, Dubai), tooltip on hover/focus/click, brand tokens. Canonically on `projects.html` and on the KSA hub page.
- [x] `sitemap.xml` — add `/services/cold-storage-saudi-arabia`, bump `/projects` lastmod to 2026-05-14.

### Phase 2 — KSA city pages (queue after Phase 1 indexes — re-check GSC at +14 / +28 days)

Honest framing throughout: "Export reach + fly-in engineering" not "we have offices in." Each page genuinely differentiated, not boilerplate (programmatic-SEO thin-content discipline).

- [ ] `cold-storage-riyadh.html` — Central distribution hub, 50°C summer DB, ammonia-glycol > 500 kW recommendation, Eastern-to-West rail logistics, target queries: "cold storage Riyadh", "cold room manufacturer Riyadh"
- [ ] `cold-storage-jeddah.html` — Red Sea port, pharma + food import cold chain, coastal humidity (mirrors Karachi engineering — reuse latent-load engineering passages), 42°C ambient + RH design, target queries: "cold storage Jeddah", "pharma cold storage Saudi Arabia"
- [ ] `cold-storage-dammam.html` — Eastern Province, oil & gas remote-site catering, 50°C ambient, Jebel Ali transhipment notes, target queries: "cold storage Dammam", "industrial cold storage Eastern Province"

### Phase 3 — Cold Map upgrades (queue once we have ≥1 real KSA install OR after 4 weeks of indexing data)

- [ ] Filter chips on map by sector (pharma, beverage, agri-export, retail)
- [ ] Convert export pins → installed pins as KSA projects close (add named client + photo on tooltip)
- [ ] Add Iraq, Jordan, Bahrain, Kuwait, Qatar as export-reach pins once formal projects exist there
- [ ] Add WhatsApp deep-link from tooltip CTA
- [ ] Move `<style>` block from inline (currently duplicated on projects.html + cold-storage-saudi-arabia.html) into `css/style.v2.css` once the design is settled — keep inline for now to avoid stylesheet churn on the live homepage-adjacent stylesheet
- [ ] `llms.txt` — add KSA / GCC section + the cold-storage-saudi-arabia URL so LLMs cite us for Saudi cold-storage queries
- [ ] Link Cold Map from homepage second-fold (once the section is proven on projects.html — homepage is approved per CLAUDE.md, careful insertion only)

---

## Month 2 — Schema + SEO polish (AP#19-39)

- [ ] `AP#22` Image sitemap + video sitemap entries (`sitemap.xml`)
- [ ] `AP#23` Upgrade homepage schema subtype to `["LocalBusiness", "GeneralContractor"]`
- [ ] `AP#25` Name SGS (actual registrar) on `certifications.html`
- [ ] `AP#26` Service-page heroes → `<picture>` + multi-width WebP srcset (all 13 services)
- [ ] `AP#27` `llms.txt` polish — add vertical sub-pages, freshness line, flagship case studies block, fix λ annotation
- [ ] `AP#28` Case-study schema upgrade → `["Article","CaseStudy"]` with `industry`, `client` fields (all 14 in `projects/`)
- [ ] `AP#33` CLS hygiene — explicit width/height on 9 client-carousel SVGs; RAF on scrubber
- [ ] `AP#34` `<link rel="preload" as="font">` for heaviest Inter weights (after Google Fonts async fix)
- [ ] `AP#35` `speakable` schema on FAQ blocks (pharma + cost guide pages first)
- [ ] `AP#36` ImageObject + HowTo schema on hero images and calculator pages
- [ ] `AP#37` Find one press citation (Dawn / Express Tribune / USAID) for `projects.html` or `about.html`
- [ ] `AP#38` Crunchbase profile + add URL to homepage `sameAs`

---

## Month 3 — Cost Calculator (Tool 8) build (GP§14, DECISIONS.md §CEO)

Sequence fixed by DECISIONS.md:

1. [ ] Backend formulas + `js/tools/data-pricing.json` (PKR bands, placeholder ±20%, gitignore if sensitive)
2. [ ] Extend `energy-cost.js` with Pakistan city tariff table (LESCO / K-Electric / IESCO etc.)
3. [ ] Quick-mode UI (`tools/cost-calculator.html` skeleton, 10-second path)
4. [ ] Detailed-mode UI (3-step form at `/tools/cost-calculator`)
5. [ ] Margin slider (editable 0–50%, default 18%, persists in URL hash `#mp=18`) — DECISIONS.md CEO directive
6. [ ] PDF proposal template via existing `_shared.js` print pipeline
7. [ ] Lead-capture: 3 CTAs after result (PDF / Site Visit / WhatsApp Consultation) — NOT gated before result
8. [ ] Schema: `SoftwareApplication` + `FAQPage` + `HowTo` + `Action`
9. [ ] Homepage quick-mode embed (second fold, GP§13.2 block 3)
10. [ ] Preset deep-link URLs (`?preset=mango-multan-2000ton`) for case-study + city page CTAs

**Framing (DECISIONS.md):** Internal sales-engineer tool. Hero: "Cold store cost estimator — rough estimate · exact cost will differ." Disclaimer in yellow band on hero, result band, breakdown table, and every lead-capture summary.

---

## Backlog — do when relevant

- [ ] `AP#19` Wikipedia entity for Izhar Engineering / Izhar Foster (needs 4-6 third-party citations first)
- [ ] `AP#24` Review-collection CTA on `contact.html` footer (after GBP verified + first reviews in)
- [ ] `AP#29` PEC contractor registry citation — verify address/phone match, add URL to `sameAs`
- [ ] `AP#30` Vehicle hero photo for `services/refrigerated-vehicles.html` (once photo sourced)
- [ ] `AP#31` Wire `lastmod` to per-file git log (before site hits 100+ URLs)
- [ ] `AP#32` `noindex,nofollow` on `_scrape_coldstore/` HTML files (belt-and-braces)
- [ ] `AP#39` Industry vertical pages: beverage, dairy, agri-export, 3PL (GP§10 phase 2)
- [ ] Open Spec Sheet Library — downloadable PDFs with `DataDownload` schema (GP§10 month 3)
- [ ] HAC Agri floor-plan PDF download — confirm publication-readiness with user (DECISIONS.md #8)
- [ ] WhatsApp site-wide sticky pill (`.fab-wa`) on remaining pages not yet covered

---

## How to use this file

1. **Pick the first unchecked `[ ]` item** in the current week's section.
2. Read the referenced GROWTH-PLAN section and ACTION-PLAN item before writing code.
3. After each commit, mark the item `[x]` with the commit hash in a parenthetical.
4. Update "Last updated" at the top of this file in the same commit.
5. At the end of each week, move any incomplete items to the next week and add a note why they slipped.

**Every PR title format:** `Type: description (GROWTH-PLAN §N / ACTION-PLAN #N)`

---

## Completed log

| Date | Commit | Items |
|------|--------|-------|
| 2026-09-02 | _pending_ | **Google Ads Tag Diagnostics: "Tag quality: Urgent" → cleared 3 action items** (GTM-SETUP §A14). (1) *Security settings blocking measurement* — `vercel.json` CSP only allowed `www.googletagmanager.com` + `www.google-analytics.com`, so the `AW-18369062794` destination's Google Ads conversion library (`www.googleadservices.com`) and its remarketing/conversion endpoints (`googleads.g.doubleclick.net`, `td.doubleclick.net`) were blocked by `default-src 'self'` on **every page**; `frame-src` also omitted `www.googletagmanager.com`, blocking the GTM `<noscript>` iframe — the only iframe the site ships. Added the full tag-platform allowlist across `script-src` / `frame-src` / `connect-src` / `style-src`, incl. `tagmanager.google.com` so GTM Preview mode works on the live domain. (2) *Additional domains detected* — `izharfoster.vercel.app` was serving the whole site at HTTP 200 with the same GTM/GA4/Ads tag (duplicate content **and** duplicate tagging); added a host-conditioned 308 → `izharfoster.com` as the first redirect, plus `X-Robots-Tag: noindex` on any `*.vercel.app` host so preview deploys can't be indexed either. Preview URLs (`izharfoster-<hash>-*.vercel.app`) don't match the exact host, so previews still serve. `www` was already 308ing correctly. (3) *Pages not tagged* — no code change: a repo-wide sweep of all 86 HTML files found only 3 untagged, all deliberate (GSC verification stub, `noindex` styleguide, `noindex`+`Disallow`d client reports). Verified: JSON parses, 21-assertion CSP check passes (required hosts present, pre-existing `unpkg`/fonts/`object-src 'none'` intact), diff is exactly 27 insertions / 1 deletion with nothing reformatted, and `verify-ads-tracking.mjs` still 46/46. **UI follow-ups (cannot be done in code):** in Ads → Tag quality → Configure your domains, decline/remove `izharfoster.vercel.app`; then re-check Diagnostics 24–48 h after deploy (Tag quality is computed on a lag). |
| 2026-06-20 | _pending_ | **Surfaced 5 orphaned pages into navigation** (GP§13 internal linking; fixes pages that shipped into `sitemap.xml` but were unreachable by browsing). Walk-in Cold Rooms, Blast Freezers, and Marine & Boat Cold Storage existed as service pages with near-zero inbound links and **0 presence on `/solutions`**; the two boat blog posts (`solar-cold-storage-fishing-boats-pakistan`, `stop-losing-your-catch-boat-cold-storage`) had **0 presence on `/blog`**. Added: 3 product cards to the `solutions.html` prod-grid (now 9 cards, marine uses `images/projects/marine-fish-on-ice`), 2 blog cards to `blog.html` (top of grid, newest-first, marine images), and a **site-wide footer sweep** adding Walk-in / Blast / Marine to the footer Solutions list on all 63 HTML files (46 sub-depth `../services/` + 17 root-depth `services/`, perl in-place). All pages 200, JSON-LD intact, grid screenshot-verified. |
| 2026-06-20 | _pending_ | **Cold Map export pins — Afghanistan, Kazakhstan, Bangladesh** (`projects.html`; demand-driven from the Apr–Jul 2026 inquiry list — #11 Almaty/Kazakhstan panels DONE, #23 Sherazi/Afghanistan DONE, #69 Mustafiz/Bangladesh 40-room cold-store enquiry open). Widened the inline SVG Cold Map viewBox 800→920 to make room east (Bangladesh) and north (Kazakhstan, Afghanistan); added 3 land silhouettes, 3 dashed export-route lines from Lahore, and 3 hollow "export reach" pins matching the existing GCC pin style (per user decision to treat as export reach). **Honesty guard:** pin sub-labels say "quotation issued" / "enquiry" not "delivered" — accurate to the inquiry list, avoids the fabricated-locality risk flagged in the KSA work. Updated intro copy, legend ("Export reach · GCC & beyond"), disclaimer ("Hollow pins" not "GCC pins"), and stat tile (4 GCC cities → 7 export markets). KSA service-page map left GCC-focused (on-topic for that page). Screenshot-verified placement + label collisions fixed; 3 JSON-LD blocks parse, balanced `<g>` tags. |
| 2026-06-20 | _pending_ | **New service page `services/blast-freezers.html`** (GP§4 priority pillar — Refrigeration Systems / Cold Stores; demand-driven from the Apr–Jul 2026 inquiry list). Inquiry list showed repeat blast-freezing demand with only a *blog* (informational) to catch it: #32 KFC thawing room, #53 Heaven Foods seekh-kabab blast, #72 Frozen poultry pantry (1000–1500 kg chicken blast), #83 Delight yoghurt, plus ice-cream rooms. New page is **commercial/transactional intent** — three formats (trolley cell / batch room / IQF tunnel) with throughput table, application list (poultry, seekh kabab, ice cream, seafood, fruit pulp, QSR), throughput-based sizing wired to load/condenser/cost calculators, indicative PKR cost table (6 m → 60 m+), Gourmet ice-cream project reference. Deep-links the existing `blog/blast-freezer-vs-blast-chiller-pakistan-guide` for the explainer (clean intent split, no cannibalisation). 3 JSON-LD blocks (Service + 7-Q FAQPage + Breadcrumb, all parse), single H1. Linked from `cold-storage-meat-poultry.html` blast-freezer section + added to `sitemap.xml`. |
| 2026-06-20 | _pending_ | **New "Marine & Boat Cold Storage" funnel — 3 pages (service + research article + customer blog).** Demand-driven from an internal engineering manual (solar-assisted eutectic on-board fish refrigeration for a Karachi 1,000 kg fishing vessel). NEW vertical not on the current GP pillar list. (1) `services/marine-boat-cold-storage.html` — permanent product page: insulated fish tanks + cold-bank plates charged at dock + solar at sea, 0–4°C hold, ~1,000 kg/trip, days of passive cold retention, marine-grade build; "who it's for" grid (small vessels, export-grade boats, harbour fleets Karachi/Korangi/Gwadar/Pasni), 6-Q FAQ. (2) `blog/solar-cold-storage-fishing-boats-pakistan.html` — ~2,050-word authority/research article citing **FAO** (20–75% post-harvest loss, >70% is quality downgrade, FAO TP 348 shelf-life-vs-temp: 14d@0°C→1.5d@15°C, histamine/gaping science), **Pakistan seafood export** USD 489.2M FY24-25 with fishmeal leading volume, **2007 EU ban** (~USD 50M/yr, deficient cold chain), overfishing + solar-vs-diesel carbon. (3) `blog/stop-losing-your-catch-boat-cold-storage.html` — ~1,100-word conversion blog for boat owners ("melting ice costs you grade & money"). **IP firewall (per CEO instruction): MAXIMUM redaction — outcomes only.** Zero proprietary specs published — grep-verified clean of the eutectic blend recipe, all µF/capacitor/relay/soft-starter values, every part number (Bitzer 2FES-2, Danfoss KP-61/TN-2, LONGi HiMO, Voltronic/Growatt), and the thermal-balance math. Competitor reading any page learns the value proposition, not the buildable recipe. Schema: Service+FAQ+Breadcrumb (service), BlogPosting+FAQ+Breadcrumb (research, with `citation[]`), BlogPosting+Breadcrumb (blog) — all parse. Cross-linked among themselves + to cold-stores/refrigeration/PIR; 3 URLs added to `sitemap.xml`. Research via background general-purpose subagent (FAO/WorldFish/trade-press, all stats attributed + year). |
| 2026-06-20 | _pending_ | **New service page `services/walk-in-cold-rooms.html`** (GP§4 priority pillar — Cold Stores; demand-driven from the Apr–Jul 2026 inquiry list). The single largest inbound *category* in the 85-inquiry sales pipeline was small-format walk-in chillers & freezer rooms (~15+ inquiries: ice-cream −25°C, restaurant/QSR kitchen freezers, meat & dry-fruit shop freezers, pharmacy/lab chillers) — a segment with **no matching page** (cold-stores.html is warehouse-scale, 50 m³ floor). Page targets `walk-in cold room`, `walk-in freezer room`, `cold room price/cost Pakistan`, `ice cream cold room`, `restaurant freezer room`. Chiller/freezer temp-band table, buyer-segment list, full supplied-and-installed scope, sizing inputs wired to load/condenser/cost calculators, indicative PKR price table (0.8 m → 7 m, sits cleanly below cold-stores.html's 50 m³+ ranges — no conflict). 3 JSON-LD blocks (Service + 6-Q FAQPage + Breadcrumb, all parse), single H1, clean URLs, λ 0.022 BS EN 14509, FireSafe PIR. Linked from `cold-stores.html` industries grid (new cell #07) + added to `sitemap.xml`. **Next demand-driven pages queued from same list:** blast-freezer service page (blog→commercial), Bangladesh/Kazakhstan/Afghanistan export pins on Cold Map. |
| 2026-05-03 | `bc78be6` | AP#9 GBP entity link, geo coordinates, Maps embed |
| 2026-05-03 | `a9ca809` | AP#4 AI-citation passage, AP#15 GA4 head order, AP#2 (partial) pharma ref projects |
| 2026-05-03 | `f5ed784` | AP#11 long-cache versioned CSS/JS |
| 2026-05-03 | `c4d614a` | AP#13 pharma MKT+WHO PQS+excursion, AP#14 thin blog posts |
| 2026-05-03 | `a759232` | AP#12 static methodology on 8 tool pages |
| 2026-05-03 | `7a81618` | AP#5 E.164 schema, AP#6 IndexNow, AP#10 openingHours, AP#18 Karachi geo |
| 2026-05-04 | `5f4a1ac` | **GA4 attribution fix**: renamed `js/track.js` `user_properties` + per-event params from GA4-reserved keys (`source`/`medium`/`campaign`/`attribution_*`) to `izhar_*` so the custom AI-search / legacy-redirect / in-app-browser detection enriches GA4's native channel grouping instead of overwriting it. Diagnosed 2026-05-04 from a live 28d Composio GA4 pull: 19 Unassigned sessions (12% of total) all traced to this script's overrides — `direct_via_legacy_redirect`, `google_organic`, `utm:chatgpt.com`, `(not set)/(not set)` with empty `landingPage`. Native gtag('config') already runs on every page so removing the override lets GA4 attribute correctly. UI follow-ups saved to memory `project_ga4_admin_followups.md`: (1) custom channel group "AI Assistants" matching chatgpt/perplexity/claude/copilot/gemini hosts; (2) Vercel Singapore IP filter (61/89 fake-Direct sessions are bot probes). Verification window: 3-7 days post-deploy, re-pull `sessionDefaultChannelGroup × sessionSource × sessionMedium` and confirm Unassigned <5%. |
| 2026-05-04 | `0dc83ea` | **Tool 09 — Sandwich Panel Price Calculator** (`/tools/panel-price`) live. Free interactive PKR/m² + PKR/sqft estimator for FireSafe PIR sandwich panels in Pakistan. Inputs: 6 thicknesses (50–150 mm), 5 facing options (light/standard/heavy/Galvalume/food-grade), 4 length tiers (up to 50 ft), m² or sqft quantity input with auto-conversion, 4 delivery zones (Lahore/Punjab/Karachi-Islamabad/KPK-Balochistan). Outputs: live min-mid-max band per m² + per sqft, total order Rs band, visual horizontal price-band bar, full breakdown (subtotal + volume discount + freight), step-by-step show-the-math, WhatsApp/Email/quote-form CTAs with auto-filled summary. Uses same data source as `85082de` price table (research subagent 2026-05-04). Schema: SoftwareApplication + FAQPage (5 Q&As) + BreadcrumbList — eligible for SERP rich results on "sandwich panel price calculator" / "PIR panel cost pakistan" / "4×8 panel price" intents. Wired into `tools.html` (orange Tool 09 ★ NEW card), sitemap.xml, and linked from PIR services-page price table footnote. Math validated standalone (Node.js): 50mm/200m²/Lahore = Rs 1.26-1.65M; 100mm/1000m²/Karachi = Rs 10.2-12.1M. Files: `js/tools/data-panel-prices.json`, `js/tools/panel-price.js`, `tools/panel-price.html`. |
| 2026-05-04 | `85082de` | PIR price-range table + AggregateOffer schema: published an indicative PKR/m² + PKR/sqft band per thickness on `/services/pir-sandwich-panels.html` (50 mm 6,500–8,500; 80 mm 9,000–11,000; 100 mm 10,500–12,500; 60 + 150 mm flagged "Project-priced"). Bands sit at market median +15%, defensible vs +18% PU public median (Silver/Golden Steel) cross-checked against OLX Pakistan reverse-conversion and PPGI steel-coil cost build. New H2 `4×8 ft sandwich panel price in Pakistan — indicative range (Q2 2026)` matches the literal GSC striking-distance query (103 imp/mo at 0 clk pre-deploy). Schema upgraded from single Offer to AggregateOffer with lowPrice/highPrice + priceSpecification.minPrice/maxPrice + unitCode MTK (square metre) — gives Google rich-result-eligible price hints. Full market research methodology + sources logged in research subagent transcript. |
| 2026-05-04 | `d366092` | Tier 2 — pharma traffic leak fix + Service entity graph: redirected 4 legacy URLs (`/blogs/what-is-cold-chain-...-food-and-pharma-industry`, `/blogs/what-is-cold-storage-...-food-and-pharmaceutical-industry`, plus `/blog/...` no-s variants) from generic blog destinations to `/services/pharmaceutical-cold-storage` — 200 combined imp/month at pos 48-83 were dumping pharma intent on non-pharma pages; now consolidating onto the dedicated pharma page (16,740 imp/pos 59 — biggest single GSC opportunity). Also normalised `Service.provider` to `@id` reference (`#organization`) on all 12 service pages — completes the Person/Org entity graph started in `305fd2f`. **Skipped:** "what we measured" passages on pillar pages — audit found those pages already saturated with TCCEC/ASHRAE/BS EN measured data; adding more = padding. **Skipped:** pharma rebuild brief — page already excellent (366 lines, 11 H2s, 6 FAQs); bottleneck was redirect routing not content. **AIO data check:** zero AIO citations in last 28d (only 22 imp tagged TRANSLATED_RESULT) — speculative AIO passage work deprioritised until Google starts citing us. |
| 2026-05-04 | `305fd2f` | Striking-distance CTR fix: `/services/pir-sandwich-panels` title rewrite for "4×8 sandwich panel price" (pos 9.8, 63 imp, 0 clk); `/services/ca-stores` title rewrite for "controlled atmosphere storage" (pos 8.3, 27 imp, 0 clk); honest `Service.offers.priceSpecification` + `areaServed: Pakistan` on PIR + CA pages (no fake price); `Article.author.@id` → `team/{slug}#person` entity link on all 10 blog posts (Dec 2025 E-E-A-T entity-graph signal). Backed by GSC 28-day striking-distance audit + research §2/§7 |
| 2026-05-14 | _pending_ | **GP§7 #1 — pharma page commercial + informational rebuild** (data-driven; 28d GA4+GSC review on 2026-05-14). `services/pharmaceutical-cold-storage.html` grew from 382 → 524 lines (+37%, ~3,800 new words). Four new H2 sections: (1) cold-chain pillar — captures `what is cold chain`, `pharma cold chain`, `cold chain meaning`, `importance of cold chain in pharmaceutical industry` currently 174 imp / 0 clicks routed to legacy /blogs/ URLs at pos 54–84; (2) manufacturer commercial — captures `cold storage manufacturer` pos 58, `cold store manufacturers in pakistan` pos 11; (3) 8-row cold-room types table — captures `cold room in pharmaceutical industry`, `pharma cold room`, `vaccine cold room`, `pharmaceutical warehouse cold storage`, `pharmacy walk-in cold room`, `ultra-low −80 °C`, `CRT pharmaceutical warehouse`, `clinical-trial chamber`; (4) WHO GMP regulatory stack + WHO PQS E003 vaccine deep-dive — captures `gmp cold storage`, `WHO TRS 961`. FAQ 8 → 18 items covering exact-match informational queries (`what is cold chain`, `gmp cold storage`, `temperature for pharmaceutical storage`, `MKT mean kinetic temperature`, `largest pharmaceutical cold storage manufacturer in Pakistan`, etc). Service JSON-LD upgraded with `hasOfferCatalog` (8 cold-room type Offers) and `additionalProperty` array (18 spec PropertyValues — temp range, redundancy, λ 0.022, fire class B1, density 40-45 kg/m³, design ambient 46 °C, lead times, 25-year envelope design life, manufacturing location, 1959, 2,100+ installations). New `MedicalWebPage` schema overlay (`MedicalEntity`, `MedicalAudience`, `specialty`, `mainContentOfPage`) for pharma authority signal. FAQPage schema mirrors all 18 FAQs. Title + meta rewritten to lead with "GMP Cold Room Manufacturer" instead of "DRAP GMP Cold Rooms". All 4 JSON-LD blocks parse. **Target:** pharma cluster (16,740 imp baseline) clicks > 0 on commercial queries within 14 days, position move from 17.5 → < 10 within 60 days. Verification: re-pull GSC for pharma URL pattern + the 4 informational queries at 14 and 60 days. |

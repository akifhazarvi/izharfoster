# Website design and conversion audit — 15 December 2026

Implemented locally across 85 HTML pages. This is a shared design and enquiry-flow redesign, with deeper homepage and contact-page changes. Existing uncommitted SEO work was retained. Nothing was deployed and no real enquiry was submitted.

See `COMPONENT-AUDIT-2026-12.md` for the subsequent colour, contrast, dimension, blog and tool review. The current primary colour is the existing royal blue; orange UI accents have been retired.

## Findings and changes

| Finding | Implemented change | Intended outcome |
| --- | --- | --- |
| Quote CTAs led to different journeys, including a calculator | Standard header CTA goes to `/contact#quote`; existing calculators remain available under Tools | Give ready buyers a direct enquiry path |
| Homepage started with technical systems and two planning tools | Split photographic hero, direct quote CTA, completed-project link, three intent cards for facilities, panels and budgeting | Help visitors find the appropriate route |
| Repeated chat controls, engagement nudges and animated prompts competed for attention | One direct desktop WhatsApp link; existing mobile WhatsApp/call/quote row; contextual inline CTAs retained | Make help accessible without repeated interruptions |
| Contact form visually preceded its source order and used a fragile negative margin | Form first in source and mobile layout; explicit two-column desktop grid; clearly labelled optional details and next steps | Improve keyboard order and reduce layout friction |
| Form claimed receipt and fired `generate_lead` before persistence | Pending, confirmed and recoverable error states; acknowledgement must include matching lead ID | Measure confirmed saves accurately |
| Failed requests could not be retried | Keep details editable, retain the lead ID for deduplication, offer WhatsApp fallback | Recover enquiries after a connection or backend failure |
| Optional invalid email could be hidden in a closed disclosure | Open the invalid field's disclosure before reporting validation | Make corrections possible |
| Homepage preloaded an unrelated facility image | Preload the displayed responsive cold-room image with matching sizes | Avoid competing high-priority image downloads |
| Formatting and actions lacked a single governing layer | Shared `css/refinement.css`: action colour, touch targets, readable prose, form controls, spacing, visible focus and reduced motion | Keep future pages visually consistent |

## Conversion system

- Primary action: **Get a project quote**. Do not put a mandatory calculator ahead of a buyer who is ready to enquire.
- Alternate channel: **WhatsApp an engineer**. Preserve the existing assigned sales line and page context.
- Research actions: completed projects, relevant products and indicative engineering tools. Keep estimates explicitly indicative.
- Quote form: name and phone required; project description and specifications optional. Carry page interest or calculator summary into notes without overwriting supplied summaries.
- Confirmation: only display “received” and emit `generate_lead` after `{ok: true, saved: true, lead_id: matching ID}`. A click or form attempt is not a received lead.
- Response expectation: one working day. The business must operationally meet this existing promise; the redesign cannot verify actual response times.

## Performance evidence and limits

The shared main script plus the formerly loaded chat widget totalled 81,574 uncompressed bytes. The revised main script is approximately 43 KB and the chat-widget request has been removed from all 85 pages: about **38 KB less shared JavaScript per page before compression**. The shared design stylesheet, including the subsequent component and brand-blue refinements, adds approximately 19 KB, cached across pages. The existing large base stylesheet remains; this is not a full stylesheet rewrite.

These are source-byte improvements, not measured production LCP/INP/CLS gains. External fonts, analytics, production hosting and the real lead backend were blocked or mocked during local verification. After deployment, compare mobile field performance and qualified lead rates using comparable traffic cohorts.

## Validation

Browser harness: `scripts/check-conversion.cjs` (`npm run test:conversion`); observations and screenshots in `_audit/redesign-2026-12-15/`. Requires Playwright and Chromium; resolves an installed `playwright` package, `PLAYWRIGHT_MODULE`, or the existing local `_kr_scrape` installation. It serves current workspace files through intercepted browser requests, blocks outside domains and mocks the lead endpoint.

- 85 pages at 320, 390, 768, 1024 and 1440 pixels: 425 checks for horizontal overflow, uncaught JavaScript errors, completed broken images and standard quote destinations.
- Visual inspection of home, contact and representative content/calculator pages; desktop form overlap and excessive mobile hero height corrected.
- Form cases: prefilled page context, invalid phone, pending save without conversion, failed save with preserved values, retry using the same UUID, one confirmed conversion and disabled repeated submission.
- Closed optional details reopen when an invalid email needs correction. Mobile actions remain stable when fields lose focus.
- Mobile menu opens and closes with Escape. Visible focus, skip link, reduced-motion rules and menu keyboard containment added.
- JavaScript syntax and whitespace checks.

This is functional coverage, not exhaustive accessibility certification or a production speed benchmark. Lazy images not loaded by the browser are outside the image check. The internal styleguide and older legal headers do not use the standard `.nav-cta .btn` component; legal quote links still lead to the form.

## Measure business results after release

Track the funnel by landing page, device and acquisition channel:

| Stage | Definition | Decision it supports |
| --- | --- | --- |
| Enquiry intent | Quote CTA, WhatsApp or call click | Which page makes the next step clear? |
| Received enquiry | Confirmed form save or sales-confirmed message/call | Did the enquiry reach the team? |
| Qualified enquiry | Sales verifies product fit, location, capacity and timing | Is the traffic commercially relevant? |
| Proposal | Budget or formal quotation actually delivered | Is follow-up converting interest into an opportunity? |
| Won project | Accepted order recorded by sales | Did the system produce revenue? |

Use lead IDs to reconcile form enquiries with sales outcomes. Keep analytics free of raw personal information; existing enhanced conversion handling stays separate from general event tracking. Review response time, received-to-qualified rate, qualified-to-proposal rate and wins weekly. Compare equivalent traffic periods and account for the sales cycle; do not treat clicks or a short-term spike as proof of revenue improvement.

Next experiments, one at a time: direct quote versus product-specific quote wording; nearby relevant case-study proof on service pages; shorter versus detailed project briefs. Select a primary qualified-enquiry metric, retain a baseline, and review enough volume before choosing a winner. A 100% conversion promise is not credible; the objective is more qualified enquiries and won projects with reliable measurement.

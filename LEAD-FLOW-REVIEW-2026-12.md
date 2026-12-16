# Lead conversion flow review — 15 December 2026

Reviewed shared header/footer and mobile CTAs, contact form and API acknowledgement contract, WhatsApp/call/email intent tracking, concept wizard, and calculator/project handoffs.

## Changes

- Contact retries reuse the lead UUID only for an identical payload. Edited details get a new UUID, matching the backend's payload fingerprint contract.
- Form submission milestones follow validation. Only a matching, saved API acknowledgement records a received lead. Analytics failures cannot reverse the saved UI state.
- Phone and optional email validation improved; ambiguous international phone numbers no longer receive an invented Pakistan prefix for enhanced conversions.
- Tool briefs retain up to 3,000 characters, matching the API limit, and open the quote section. Briefs use tab storage with a one-day lifetime; blocked storage uses a fragment captured and removed before contact-page analytics. Legacy summary/note query links remain supported and are scrubbed before analytics loads.
- Shared tool shortcuts copy current results. ROI metrics use the current calculation. The project page includes project/site/customer and attached system summaries in its handoff.
- Contact WhatsApp and email shortcuts include current form details. WhatsApp attribution is stamped idempotently after dynamic URL updates.
- Wizard validates contact details, advances on Enter before the final step, preserves relevant country/city details, and provides explicit WhatsApp retry, website submission, and edit actions. Opening WhatsApp is described as a prepared brief, never proof of receipt.
- Link tracking removes query strings and fragments, preventing enquiry bodies in click events. Storage-denied attribution no longer recurses. Dormant chat submission tracking no longer passes the answers object.
- Updated shared script cache versions across the site.

## Validation

- `npm run test:conversion`: 425 page checks across five viewport widths, form failure/retry/acknowledgement checks, mobile navigation, optional-field disclosure.
- `npm run test:lead-flows`: mocked API acknowledgement/error/rate-limit handling; unchanged and edited retries; mismatched acknowledgement; single received conversion; email link privacy; long briefs; current calculator shortcuts and attribution; wizard validation/fallback; all 13 tool handoffs; blocked storage.
- `npm run test:component-states`: 30 interactive states across mobile and desktop, selected accessibility rules and overflow checks. Requires axe-core via installed module or `AXE_CORE_PATH`.

Tests serve local files, block external traffic, and mock API responses. No real leads or messages were sent. Production Sheets delivery, GTM configuration, and completed WhatsApp/call/email conversations require separate production verification. Click intent is not a received lead; these changes do not establish a measured conversion-rate improvement.

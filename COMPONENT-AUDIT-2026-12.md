# Component design and brand-blue audit — 15 December 2026

Checkpoint `73725d6` preserves the work before the owner's blue-palette request. The subsequent blue revision is local and uncommitted. Nothing has been published.

## Design direction

The existing logo blue is now the primary action colour. Orange is removed from website UI accents, gradients, badges and tool-generated controls. Navy provides structure, ice-blue surfaces keep the interface light, and teal distinguishes engineering data. Customer logos and photography retain their original colours. Legacy `--t-warm` / `--ember` token names are compatibility aliases; their UI values are blue.

| Role | Colours | Calculated text contrast |
| --- | --- | --- |
| Primary CTA | White on `#084595` | 9.15:1 |
| CTA hover | White on `#073A83` | 10.81:1 |
| Supporting text | `#536276` on `#EAF0F7` | 5.42:1 |
| Dark-surface supporting text | `#B8C7DB` on `#071B3A` | 9.97:1 |
| Data on light surfaces | `#126579` on `#F5F8FC` | 6.23:1 |
| Dark-surface data | `#7DD8E4` on navy | Separate light token; do not reuse the dark teal |

These ratios describe the specified opaque colour pairs. They are not a blanket contrast claim for photographic backgrounds, gradients or every browser state. Primary buttons on navy also have a visible light-blue border.

## Component decisions

| Component | Presentation and behaviour |
| --- | --- |
| Navigation | Existing logo, six primary destinations, one project-quote CTA; compact mobile menu with Escape handling and keyboard containment |
| Main CTAs | Brand-blue fill, white text, darker hover, visible focus; 48 px minimum default, 44 px compact navigation buttons; homepage CTA measures about 55 px high |
| Secondary actions | Outlined or text links; quote, completed-project and engineering-tool actions remain distinct |
| Blog cards | Consistent 16:10 images, date, title, excerpt and reading link; three columns wide, two on tablets, one on phones; consistent padding and border |
| Articles | 760 px maximum reading column, 17 px body text, 1.8 line-height, underlined inline links and expandable contents; heading anchors clear the sticky header |
| Tool directory | Three task-based groups: Plan your project, Size your system, Check the details. Concise descriptions explain the input and outcome. Four-card groups use a balanced two-column desktop grid |
| Calculator controls | Visible labels, 16 px inputs, 44 px minimum buttons, selected-state borders/indicators, readable helper text; missing capacity and tariff labels fixed |
| Calculator results | Prominent value and units, separate supporting text, darker data colours on light surfaces and brighter colours on navy; rough-estimate context retained |
| Wizard | Selected/unselected options, step indicators, all five steps and final contact fields reviewed; no submission sent |
| 3D builder | Tabs, size controls and result panel reviewed; navigation buttons enlarged while retaining the existing two-pane design |
| Forms | Two required fields, optional details, visible focus, pending/confirmed/retry states; invalid optional fields reopen their disclosure |
| Footer and badges | Higher-contrast supporting copy and scope labels; cyan-on-cream and faint footer labels corrected |
| Temperature rail | Navy, cyan and blue replace the warm end; mobile strip stays navy before and after scrolling |

Live examples are in `styleguide.html`; shared rules are in `css/refinement.css` and the updated base styles. Calculator arithmetic was not changed.

## Evidence

- **425 responsive checks**: 85 pages at 320, 390, 768, 1024 and 1440 px. No document horizontal overflow, uncaught page JavaScript errors, or completed broken images detected; standard header quote destinations checked.
- **170 component audit runs**: all 85 pages at 390 and 1440 px. No detected violations in the selected axe rules: text contrast, target size, button/link names, input/select labels and ARIA attribute values.
- **30 interactive states**: five wizard steps, quick cost result and three detailed cost steps, three builder tabs, load-calculator glossary, USD ROI results and expanded article contents, at both widths. No detected violations in the selected rules or document overflow.
- **Six primary-button observations**: normal, hover and focus at both widths. Correct blue/darker-blue backgrounds, white labels, roughly 55 px height and visible focus outline.
- Form tests use mocked success/failure responses and cover preserved values, retry identity, confirmed conversion counting, invalid phone and hidden optional email validation.
- Visual review includes the home, contact, blog directory, article, tool directory, calculator and builder screens. Final blue previews are saved in `_audit/components-2026-12-15/blue-*.png`.
- Source scan found no remaining saturated orange hex values in the website HTML/CSS/JS after replacing the last tool-banner gradient endpoint. This excludes photographs, customer logos, archived documents and third-party resources.

## Limits and repeatability

Axe reports some contrast cases as incomplete, including gradients, images, pseudo-elements, symbols and overlapping content. Those are not counted as automated passes. The palette calculations and selected visual checks supplement the automated checks; this is not an accessibility certification or a claim that every possible input, device and interaction has been tested.

The browser harness blocks external traffic, including fonts and analytics. Checks use local fallback fonts, local assets and mocked lead delivery. Production font metrics, real delivery, Core Web Vitals and business conversion gains still need post-release measurement.

Run `npm run test:conversion`, `npm run test:components`, and `npm run test:component-states`. Install Playwright/Chromium and axe-core, or supply `PLAYWRIGHT_MODULE` and `AXE_CORE_PATH` for existing installations. Page observations: `_audit/components-2026-12-15/all.json`; interactive observations: `states.json`; layout observations: `_audit/redesign-2026-12-15/results.json`. Artifacts and audit scripts are excluded from deployment.

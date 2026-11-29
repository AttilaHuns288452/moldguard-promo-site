# MoldGuard QA log

## Round 0: baseline and research, 2026-11-29

### Scope

Read-only baseline of the local static repository at commit `805ff9b`, plus browser inspection of the GitHub Pages deployment and the separate `moldguard-web.vercel.app` reference build.

### Verified baseline findings

- The local repo exists at `/home/attila/Documents/Projects/moldguard-promo-site`; no clone was made.
- The local site is static HTML and shared CSS with five HTML pages.
- Primary `Get Started` links go to `download.html`, which is an app handoff rather than a quote path.
- The QR payload and both store badges point back to the download page.
- The contact form uses `mailto:` and has no loading, success, or error state.
- The landing page repeats the loop in the Meet section, the open data-flow disclosure, and `Sense. Score. Act.`.
- The local site uses `pod-hero.png`, `pod-meet.png`, and `pod-bath.png` as separate product-image assets.
- The mobile header wraps the navigation into a second row instead of using a menu.
- The local claim register says pricing, final proof, store listings, warranty, and several technical details remain unresolved.
- The Vercel build is a separate, newer React reference with a richer product explainer and a displayed one-time price. The local repo remains the source of truth for this redesign, and the displayed price is not imported without claim-register approval.

### Research decisions

- Primary CTA: `Request a quote`.
- App route: secondary `View the app`.
- Public price: not shown until approved.
- Accent: indigo, matching the current rendered local CSS and user brief.
- Device story: one authored device treatment and one coherent illustrative app story.
- Full data-flow diagram: move to `how-it-works.html` and keep closed by default.

### Round 0 status

Research complete. Implementation and browser QA pending. No source files changed in this round; research artifacts added: `RESEARCH.md`, `SOURCES.md`, `DIRECTION.md`, and this log.

## Round 1: conversion and content implementation, 2026-11-29

### Changed

- Primary CTA is now `Request a quote` and leads to `contact.html`.
- Existing MoldGuard Google Form is wired through `formResponse` with the verified public field mapping, no-cors submission, loading/success/error states, honeypot, and direct email fallback.
- Download page now clearly says store listings are coming soon. Store badges are non-clickable pending artwork, not fake download links.
- Landing page has a proof strip, earlier ownership section, condensation image, one consistent `pod-hero.png` device image, and one concise landing loop linked to the detailed How it works page.
- Full data-flow diagram is closed by default on `how-it-works.html`.
- Unsupported weather, hardware-model, tank-size, threshold, offline, and unapproved implementation claims were removed or qualified as pending/quote-confirmed.
- Mobile nav is a one-row menu with Escape and link-close behavior. Desktop/mobile controls were raised toward a 44px target, and footer disclaimer text was enlarged on mobile.
- Metadata is consistent across the five content pages; how-it-works uses `og:type=website`.

### Verification

Static checks passed:

- `git diff --check`
- `node --check site.js`
- Python compilation for `build-figma-board.py` and `generate_qr.py`
- Python `html.parser` parsing for all six HTML files
- Static source scan: no missing local references, masked phone hrefs, `mailto:` form action, open landing flow details, old pod variants, `Get Started` primary CTA, or `og:type=article` in source pages

Direct Chromium smoke passed:

- 25 cases: five content pages at 1440, 1024, 768, 390, and 360px
- Zero horizontal overflow
- Zero missing alt text
- Zero console errors or page errors
- Zero canonical/OG URL mismatches
- Mobile menu open and Escape-close behavior verified at 390px and 360px
- Google Forms submission intercepted locally with the exact name, email, phone, role, message, and `fvv/pageHistory/fbzx` fields. No real submission was sent.

### Remaining verification caveats

- The direct Chromium results reported lazy images as incomplete when captured immediately after navigation in some cases. The source paths exist and static HTTP checks return 200; the images should be rechecked with a wait-for-naturalWidth assertion in the next pass.
- The raw tap-target scan intentionally counts decorative/hidden honeypot and inline text links, so it is not a clean WCAG target-size verdict. Primary buttons, menu, logo, nav links, and footer links use the 44px system target. A final audit should exclude hidden honeypot controls and non-control inline links before scoring.
- Full visual review was performed on fresh desktop and mobile screenshots. Remaining design cap: synthetic placeholder imagery and pending store listings reduce credibility until real assets/URLs exist.

## Round 2: cleanup pass, 2026-11-29

- Removed remaining unsupported visible claims from feature/how-it-works copy, including weather foresight, exact component models, exact tank size, unapproved thresholds, offline behavior, and unverified fulfillment wording.
- Raised desktop nav/logo hit areas and mobile footer disclaimer size.
- Tightened ownership/proof spacing and clarified app mock/demo labels.
- Replaced the misleading “mold-free” contact heading with “From message to quote”.

## Round 3: final browser and visual QA, 2026-11-29

- **Canonical screenshots:** the final browser run writes the responsive evidence set under `.qa/final-round/` (25 viewport PNGs plus fresh mobile spot-check PNGs and `results.json`). These are local QA evidence and are not yet committed.

Fresh direct Chromium run after the cleanup loop:

- 25 cases: five content pages at 1440, 1024, 768, 390, and 360px.
- Zero horizontal overflow.
- Zero broken images after scrolling lazy assets into view.
- Zero missing alt text.
- Zero console errors or page errors.
- Zero canonical/OG mismatches.
- Zero sub-44px visible controls after excluding the intentionally hidden honeypot input.
- Mobile menu open and Escape-close verified at both mobile widths.
- Google Forms request intercepted locally with exact name, email, phone, role, message, and `fvv/pageHistory/fbzx` fields. No real request was submitted.

Fresh desktop and mobile screenshot review found no release-blocking layout, overflow, or shell defects. Remaining honest product-quality cap: the device and app visuals are illustrative placeholders, store listings are not live, and public pricing remains unresolved.

## Round 6: final legacy verification, 2026-11-29

The tracked static pages were re-read after the alignment pass. Residual scans across served HTML and `site.js` found no old CTA labels, external-dehumidifier wording, multi-room claims, fake store destinations, numeric threshold bands, or stale developer app labels. The remaining `mailto:` links are intentional direct fallback links; the form itself posts to Google Forms.

Additional checks:

- `git diff --check` pass.
- `node --check site.js` pass.
- HTML parsing, link/asset scan, canonical/OG scan and no-store-href scan pass.
- Existing final-round evidence remains preserved; no real Google Forms enquiry was submitted.


### Scope

Aligned the tracked legacy static GitHub Pages surface to the current canonical product facts from the sibling product: one small enclosed room, built-in thermoelectric dehumidifier, one-time price PHP 9,994, no subscription, app access by request, no public numeric threshold, and no live app-store links. Existing untracked QA and Figma artifacts were preserved.

### Changed

- Replaced external, connected, paired, and customer-supplied dehumidifier language with the built-in thermoelectric model.
- Reframed the site around one small enclosed room and removed the visible multi-room/multi-unit FAQ claim.
- Kept every primary CTA as `Request a quote` to `contact.html`; changed the contact closing secondary action to `View the app` and removed the direct-email CTA from that button position.
- Updated app-page title, metadata, and visible copy to say no live app-store listings exist and access is provided by request. Store badges remain non-clickable placeholders.
- Removed visible numeric risk examples and threshold-style copy from customer-facing mocks where they conflicted with the current boundary. Kept only qualitative or explicitly illustrative demo labels.
- Added the canonical one-time price where the current product facts require it. No unqualified customer-facing dimensions were added.
- Updated PRODUCT.md, messaging.md, README.md, and this log to match the current product facts and static-site contract.

### Verification

Fresh verification for this round:

- `git diff --check`
- `node --check site.js`
- `python3 -m py_compile build-figma-board.py generate_qr.py`
- HTML parse, local-link, local-asset, canonical/OG, CTA, form-action, store-badge, and residual source scans: 6 pages parsed, 96 local references, 84 anchors, 10 primary CTAs, 5 canonical/OG sets, 2 badges, and 8 preserved artifacts checked
- Existing Playwright QA availability checked; no project Playwright test suite is present in this static repository. Existing `.qa/final-round/` artifacts were preserved and not treated as a fresh run.
- No real Google Forms submission was sent.

### Remaining risks

- Device and app visuals remain illustrative placeholders.
- App-store listings and URLs are not live; the QR remains a page handoff.
- Delivery, warranty, service, and final production details remain quote-confirmed.
- Legacy untracked Figma/QA artifacts may contain older copy, but they were explicitly preserved and are not served as the canonical root pages.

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

## Round 4: performance and final polish, 2026-11-29

- Converted the main local raster assets to WebP and added a hero preload/fetch priority hint.
- Fixed the mobile menu button accessible-name audit by keeping its visible `Menu` label as its accessible name.
- Lighthouse home-page run: Performance 94, Accessibility 100, Best Practices 100, SEO 100.
- Lighthouse metrics: LCP 2.5 seconds, FCP 2.5 seconds, CLS 0.012, total transfer approximately 344 KiB.
- Re-ran the 25-case Chromium matrix after the final changes: zero overflow, broken images, missing alt text, console/page errors, visible small controls, or canonical mismatches. Google Forms interception still passed with the expected fields.

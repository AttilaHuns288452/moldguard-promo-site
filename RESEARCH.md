# MoldGuard redesign research

Research date: 2026-11-29

## Scope and evidence rule

This research supports a static marketing-site redesign for Filipino renters, homeowners, dormitories, and small-property managers. Vendor pages are evidence of presentation patterns, not independent proof of their claims. MoldGuard claims remain governed by `messaging.md`; no research source authorizes new MoldGuard capabilities, performance figures, testimonials, or pricing.

## Ten findings and the decisions they drive

### 1. Climate context makes the problem legible, but does not validate an algorithm

PAGASA describes the Philippines as tropical and maritime, with average monthly relative humidity from 71% in March to 85% in September. CDC and EPA both frame moisture control as central to preventing indoor mold, with different general guidance around humidity. These are context and maintenance sources, not MoldGuard validation data.

**Decision:** Explain why persistent moisture matters, but do not claim a universal mold threshold or imply that a dashboard score diagnoses mold.

Sources: [PAGASA](https://pagasa.dost.gov.ph/information/climate-philippines), [CDC](https://www.cdc.gov/mold-health/about/index.html), [EPA](https://epa.gov/mold/brief-guide-mold-moisture-and-your-home).

### 2. Strong hardware pages lead with an outcome, then expose the mechanism

Airthings, Awair, ecobee, Nest, and Molekule make the product understandable through an outcome, sensor or system explanation, compatibility, installation, and maintenance information.

**Decision:** The hero should state the damp-room problem and the closed-loop response. The first supporting section should show what MoldGuard senses and what happens next, not six equal feature cards.

Sources: [Airthings](https://airthings.com/wave-mini), [Awair](https://getawair.com/products/element), [ecobee](https://ecobee.com/en-us/smart-thermostats/smart-thermostat-enhanced), [Nest](https://store.google.com/product/nest_learning_thermostat?hl=en-US), [Molekule](https://molekule.com/products/pecoair-basic).

### 3. A score is useful only when the visitor understands the action it drives

Airthings and Oura use scores or indicators as a translation layer between sensor data and an action. Oura also states a clear non-diagnostic boundary.

**Decision:** Keep one illustrative `38/100` readout, label it as demo data, and place it beside a plain explanation of the Sense, Score, Act, Report loop. Do not add unvalidated thresholds or colored danger lamps.

Sources: [Airthings](https://airthings.com/wave-mini), [Oura](https://ouraring.com/how-it-works), `messaging.md` C2-C3 and R3.

### 4. Pre-launch products can earn trust through transparent evidence instead of invented proof

The benchmark pages reduce uncertainty through specs, compatibility, setup, app behavior, maintenance, support, warranty, and service terms. Reviews and customer counts are not the only proof layer.

**Decision:** Add a compact evidence-and-limits treatment using only verified states: measured or sourced hardware facts, demonstrated UI behavior, illustrative mock data, and clearly unconfirmed items. Do not create reviews, case studies, certifications, accuracy figures, uptime, or user counts.

Sources: [Airthings](https://airthings.com/wave-mini), [Awair](https://getawair.com/products/element), [Nest](https://store.google.com/product/nest_learning_thermostat?hl=en-US), `messaging.md` deliberate omissions.

### 5. Local technical products can show specifications without looking like enterprise software

Packetworx and CHERRY present environmental sensing and local use cases with concrete measurements and device behavior.

**Decision:** Use plain-language sensor and ownership details, with the local contact identity and quote process visible. Avoid enterprise jargon and do not imply compatibility with third-party ecosystems not listed in the claim register.

Sources: [Packetworx](https://packetworx.com/use-cases/), [CHERRY](https://cherry.com.ph/products/cherry-smart-air-quality-sensor), [Aqara](https://www.aqara.com/en/product/sensor/).

### 6. The current conversion path fails at the first important decision

The current static site sends `Get Started` to `download.html`, the app handoff. The QR and both store badges also point back to the same page. The contact form posts to `mailto:` and has no visible success or error state.

**Decision:** Make `Request a quote` the single primary action across the site. Keep the app page as a secondary route. Use one hosted form endpoint constant with native validation, loading, success, error, honeypot, and visible email fallback. Store badges remain visibly `Coming soon` until real listings exist.

Sources: current local HTML inspection, `README.md`, [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), [Formspree HTML forms](https://help.formspree.io/articles/building-your-form/building-an-html-form).

### 7. Visual differentiation should come from product evidence and one signature motif

The current landing page uses multiple generated pod images and repeats the loop in `Meet MoldGuard`, the open data-flow diagram, and `Sense. Score. Act.` The Vercel reference build has a stronger product-story sequence, but it is a separate React application.

**Decision:** Use one authored device artwork system consistently, keep the Mold Risk Index as the single signature motif, merge the landing-page loop into one section, and move the full diagram to `how-it-works.html` in a closed disclosure.

Sources: current local asset and DOM inventory, [Airthings](https://airthings.com/wave-mini), [Aqara](https://www.aqara.com/en/product/sensor/).

### 8. Accessibility is a usable floor, not a reason to shrink the design

WCAG 2.2 AA requires 4.5:1 normal-text contrast, 24 by 24 CSS pixel target size with exceptions, focus visibility, and reflow. The site aims higher for important actions with 44px controls and 16px mobile body text.

**Decision:** Replace the two-row mobile nav with a single-row menu button, make interactive targets at least 44px where practical, preserve visible focus, and keep the comparison table as an intentional horizontal region rather than causing document overflow.

Sources: [W3C WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/), [target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html), [contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow).

### 9. Performance work should target real metrics, not a vanity score

web.dev defines good Core Web Vitals at the 75th percentile as LCP at or below 2.5 seconds, INP at or below 200 milliseconds, and CLS at or below 0.1.

**Decision:** Keep the site static, give images dimensions, avoid layout-shifting font and image behavior, reduce duplicate CSS, and test the local page with browser timing and network evidence. Do not claim Lighthouse 95+ until a real run produces it.

Source: [web.dev Web Vitals](https://web.dev/articles/vitals).

### 10. Real price, proof, delivery, and store listings are owner-held facts

The newer Vercel reference displays a one-time price, but the local claim register explicitly says no pricing number is approved. No real customer proof, store listing, final warranty, or fulfilment terms are established in the local evidence.

**Decision:** Keep the public static site quote-led and honest. Put `real price`, `form endpoint ownership`, `final device image`, store links, and fulfilment terms in the needs-from-owner list. Do not display the Vercel price as if it were approved for this repo.

Sources: current local `messaging.md`, current local `PRODUCT.md`, `moldguard-web.vercel.app`, [DTI Trustmark](https://trustmark.dti.gov.ph/).

## Deliberately not copied

- No red, yellow, or green risk-lamp system from Airthings. MoldGuard uses text, weight, contrast, and the approved indigo palette.
- No energy-saving or clinical outcome claims from ecobee, Nest, Eight Sleep, or Oura.
- No third-party ecosystem compatibility from Aqara unless the team confirms it.
- No fake reviews, customer logos, user counts, certifications, or field-performance figures.
- No payment marks such as GCash, QR Ph, COD, or cards until the method is actually enabled.
- No subscription tiers, premium plans, or fabricated price.
- No gradient blobs, glass panels, glowing decoration, emoji icons, or generic three-card feature grids.

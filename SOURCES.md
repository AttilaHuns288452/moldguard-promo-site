# MoldGuard site research sources

Research date: 2026-11-29

This file records sources used for the redesign direction. Vendor pages describe their own products and are not independent validation of MoldGuard.

## Product and category benchmarks

- [Airthings Wave Mini](https://airthings.com/wave-mini): category reference for mold-risk indication, humidity, temperature, VOC context, app and dashboard behavior, specifications, price, placement, and warranty presentation.
- [Awair Element](https://getawair.com/products/element): sensor specifications, device and app feedback, notifications, connectivity, power, and consumer product pricing presentation.
- [Molekule PECOAir Basic](https://molekule.com/products/pecoair-basic): explicit operating modes, app behavior, maintenance, room coverage, noise, and warranty presentation.
- [ecobee Smart Thermostat Enhanced](https://ecobee.com/en-us/smart-thermostats/smart-thermostat-enhanced): outcome-led product framing, compatibility, installation, app control, warranty, and footnoted claims.
- [Google Nest Learning Thermostat](https://store.google.com/product/nest_learning_thermostat?hl=en-US): compatibility checking, installation support, system requirements, accessories, and purchase reassurance.
- [Eight Sleep Pod](https://eightsleep.com/sleep-quality): component architecture, automatic intervention, limitations, trial, shipping, returns, and warranty information.
- [Oura: How it works](https://ouraring.com/how-it-works): score-to-guidance framing and explicit non-diagnostic health boundary.
- [Aqara smart sensors](https://www.aqara.com/en/product/sensor/): sensor catalog, hub relationship, remote alerts, and if-then automation explanation.
- [Aqara hubs](https://www.aqara.com/en/product/hub/): ecosystem and compatibility presentation. Used as a boundary, not as a capability source for MoldGuard.

## Philippine context

- [PAGASA: Climate of the Philippines](https://pagasa.dost.gov.ph/information/climate-philippines): official climate context. PAGASA describes a tropical, maritime climate and reports average monthly relative humidity ranging from 71% in March to 85% in September. These are outdoor climate averages, not universal indoor readings.
- [Packetworx use cases](https://packetworx.com/use-cases/): Philippine IoT context showing environmental and operational monitoring use cases.
- [Packetworx and PAGASA](https://packetworx.com/packetworx-collabs-with-pagasa-to-facilitate-weather-tech-for-agriculture): local IoT and weather-technology context.
- [CHERRY Smart Air Quality Sensor](https://cherry.com.ph/products/cherry-smart-air-quality-sensor): Philippine consumer-facing sensor specification and app presentation.
- [CHERRY health and wellness collection](https://cherry.com.ph/collections/health-and-wellness): listing-level price observation for a comparable Philippine sensor. It is not a market average and may change.
- [DTI E-Commerce Trustmark](https://trustmark.dti.gov.ph/): official Philippine trust and e-commerce context. No Trustmark is implied for MoldGuard.
- [BSP QR Ph FAQ](https://www.bsp.gov.ph/Media_and_Research/Primers%20Faqs/QR_Ph_P2M_FAQs.pdf): official QR Ph payment-standard context. Payment marks will not be shown until a method is actually enabled.

## Mold and moisture guidance

- [US EPA: A Brief Guide to Mold, Moisture and Your Home](https://epa.gov/mold/brief-guide-mold-moisture-and-your-home): moisture-control framing and the need to fix the underlying moisture problem. Used to avoid miracle or cleanup claims.
- [CDC: Mold](https://www.cdc.gov/mold-health/about/index.html): prevention guidance, the recommendation to keep home humidity no higher than 50%, and the statement that mold cleanup and the moisture problem both matter. This is public-health guidance, not MoldGuard validation or a universal algorithm threshold.

## Accessibility and performance

- [W3C: What's New in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/): WCAG 2.2 status and focus-not-obscured guidance.
- [W3C: Target Size Minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html): AA target-size minimum of 24 by 24 CSS pixels with exceptions, and the 44 by 44 enhanced target-size reference. This site aims for 44px controls for important actions.
- [W3C: Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html): 4.5:1 for normal text and 3:1 for large text.
- [W3C: Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow): single-axis reflow requirement at narrow widths.
- [web.dev: Web Vitals](https://web.dev/articles/vitals): current good Core Web Vitals targets at the 75th percentile: LCP at or below 2.5 seconds, INP at or below 200 milliseconds, and CLS at or below 0.1.

## Static forms and hosting

- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages): GitHub Pages serves static HTML, CSS, and JavaScript from a repository.
- [Formspree HTML forms](https://help.formspree.io/articles/building-your-form/building-an-html-form): hosted endpoint requirements for static HTML forms and named fields.
- [Formspree honeypot filtering](https://help.formspree.io/articles/building-your-form/honeypot-spam-filtering): `_gotcha` honeypot field behavior.

## Local project evidence

- `PRODUCT.md`: product model, audience, current capabilities, and claim boundaries.
- `messaging.md`: C1-C22 claim register, deliberate omissions, and open questions.
- `DESIGN.md`: current rendered indigo system, typography, imagery, and static/Figma constraints.
- `moldguard-web.vercel.app`: newer React reference build inspected in a real browser on 2026-11-29. It has a richer product explainer and a one-time price presentation, but the local static repository remains the source of truth for this task. Its price is not imported because the local claim register says pricing is unresolved.

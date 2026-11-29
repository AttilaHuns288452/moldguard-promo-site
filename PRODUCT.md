# MoldGuard Product Brief

## Purpose

MoldGuard is a one-time hardware purchase for keeping one small enclosed room under control: room sensing, a Mold Risk Index, a built-in thermoelectric dehumidifier, and a companion app included with the device. The public site is a sales funnel: every path ends at a conversation or quotation request, never checkout.

## Offer

- One business model: a one-time hardware sale. **PHP 9,994**, one payment, no subscription or monthly monitoring fee.
- Retail availability, certification, delivery, warranty, and service terms are confirmed in a written quotation. No payment is taken on this site.
- The device is scoped to **one small enclosed room**. Do not claim whole-house, open-plan, multi-room, or multi-unit coverage.
- The product includes its own **built-in thermoelectric dehumidifier**. Do not describe it as controlling an external, paired, or customer-supplied dehumidifier.
- Customer-facing enclosure dimensions may use **Approx. 318 × 255 × 159 mm** only when qualified as a source measurement from the supplied GLB; otherwise omit them.
- The exact numeric automation threshold is unresolved and is not customer-facing. Use qualitative risk language instead.
- Not a mold diagnostic and no guaranteed prevention. Existing mold requires professional remediation.
- App/dashboard values remain illustrative and labelled. The companion app is included with the device; the site does not ask visitors to request separate access.

## Copy and claims

- The legacy surface uses the pages in this repository directly. Keep its static HTML/CSS/vanilla JS architecture.
- Every primary CTA says `Request a quote` and points to `contact.html`. `View the app` is secondary and points to `download.html`.
- Store badges are non-clickable placeholders until real listings exist.
- The contact form keeps its Google Forms transport and mailto fallback. A sent submission means only that the request left the browser.

## Users

- Renters and small property owners dealing with one humidity-prone enclosed room.
- Larger households, dormitories, property managers, and multi-room views are future or planned scope, not current product claims.

## Positioning

MoldGuard is presented as a system that reasons about humidity, temperature, and sustained exposure instead of reacting to one number. It is not a mold diagnostic and does not replace professional inspection.

## Information architecture

| Route | Purpose |
|---|---|
| `/` | Outcome-led hero, one-room product story, ownership model, price, and quote action |
| `/features` | Mold-specific intelligence, built-in dehumidification, comparison, and limitations |
| `/how-it-works` | Sense → analyze → respond → protect loop, one-room setup, and FAQ |
| `/contact` | Quotation request, direct contact, next steps, and team |
| `/download` | Companion app included with MoldGuard; QR handoff and illustrative app screens |

## Technical status

- Stack: static HTML/CSS and vanilla JavaScript.
- Contact: Google Forms when configured, with a mailto fallback. The response is not stored by this site.
- Dashboard and app values are illustrative demo data and are labelled as such in the UI.

## Source and uncertainty register

- Canonical product facts are maintained in the sibling React product brief and messaging register.
- The supplied GLB is the source measurement for the qualified approximate dimensions.
- Do not convert planned features, unresolved BOM details, or numeric mock values into unqualified production claims.

## Current acceptance criteria

- Every route renders without horizontal overflow.
- One small enclosed room, built-in thermoelectric dehumidifier, PHP 9,994 one-time price, no subscription, companion app included with the device, and no separate app-access request remain consistent.
- Demo values remain explicitly illustrative.
- Forms expose labels, validation, and a truthful fallback.
- Static checks and browser QA run before release.

# MoldGuard — Promo Site

Promotional website for **MoldGuard**, a one-time hardware product for **one small enclosed room**. The unit monitors room conditions, scores sustained mold risk, and responds with a **built-in thermoelectric dehumidifier**. Current price: **PHP 9,994**, with no subscription. Companion app access is provided by request.

Live: https://attilahuns288452.github.io/moldguard-promo-site/

## Pages

| File | Page | Sections |
|---|---|---|
| `index.html` | Landing | one-room product story · price · ownership · quote CTA |
| `features.html` | Features | risk engine · built-in dehumidification · comparison · limitations |
| `how-it-works.html` | How it works | closed loop · one-room setup · FAQ · CTA |
| `contact.html` | Contact | quote form · direct channels · next steps · team roster |
| `download.html` | Companion app | QR handoff, included-with-device copy, illustrative app screens, and no separate access request |

## System

Static HTML + one shared stylesheet (`site.css`) and a small vanilla script (`site.js`) for the mobile menu and Google Forms contact state. There is no build step. Contact-form field mapping and the browser-only success boundary are documented in [`GOOGLE-FORM.md`](GOOGLE-FORM.md).

Figma-safe by construction: static layouts, authored SVG, no animation-dependent content. The import-ready board is regenerated with:

```
python3 build-figma-board.py    # -> figma/MoldGuard_All_4.html (5 frames, 1280px)
```

Untracked QA and Figma artifacts are preserved and are not part of this alignment round.

## Conversion contract

Every primary CTA says `Request a quote` and points to `contact.html`. `View the app` is secondary. The app page states that no live app-store listings exist and that access is provided by request. Store badges remain non-clickable placeholders until official URLs exist. The contact form uses Google Forms, not a `mailto:` form action.

## Content governance

Current product facts and visible claim boundaries are maintained in [`PRODUCT.md`](PRODUCT.md) and [`messaging.md`](messaging.md). No numeric risk threshold or multi-room claim is customer-facing. Approximate dimensions appear only when qualified as a source measurement.

## QR / store links

`generate_qr.py` generates the QR handoff. Its destination is the `APP_DOWNLOAD_URL` constant. It currently points to the app-access page because no live app-store listing exists. Regenerate after changing:

```
python3 generate_qr.py
```

## Status

Legacy static GitHub Pages surface aligned to the current product facts. Remaining product-quality limits are illustrative imagery, pending store URLs, and quote-confirmed delivery/service details.

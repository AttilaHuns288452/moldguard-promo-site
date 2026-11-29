# DESIGN.md — MoldGuard promo site

Recorded from the built pages, not intentions. Any new page or section on this
site inherits this system; changes here are system changes.

## World

**Clean, clinical, trustworthy, domestic.** The site should read like a real
consumer IoT product company, with the clarity of Google-Nest-style product
sites. Deep blue + warm off-white dominant; **indigo is the only loud accent**
(palette taken from the Canva deck: paper `#F2EFEB`, deep `#1E3680`, accent
`#3F51B5`). App-screen mocks use the deck's light screens (`#EAF1F4` base,
white cards, black phone frames).
Severity (risk states) is communicated through typography and contrast only,
never colored lamps. Precision is kept; the instrument-station theme is gone.

## Color tokens (site.css `:root`)

| Token | Value | Role |
|---|---|---|
| `--paper` | `#F2EFEB` | warm off-white page ground (Canva reference) |
| `--paper-deep` | `#EAE6E0` | subtle alternating band tint |
| `--surface` | `#EFECE7` | inputs, subtle fills |
| `--card` | `#ffffff` | cards, showcase panels |
| `--line` / `--line-strong` | `#E3DED6` / `#CCC5BA` | hairlines, borders |
| `--deep` / `--deeper` | `#1E3680` / `#16296B` | deep blue dark: CTA band, footer, headings (`--deeper` = footer/phone-inset only) |
| `--accent` | `#3F51B5` | **MoldGuard indigo — THE accent:** primary CTA, key data, active states |
| `--accent-ink` | `#2F3F9E` | indigo on light backgrounds; CTA fill (white text 9:1) |
| `--ink` / `--ink-2` / `--ink-3` | `#2B2B2B` / `#555555` / `#777777` | body text / secondary / muted |
| `--ink-soft` / `--ink-strong` | `#777777` / `#555555` | aliases of the muted grays — kept for token-name compatibility with the other pages |
| `--on-dark` / `--on-dark-2` | `#E8EAF6` / `#AAB6E4` | text on the deep blue bands |
| `--beige` | `#F7F8F6` | LEGACY ALIAS = `--paper`; existing band rules collapse into the foundation |
| `--amber` / `--coral` / `--ok` | `#d9973b` / `#c25a41` / `#3d8f6a` | RETIRED — definitions kept only for token history; no rule may reference them |

**Simplified 4-role palette:** PAPER (`--paper`/`--paper-deep`/`--card`) ·
DARK (`--deep`/`--deeper`) · INK (text grays) · INDIGO (`--accent`/`--accent-ink`).
The page must read deep blue + warm off-white dominant, indigo as the only loud
accent. No color carries a "narrative" role: no sky environment graphics.

**Severity-via-typography rule:** risk severity (Safe / Watch / Act) is communicated only through label text, type weight, and background intensity in the neutral/indigo range, never through amber/coral/green lamps.

Contrast (measured): ink on paper 12.4:1 · ink-2 on paper 6.5:1 · accent-ink on
paper 7.9:1 · white on accent-ink (CTA) 9.0:1 · on-dark-2 on deep 5.6:1.

Elevation: **flat by default**. Borders carry structure; the only shadow is on
the hero showcase panel (`--shadow-card`) and raised phone mocks
(`--shadow-pop`). Radii: 8px controls, 12px cards, one 20px hero showcase panel.

## Typography

- **Display:** Bricolage Grotesque 650–700, tracking −.03em, clamp(2.5→4.1rem) h1.
- **Text:** Figtree 400–700, body 16.5px/1.6.
- **Mono:** Spline Sans Mono, **measurements and row indices only**. Customer-facing mock risk values are illustrative and should be labelled as demo data rather than presented as a published scale. Everything else (labels, captions, fine print, tags) is Figtree. No mono eyebrows/kickers.

## Components (all in site.css)

Sticky header · logo (shield-arc mark + wordmark) · buttons
(`--accent-ink` primary, ghost, light-on-dark; 9–10px radius; labels name the
action: "Request a quote") · editorial numbered lists (`.problist`: 2-col hairline
grid, mono index + title + one sentence) · alternating solution rows
(`.solrow`: large visual + number + title + one line, left/right alternating) ·
numbered steps (`.steps3`: hairline top rule, 01/02/03 columns) · features
list (`.featlist`: two-column numbered rows) · tide-table rows (`.rows`/
`.row`, shared grammar) · dashboard mock (`.dash`: trend line + plain-text one-room states, Safe/Watch/Act labels via typography) · phone mocks (`.phone-ui`, `.showcase-phone`: app name, illustrative one-room status, plain-text device state) · simplified device SVG (clean body, grille, single indigo status LED —
no control-panel readout, no gauge) · photos with plain figcaption (no float
status cards) · statement band (`.statement`, features page) · comparison
table (`.ours-tag` pill, features page) · accordions · forms · roster · deep-blue
CTA band (`.cta-band`, no bezel ornament) · footer (deep blue, Figtree fine print).

**No chips, no lamps, no speclines, no kickers, no floating status labels.**
Nothing decorative survives: every element either carries data or structures
content.

## Distribution (treat it like a real website)

Every page ships: canonical URL, full Open Graph + Twitter `summary_large_image`
card pointing at `assets/og-card.png` (1200×630, rendered from the site's own
palette/type — regenerate by re-screenshotting if the hero story changes),
per-page meta description, favicon. Repo root: `robots.txt` + `sitemap.xml`
(listing the bare directory URL as home), `404.html` (on-brand, noindex),
`.nojekyll`. Canonical home = `.../moldguard-promo-site/` (no `index.html`).

## Imagery

- **Photography:** real category photos, downloaded to `assets/` (no
  hotlinking): bathroom, window/bathroom, purifier/bath, condensation, living
  room. All are **placeholder** material — footer says so on every page;
  replace with product/team photography when it exists.
- **Device/UI:** authored SVG (clean device render, dashboard, phone) — never
  photos of other brands' devices.
- **QR:** `download-qr.svg`, generated by `generate_qr.py`. Payload = `APP_DOWNLOAD_URL` constant, currently the app-access page as a handoff placeholder. Retarget only when a real app-access route or store listing exists.
- **Store badges:** official artwork only, retained as non-clickable placeholders until official URLs exist. `assets/appstore-badge.svg` and `assets/google-play-badge.png`.

## Voice & claims

Messaging is frozen to `messaging.md` C-register. Risk states use Safe / Watch / Act. Any numeric mock value is illustrative demo data and must be labelled. No em dashes in visible copy; sentences are short, benefit-first, plain product-team voice.

## Page inventory

index — the landing content sections: (1) light editorial hero (category line,
h1, one paragraph, Request a quote + app secondary link, showcase panel with
device image + one-room app status), (2) proof strip and problem (4-item editorial
numbered list with condensation context), (3) solution "Meet MoldGuard." with
the consistent illustrative device placeholder, (4) "Sense.
Score. Act." 3-step section, (5) features (6-item editorial two-column list),
(6) own-it band, (7) where-it-lives photo section, (8) deep-blue final CTA. The
Mold Risk Index panel moved to features.html; the ecosystem/system diagram
moved to how-it-works.html.

features (duo: qualitative risk dial + VOC, rows, statement, comparison, spec
accordions) · how-it-works (loop diagram, 4 stages alternating, setup rows,
wide photo, FAQ) · contact (Google Forms enquiry form, direct fallback,
channel rows, 3-step rows, roster of 8) · **download** (app access by request,
QR card and non-clickable pending store badges). Every primary "Request a quote" leads to
`contact.html`.

## Motion

The site is static. There are no CSS animations, transitions, or keyframes.

## Accessibility floor

Body text ≥4.5:1 (measured ratios above). Focus-visible 2.5px indigo ring
everywhere. Decorative SVGs `aria-hidden`; photos carry real alt text; QR
labeled as placeholder. Forms use real labels + required. Skip link on every
page.

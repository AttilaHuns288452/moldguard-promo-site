# MoldGuard visual and conversion direction

Status: approved working direction for the static redesign, 2026-11-29.

## Positioning

MoldGuard watches the conditions that make a damp room risky, scores the pattern over time, and can switch a connected dehumidifier on before visible mold becomes the first signal.

This is an environmental monitoring and prevention prototype. It is not a mold diagnostic and does not replace inspection or cleanup.

## One primary action

**Request a quote** is the only primary conversion action. It leads to the contact form. The form asks about the visitor's space and explains what happens next. The app page is secondary and must never be the destination of the main CTA.

No retail price is shown until the team approves a public number in `messaging.md`. The quote page may explain fixed-fee ownership and no subscription, but it must not invent a price.

## Page jobs

- `index.html`: make the problem, closed-loop product, ownership model, and quote action clear within the first screen and first two sections.
- `features.html`: prove what is sensed, how the score is formed, what the system can do, and what remains a limitation.
- `how-it-works.html`: explain Sense, Score, Act, and Report with the full data-flow diagram behind a closed disclosure, then answer setup questions.
- `contact.html`: collect a qualified quote enquiry with a working hosted form state and visible direct contact fallback.
- `download.html`: secondary app handoff. QR and store artwork are clearly labelled as pending until real listings exist.

## Visual identity

### Palette

Warm paper and white carry most of the surface. Deep blue supplies authority and dark bands. Indigo is the only loud accent and appears in the primary action, key score data, links, and the single device status light.

| Token | Value | Role |
|---|---|---|
| `--paper` | `#F2EFEB` | page ground |
| `--paper-deep` | `#EAE6E0` | alternate band |
| `--surface` | `#EFECE7` | input and quiet fill |
| `--card` | `#FFFFFF` | cards and panels |
| `--line` | `#E3DED6` | borders |
| `--line-strong` | `#CCC5BA` | strong borders |
| `--deep` | `#1E3680` | headings and dark bands |
| `--deeper` | `#16296B` | footer and phone chrome |
| `--accent` | `#3F51B5` | indigo accent |
| `--accent-ink` | `#2F3F9E` | accessible indigo action fill |
| `--ink` | `#2B2B2B` | body text |
| `--ink-2` | `#555555` | secondary text |
| `--ink-3` | `#666666` | muted text |
| `--on-dark` | `#E8EAF6` | text on dark surfaces |
| `--on-dark-2` | `#AAB6E4` | secondary text on dark surfaces |

Do not introduce teal, amber, coral, green, gradient backgrounds, glow effects, or decorative color roles.

### Type and spacing

- Display: Bricolage Grotesque, 650 to 700.
- Text: Figtree, 400 to 700.
- Mono: Spline Sans Mono only for measurements and row indices.
- Body: 16px minimum, with 16.5px as the current base.
- Mobile body: 16px minimum. Utility labels may be smaller only when they are non-essential and remain readable.
- Spacing: 8px base scale. Use 8, 16, 24, 32, 48, 64, and 96px before inventing a new gap.
- Important controls: 44px minimum target size.
- Text contrast: 4.5:1 minimum for normal text.

## Signature product motif

The Mold Risk Index is the one recurring visual idea. It appears as one illustrative readout, a restrained dial or line, and the Sense to Score to Act to Report explanation. It must not become fake telemetry, a status-lamp system, or a wall of mono labels.

## Device and imagery rules

- Use one authored device artwork consistently across hero, Meet, placement, and diagrams.
- Until a real product render is supplied, label synthetic or illustrative imagery honestly in internal docs and the footer.
- Use `condensation.jpg` for the problem context and the app reference/mock for feature proof.
- Keep crops, corner radii, light direction, and indigo LED treatment consistent.
- Do not show another brand's dehumidifier as if it were MoldGuard.
- Every app mock uses one coherent demo story. `38/100`, Living room Low, Bedroom Low, Closet Elevated, and Dehumidifier Running are illustrative only. The labels must not contradict the score's explanation.

## Copy rules

- Short, concrete, plain English.
- Benefit first, mechanism second.
- No em dashes in visible copy.
- No claims outside `messaging.md` C1-C22.
- Keep the drawbacks and prototype boundary. They increase trust.
- Never imply the device diagnoses mold, replaces cleanup, or has a final retail price without evidence.

## Anti-slop rules

No gradient blobs, glassmorphism, floating badges, emoji icons, decorative shapes without meaning, generic equal-card grids, filler marketing words, or hidden content that only appears on hover. Use hierarchy, spacing, contrast, and real product information to create distinction.

## Verification contract

Every page must be checked at 1440, 1024, 768, 390, and 360px. The release gate is zero horizontal overflow, zero console errors, no broken local assets or links, no interactive targets below 44px where the design controls them, visible focus, readable footer, coherent CTA destinations, and no repeated loop section on the landing page.

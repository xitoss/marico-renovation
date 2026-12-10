# Design System

> Output of **M1**. The values here and in `assets/css/tokens.css` must always match.
> The M1 test page (`styleguide.html`) was removed in M10: the live pages now show every component.

---

## 1. Principles

1. **Photos do the selling.** Large, real project photos; the UI stays quiet around them.
2. **One accent, used sparingly.** Gold is for the primary button, small rules and highlights, nothing else.
3. **White space is a feature.** Few elements per screen; sections 64–128 px tall padding.
4. **Sharp, architectural shapes.** Radius 2–6 px. No pills, no blobs.
5. **Subtle motion only.** Fade-up on scroll, slow image zoom on hover. Everything off under `prefers-reduced-motion`.

---

## 2. Colour

| Token | Hex | Use |
|---|---|---|
| `--color-dark` | `#0F1B2D` | Header, footer, dark sections, headings, hero overlay |
| `--color-dark-soft` | `#1B2A40` | Hover / raised surfaces on dark |
| `--color-accent` | `#B08D57` | Primary button fill, rules, gold text **on dark only** |
| `--color-accent-hover` | `#C4A46F` | Primary button hover |
| `--color-accent-strong` | `#8A6A3B` | Gold text on light backgrounds (eyebrows, links) |
| `--color-bg` | `#F7F5F1` | Page background |
| `--color-surface` | `#FFFFFF` | Cards, form fields, alternate sections |
| `--color-border` | `#E4E0D8` | Hairlines |
| `--color-border-strong` | `#C9C3B8` | Input borders, chips |
| `--color-text` | `#1A1A1A` | Body text |
| `--color-text-muted` | `#5F6368` | Secondary text, meta, hints |
| `--color-text-on-dark` | `#F7F5F1` | Text on navy |
| `--color-text-on-dark-muted` | `#C9CED6` | Secondary text on navy |
| `--color-success` | `#1E7A46` | Form success |
| `--color-error` | `#B42318` | Form errors, required marker |
| `--color-whatsapp` | `#15803D` | Floating WhatsApp button only (deeper than brand #25D366 so white text passes: 5.0:1) |

### Contrast (WCAG AA, ≥ 4.5:1 for body text)

| Foreground on background | Ratio | Status |
|---|---|---|
| Text `#1A1A1A` on `#F7F5F1` | 16.0 | ✓ |
| Muted `#5F6368` on `#F7F5F1` | 5.6 | ✓ |
| Muted `#5F6368` on `#FFFFFF` | 6.1 | ✓ |
| Navy `#0F1B2D` on gold `#B08D57` (primary button) | 5.6 | ✓ |
| Gold `#B08D57` on navy `#0F1B2D` | 5.6 | ✓ |
| Accent strong `#8A6A3B` on `#F7F5F1` | 4.6 | ✓ |
| Accent strong `#8A6A3B` on `#FFFFFF` | 5.0 | ✓ |
| Off-white `#F7F5F1` on navy | 15.9 | ✓ |
| Muted on dark `#C9CED6` on navy | 10.9 | ✓ |
| Success `#1E7A46` on white | 5.4 | ✓ |
| Error `#B42318` on white | 6.6 | ✓ |
| **Gold `#B08D57` on white** | **3.1** | ✗ **never use for text** |

---

## 3. Typography

| Role | Family | Weight | Size (360 → 1440 px) | Line height |
|---|---|---|---|---|
| Display (hero H1) | Cormorant Garamond | 500 | 44 → 76 px | 1.15 |
| H1 | Cormorant Garamond | 500 | 36 → 56 px | 1.15 |
| H2 | Cormorant Garamond | 500 | 30 → 44 px | 1.15 |
| H3 | Inter | 600 | 20 → 24 px | 1.35 |
| H4 | Inter | 600 | 18 px | 1.35 |
| Lead | Inter | 400 | 17 → 20 px | 1.7 |
| Body | Inter | 400 | 16 px | 1.7 |
| Small | Inter | 400 | 14 px | 1.7 |
| Eyebrow | Inter | 600, uppercase, 0.18em | 12 px | — |
| Button | Inter | 600, uppercase, 0.1em | 14 px | — |

- Serif for H1–H2 (and display numbers, with `lining-nums`) only. Everything else is Inter.
- Loaded from Google Fonts with `display=swap`, weights 500/600 (Cormorant) and 400/500/600 (Inter). Preconnect on every page; preload the main file in M11 if Lighthouse asks.
- One `<h1>` per page.
- Max line length for paragraphs: ~60–70 characters.

---

## 4. Spacing & Layout

- **8 px scale:** 4 · 8 · 16 · 24 · 32 · 48 · 64 · 96 · 128 (`--space-1` … `--space-9`).
- **Section padding:** `--section-pad` = fluid 64 → 128 px.
- **Container:** max 1240 px content, side padding 20 → 40 px.
- **Wide screens:** spacing, container and layout widths are in `rem` (px values above are at the default 16 px root). `base.css` raises the root size to 17 px at ≥1600 px, 18 px at ≥1920 px and 20 px at ≥2400 px, so the whole design scales up rather than leaving empty margins. Breakpoints stay in px. Write new sizes in `rem`; small fixed details (icons, borders) may stay in px.
- **Grids:** `.grid--2` / `--3` / `--4` use `auto-fit` with min column widths (420 / 300 / 240 px), so they collapse naturally on smaller screens.
- **Nav height:** 80 px (used for anchor scroll offset).
- **Breakpoints to test:** 360, 768, 1024, 1440 px.

---

## 5. Shape, Elevation, Motion

| Token | Value | Use |
|---|---|---|
| `--radius-sm` | 2 px | Buttons, inputs, chips |
| `--radius-md` | 4 px | Cards, images |
| `--radius-lg` | 6 px | Modals |
| `--shadow-sm` | subtle | Cards at rest |
| `--shadow-md` | soft | Cards on hover |
| `--shadow-lg` | deep | Modals, mobile menu |
| `--dur-fast` / `--dur-base` / `--dur-slow` | 150 / 300 / 700 ms | Hover / UI / reveal & image zoom |
| `--ease` | `cubic-bezier(0.2, 0.6, 0.2, 1)` | Everything |

All durations become `0ms` under `prefers-reduced-motion: reduce`.

---

## 6. Components

### Buttons
- **Height 52 px everywhere** (`--control-height`), padding 0 32 px, radius 2 px, uppercase 14 px.
- `.btn--primary` — gold fill, navy text. **Only for "Request a Proposal"** (and the form submit). One per screen.
- `.btn--secondary` — 1 px outline; navy on light, off-white inside `.on-dark` / `.section--dark`. Used for "View Our Projects".
- `.btn--whatsapp` — navy fill with WhatsApp glyph; used inside service category cards.
- `.link-arrow` — uppercase text link with arrow, for "View all services →".
- Focus: 2-layer ring (white gap + accent-strong) via `:focus-visible`.

### Cards
- `.card` — white, radius 4 px, 4:3 image, body padding 24 px, image zooms 4% on hover.
- `.card--overlay` — text over image with navy gradient; the 3 featured pillars on the landing page.
- Project card — image, sector `.tag`, title, meta line (location · year · size).
- Service category card — image, title, list of services, full-width WhatsApp button.

### Feature point (`.feature`)
Top hairline, 40 px line icon in accent-strong, H3, one-line proof. Used for "Why choose us".

### Key number (`.stat`)
Large serif number + uppercase label. Gold numbers on navy sections.

### Filter bar (`.filter`)
Rectangular chips, 40 px high. Active = navy fill, uses `aria-pressed="true"`.

### Form fields
- `.field` wraps label + control + hint/error.
- `.input`, `.select`, `.textarea` — 52 px high (textarea min 140 px), 1 px border, radius 2 px, gold focus glow.
- Required marker: red `*`. Invalid: `.field--invalid` + `aria-invalid="true"` + `.field__error`.
- `.checkbox` for consent.
- `.alert--success` / `.alert--error` for submit results (`role="status"` / `role="alert"`).

### Eyebrow, rule, tag
- `.eyebrow` — small uppercase label above section titles.
- `.rule` — 48 × 1 px gold line.
- `.tag` — outlined uppercase label (project sector).

---

## 7. Logo

Source artwork: `assets/media/brand/logo.png` (2048 px, as supplied). All other files are traced vectors made from it. Edit the SVGs, never the PNGs, and re-export.

| File | Use |
|---|---|
| `logo-horizontal.svg` | **Main logo** on light backgrounds (nav when solid-light, documents) |
| `logo-horizontal-mono-white.svg` | **Main logo on dark** backgrounds (navy nav, footer, hero overlay) |
| `logo-horizontal-white.svg` | Colour mark + white text, only on mid-tone or photo backgrounds where the blue still reads |
| `logo-stacked.svg` / `-white.svg` | Square-ish spaces (social profile, signage, About page) |
| `logo-mark.svg` / `-white.svg` / `-navy.svg` | B1 symbol alone: favicon, small spaces, watermark |
| `logo-badge.svg` | The original gold-ring badge, for certificates, stickers, social avatars |
| `*.png` / `*.webp` | Same designs as raster, for places that can't take SVG (email, Facebook, print supplier) |
| `favicon/` | `favicon.ico` (also copied to the site root), 16/32/48 PNG, `favicon.svg`, `apple-touch-icon.png` (180), `android-chrome-192/512.png`, `site.webmanifest` |
| `og-image.jpg` | 1200 × 630 share image for Facebook / WhatsApp link previews |

**Rules**
- Never place the **colour** mark on navy: its dark-blue lower half disappears. Use the white version.
- Minimum size: horizontal logo 120 px wide on screen; mark alone 24 px.
- Clear space around the logo: at least the width of the "1" on every side.
- Don't stretch, recolour, add shadows, or put the logo on busy photos without the navy overlay.
- Logo text colour: `#4B4C4F` (from the artwork).

---

## 8. Icons

- Line icons only: 24 × 24 viewBox, 1.5 px stroke (1.25 px at 40 px size), round caps and joins, `stroke="currentColor"`, no fill.
- Source: [Lucide](https://lucide.dev) v1.89.0 (ISC). Brand logos from Simple Icons (CC0). Never mix in other sets.
- Stored as individual SVGs in `assets/media/icons/` and combined in `sprite.svg`. Use: `<svg class="icon"><use href="assets/media/icons/sprite.svg#phone"></use></svg>`. Brand glyphs add `.icon--brand`. Full list in `assets/media/icons/README.md`.
- The WhatsApp logo is the only filled / brand icon allowed.
- Decorative icons get `aria-hidden="true"`; meaningful ones get `role="img"` + `aria-label`.

---

## 9. Photography

- Wide shots of finished spaces, consistent warm-neutral grading, no clutter or debris.
- Cards: 4:3. Hero: 16:9 desktop, cropped to ~4:5 on mobile via `object-fit: cover`.
- WebP, 640 / 1280 / 1920 px wide via `srcset`; hero ≤ 300 KB, others ≤ 200 KB; `loading="lazy"` below the fold.
- Text over photos always sits on `--overlay-hero` (navy gradient) for contrast.

---

## 10. File map

| File | Contains |
|---|---|
| `assets/css/tokens.css` | Custom properties only |
| `assets/css/base.css` | Reset, typography, layout helpers, reveal animation |
| `assets/css/components.css` | Buttons, cards, features, stats, filter, forms, alerts |
| `assets/css/pages/*.css` | Page-specific styles |

# Batik Reborn — Design Steering ("Atelier Kain")

## Visual language

The design system is named **Atelier Kain** (atelier: studio; kain: cloth). It evokes a museum textile archive or a master batik-maker's workshop: warm paper, dried-ink typography, wooden loom frames, catalog cards.

All tokens are defined as CSS custom properties in `public/css/style.css`.

## Colour tokens

| Token | Value | Role |
|-------|-------|------|
| `--paper` | `#f6efe0` | Page background — warm cream, like aged cotton |
| `--paper-hi` | `#fbf6ea` | Elevated surface (panels, cards) |
| `--ink` | `#2e1a0e` | Primary text and high-contrast UI chrome |
| `--ink-soft` | `#5c4630` | Secondary text, metadata, muted labels |
| `--terra` | `#b4552d` | Terracotta accent — headings, active states, hover backgrounds |
| `--gold` | `#d9a441` | Turmeric gold — decorative accent |
| `--wood` | `#7a4f2a` | Loom frame surface |
| `--wood-dark` | `#5d3a1d` | Loom frame shadow |
| `--line` | `#d8c9a8` | Borders, dividers, dashed rules |

The body carries a subtle paper texture: a radial highlight at the top-left and a 4px repeating horizontal grain at 6% opacity.

## Typography

- **Fraunces** (serif, weight 300/600/900): all body text, labels, and headings. The high-contrast optical size makes it read like letterpress type on textured paper.
- **IBM Plex Mono** (monospace, 0.78rem, +0.02em tracking): numeric readouts (scale, density, rotation outputs), seed values, and any code-adjacent text via the `.mono` utility class.

Do not introduce additional typefaces. Load both fonts from Google Fonts (already in `index.html`).

## Layout and components

**Masthead** (`header.masthead`): brand mark (canting icon in `--terra`), title in Fraunces 900, italic tagline in `--terra`, right-aligned colophon in `--ink-soft`. Separated from content by a 2px `--ink` rule.

**Loom / hero cloth** (`.stretcher > .cloth`): the pattern preview lives inside a simulated wooden loom frame. The frame uses a vertical gradient from `--wood` to `--wood-dark`. The cloth inset has a woven-grain overlay (1×3px crossed linear gradients at overlay blend mode) and an `aspect-ratio` of `16/8.5` (mobile: `4/5`). The SVG fills the cloth completely.

**Workbench panels** (`.panel`): `auto-fit minmax(240px, 1fr)` grid, `--paper-hi` background, `1px --line` border, 8px border radius, light drop shadow. Panel titles use uppercase Fraunces 600 at 0.95rem with 0.12em letter-spacing in `--terra`.

**Motif chips** (`.motif-chip`): pill buttons (border-radius 999px), `1.5px --ink` border, transparent background at rest. Active (`aria-pressed="true"`): `--ink` background, `--paper-hi` text.

**Palette pots** (`.pot`): pill buttons with five overlapping colour-dot circles (14px, `-4px` margin stagger). Active state: `--ink` border + 1.5px box-shadow outline.

**Range controls** (`.ctl`): 3-column grid (64px label, range slider, 52px output). Range `accent-color: --terra`. Outputs use IBM Plex Mono.

**Buttons** (`.btn`): full-width, `--ink` fill, `--paper-hi` text, 6px radius. Hover: `--terra` background, 1px upward translate. Ghost variant (`.btn.ghost`): transparent fill, `--ink` border.

**Catalog card** (`.catalog`): max-width 760px, centered, `--paper-hi` background, inset 1px `--line` double-border (via `::before` pseudo). Header (`card-head`) shows region/era in `--terra`. Title in Fraunces 900. Body uses a `110px / 1fr` definition list grid; `dt` is uppercase 0.72rem `--terra`; `dd` is 0.98rem, 1.65 line-height. Footer note: dashed `--line` top border, italic `--ink-soft`.

## Motif-rendering rules

- Motifs must stay faithful to the geometric or organic structure of the traditional form. Do not simplify a motif to the point where the characteristic structure is unrecognisable.
- Colour assignment must follow the palette contract: `colors[0]` is always the background (deepest tone); remaining indices run light to dark accent. Motifs must not hard-code colours.
- All six traditional palettes must feel historically plausible — sogan (Solo, Yogya), indigo (Banyumas), mega mendung blue, Lasem red, pesisir green. Do not rebalance the named palettes.
- The generated random palette (`randomPalette`) must maintain the same structural contract (deep background + cream + three related tones at harmonised hues) so it integrates visually with the named palettes.

---
name: "TrackFlow"
description: "Clean, high-trust corporate B2B logistics design system combining crisp white surfaces, vibrant freight-orange calls to action, and deep maritime-teal accents."
---

## Overview

This design system embodies a **Corporate / Modern** aesthetic tailored for global freight, supply chain, and enterprise logistics teams. The interface pairs generous white space and structured alternating bands with high-impact operational photography to communicate reliability, speed, and end-to-end accountability.

The visual language avoids decorative clutter in favor of clear typographic hierarchy, high-contrast action buttons, and elevated white cards that anchor key user journeys—such as quote requests, service discovery, and regional hub lookup—over full-bleed imagery and muted maps.

## Colors

The palette is anchored by a vibrant **Freight Orange** brand accent for primary calls to action and section highlights, balanced by a **Maritime Teal** secondary accent for informational actions, navigation controls, and supporting badges. Neutral surfaces alternate between pure white and cool slate-tinted grays to separate content bands cleanly without heavy dividers.

All interactive `on-<role>` pairs meet WCAG AA 4.5:1 contrast. When using `brand-orange` (`#EA641B`) as a decorative highlight or large-text accent, pair standard body text with the semantic `primary` (`#9F3C00`) or `on-surface` (`#151D20`) tokens.

```yaml
colors:
  brand-orange: "#EA641B"
  brand-teal: "#076969"
  light:
    primary: "#9F3C00"
    on-primary: "#FFFFFF"
    primary-container: "#C74E00"
    on-primary-container: "#FFFBFF"
    secondary: "#076969"
    on-secondary: "#FFFFFF"
    secondary-container: "#9FEDEC"
    on-secondary-container: "#116E6E"
    tertiary: "#006099"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#007ABF"
    on-tertiary-container: "#FDFCFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFFFFF"
    on-background: "#151D20"
    surface: "#F3FBFF"
    surface-dim: "#D3DBE0"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#EDF5F9"
    surface-container: "#E7EFF3"
    surface-container-high: "#E1E9EE"
    surface-container-highest: "#DCE4E8"
    on-surface: "#151D20"
    surface-variant: "#FEDBCE"
    on-surface-variant: "#594238"
    outline: "#8D7166"
    outline-variant: "#E0C0B3"
    inverse-surface: "#2A3235"
    inverse-on-surface: "#EAF2F6"
    inverse-primary: "#FFB596"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#FFB596"
    on-primary: "#581E00"
    primary-container: "#EF671F"
    on-primary-container: "#471700"
    secondary: "#86D4D3"
    on-secondary: "#003737"
    secondary-container: "#006767"
    on-secondary-container: "#94E2E1"
    tertiary: "#98CBFF"
    on-tertiary: "#003354"
    tertiary-container: "#1197EA"
    on-tertiary-container: "#002844"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0D1418"
    on-background: "#DCE4E8"
    surface: "#0D1418"
    surface-dim: "#0D1418"
    surface-bright: "#333A3E"
    surface-container-lowest: "#080F12"
    surface-container-low: "#151D20"
    surface-container: "#192124"
    surface-container-high: "#232B2F"
    surface-container-highest: "#2E3639"
    on-surface: "#DCE4E8"
    surface-variant: "#594238"
    on-surface-variant: "#E0C0B3"
    outline: "#A88A7F"
    outline-variant: "#594238"
    inverse-surface: "#DCE4E8"
    inverse-on-surface: "#2A3235"
    inverse-primary: "#A33E00"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A dual-font strategy balances geometric authority with operational legibility:

- **Headlines (`Afacad Flux`):** Clean geometric proportions give hero banners, service headers, and KPI metrics strong presence. Hero headlines are set in uppercase with tight tracking; section headings use title case.
- **Body & UI (`Instrument Sans`):** Open counters and balanced x-height keep form labels, FAQ accordions, and multi-line descriptions crisp across desktop and mobile viewports.
- **Monospace (`Spline Sans Mono`):** Reserved for shipment tracking IDs, container numbers, and tabular operational metrics.

```yaml
typography:
  display-lg:
    fontFamily: "Afacad Flux"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 54px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Afacad Flux"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Afacad Flux"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Afacad Flux"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Afacad Flux"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Afacad Flux"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.2px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The layout uses a **Fixed-Max-Width 12-Column Grid** (`1200px` container) on desktop (`>=1024px`) with `24px` column gutters, transitioning to a **Fluid Grid** on tablet (`768px`) and mobile (`<768px`) with `16px` page margins.

Spacing follows an `8px` base unit (with a `4px` micro-step). Section bands breathe with generous vertical padding (`64px`–`80px`), while internal card and form padding stays compact (`16px`–`24px`) so dense operational forms remain scannable.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved through **Ambient Shadows** and **Overlapping Surface Layers** rather than heavy borders:

- **Flat Sections:** Alternating white (`#FFFFFF`) and soft slate (`#EDF5F9`) bands separate content without hairline dividers.
- **Floating Cards:** Key conversion and trust blocks (quote request form, testimonial card, FAQ panel, and map location card) sit on pure white surfaces (`#FFFFFF`) with soft, diffused ambient shadows (`0 12px 32px rgba(21, 29, 32, 0.08)`), frequently overlapping full-bleed photography or muted map backgrounds by `32px`–`48px`.
- **Photographic Overlays:** Dark scrims (`rgba(13, 20, 24, 0.65)`) and bottom-up gradients ensure crisp white text legibility over busy freight imagery.

## Shapes

The shape language is **Crisp & Functional**, using subtle corner rounding (`6px`–`8px`) for buttons, form inputs, and cards, paired with **pill-shaped** (`9999px`) secondary badges and status chips. Hero sections and full-bleed banners use sharp `0px` edges (with an optional angled V-cut divider on the hero bottom edge).

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is **crisp, mechanical, and purposeful**—mirroring the precision of freight logistics. Interactive elements (buttons, accordion rows, carousel controls) respond immediately within `120ms`, while cards and drawers enter with a smooth deceleration curve. Nothing loops or animates purely for decoration, and all transitions respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, dependable, and action-oriented. Copy focuses on tangible outcomes ("Global Freight, Delivered on Schedule") and avoids vague marketing fluff.
- **Capitalisation:** Title Case for section headings, service cards, and primary CTA buttons ("Get a Quote", "Our Services"); sentence case for body copy, form labels, and FAQ questions.
- **Button & action labels:** Short verb-noun phrases naming the exact outcome ("Request a Quote", "Send Message", "Get Directions", "Learn More").
- **Numbers & metrics:** Express operational proof points with clear units and bold numerals ("200+ Global Partners", "2020+ Shipments Completed", "24/7 Live Tracking").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

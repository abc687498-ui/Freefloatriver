---
name: "Freefloatriver"
description: "A crisp editorial design system for a personal blog and writing studio, pairing warm botanical sage greens with literary serif headlines."
---

## Overview

**Freefloatriver** is a personal publishing space designed for thoughtful long-form essays, brief daily observations, and distraction-free writing. The interface steps back so the writer's voice and ideas take center stage.

Built on a **Crisp Editorial** aesthetic, the system pairs generous paper-like whitespace with fine 1px structural rules, restrained 4px corners, and high-contrast botanical sage accents. Readers experience calm, focused typography; writers get a quiet, tactile desk free of social-media noise.

## Colors

The palette centers on a deep botanical sage (`primary`) anchored against a cool-tinted paper surface (`#F7FAF6` in light mode). Warm amber (`tertiary`) is reserved for subtle editorial highlights, reading-time badges, and active draft indicators.

- **Primary:** Deep sage green for primary publishing actions, active navigation, and editorial links.
- **Secondary:** Muted moss for metadata, tags, and secondary controls.
- **Tertiary:** Warm amber used sparingly for featured callouts and draft status.
- **Surface & Outlines:** Soft paper-white backgrounds with crisp `outline-variant` hairline borders for structured editorial separation.

```yaml
colors:
  accent: "#D97707"
  light:
    primary: "#00553C"
    on-primary: "#FFFFFF"
    primary-container: "#1F6E52"
    on-primary-container: "#A1EDCA"
    secondary: "#496457"
    on-secondary: "#FFFFFF"
    secondary-container: "#CBEAD9"
    on-secondary-container: "#4F6A5D"
    tertiary: "#723B00"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#954F00"
    on-tertiary-container: "#FFD5B6"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F7FAF6"
    on-background: "#181C1A"
    surface: "#F7FAF6"
    surface-dim: "#D8DBD7"
    surface-bright: "#F7FAF6"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F1F4F0"
    surface-container: "#ECEFEA"
    surface-container-high: "#E6E9E5"
    surface-container-highest: "#E0E3DF"
    on-surface: "#181C1A"
    surface-variant: "#DAE5DD"
    on-surface-variant: "#3F4943"
    outline: "#6F7973"
    outline-variant: "#BEC9C2"
    inverse-surface: "#2D312F"
    inverse-on-surface: "#EEF2ED"
    inverse-primary: "#8AD6B4"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#8AD6B4"
    on-primary: "#003827"
    primary-container: "#1F6E52"
    on-primary-container: "#A1EDCA"
    secondary: "#AFCDBD"
    on-secondary: "#1B352A"
    secondary-container: "#344F42"
    on-secondary-container: "#A1BFAF"
    tertiary: "#FFB77D"
    on-tertiary: "#4D2600"
    tertiary-container: "#954F00"
    on-tertiary-container: "#FFD5B6"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#101412"
    on-background: "#E0E3DF"
    surface: "#101412"
    surface-dim: "#101412"
    surface-bright: "#363A37"
    surface-container-lowest: "#0B0F0D"
    surface-container-low: "#181C1A"
    surface-container: "#1C201E"
    surface-container-high: "#272B28"
    surface-container-highest: "#323633"
    on-surface: "#E0E3DF"
    surface-variant: "#3F4943"
    on-surface-variant: "#BEC9C2"
    outline: "#89938C"
    outline-variant: "#3F4943"
    inverse-surface: "#E0E3DF"
    inverse-on-surface: "#2D312F"
    inverse-primary: "#1B6B4F"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A literary serif and humanist sans pairing gives essays magazine-grade authority while keeping editor controls crisp and scannable. **Fraunces** carries display titles and article headlines; **Proza Libre** handles long-form body prose, UI labels, and navigation; **Source Code Pro** formats timestamps, word counts, and markdown snippets.

```yaml
typography:
  display-lg:
    fontFamily: "Fraunces"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 50px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Fraunces"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Fraunces"
    fontSize: 34px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Fraunces"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.15px
  headline-md:
    fontFamily: "Fraunces"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: -0.1px
  headline-sm:
    fontFamily: "Fraunces"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 26px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Proza Libre"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Proza Libre"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Proza Libre"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: 0px
  body-md:
    fontFamily: "Proza Libre"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Proza Libre"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Proza Libre"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Proza Libre"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Proza Libre"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.3px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop screens use a centered fixed-max-width editorial grid (`1120px` for the blog index, `720px` reading measure for essays and the writing canvas) on an 8px base rhythm. Reading columns are strictly constrained to 60–70 characters per line. On mobile viewports (`< 768px`), multi-column grids collapse to a single column and persistent editor rails tuck behind a toggle.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on **tonal surface steps and crisp 1px borders** (`outline-variant`) rather than heavy drop shadows. Elevated cards (`surface-container-lowest` `#FFFFFF`) sit cleanly above the `#F7FAF6` page ground with a 1px border and a barely perceptible 1px ambient shadow (`0 1px 2px rgba(24, 28, 26, 0.04)`). Do not use backdrop blurs or heavy floating shadows.

## Shapes

The shape language is **Crisp Editorial**: restrained `4px` corners on cards, buttons, and inputs give the interface the precision of printed stationery, while `9999px` pills are reserved exclusively for topic filter chips and status tags.

```yaml
rounded:
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  xl: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is quiet and immediate. Hover states and toolbar toggles resolve in 120ms; drawer and modal transitions decelerate smoothly over 220ms. Nothing bounces or loops, and `prefers-reduced-motion` is respected.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Calm, observant, and direct—like a well-kept notebook shared with friends. Avoid hype, marketing jargon, or growth-hacking prompts.
- **Capitalisation:** Sentence case across all headlines, navigation items, buttons, and tags.
- **Terminology:** Use "Essay" for long-form posts, "Note" for brief thoughts, and "Draft" for unpublished work.
- **Action Labels:** Verb-led and specific: `Write a post`, `Publish essay`, `Save draft`, `Read essay`.
- **Numbers & Dates:** Format dates as `Dec 27, 2026` and reading times as `6 min read` using `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

---
name: "MedLembra Design System"
description: "High-contrast, calm blue and green healthcare design system for elderly medication management (mobile) and family caregiver monitoring (web)."
---

## Overview

MedLembra is a dual-platform healthcare system designed around two distinct users: older adults (60+) managing daily medications at home, and family caregivers (25–55) monitoring adherence remotely. The visual language combines **Corporate / Modern** clarity with **High-Contrast / Accessible** ergonomics—generous spacing, unmistakable rounded touch targets, large humanist typography, and calm clinical blues paired with reassuring greens.

The mobile experience mirrors a familiar "alarm clock + pillbox" mental model: one primary action per screen, recognition over recall via real medication photos, and zero hidden menus. The web caregiver dashboard shifts to a clean, scannable monitoring layout anchored by a traffic-light status system (green, amber, red) and clear weekly adherence data.

## Colors

The palette pairs a calm, trustworthy **Clinical Blue** primary (`#004B95`) with a reassuring **Health Green** secondary (`#006D3D`) for confirmed doses and positive feedback. Traffic-light status tokens (`success`, `warning`, `error`) are reserved strictly for dose and adherence states—never decorative use.

- **Primary (Clinical Blue):** Anchors navigation, headers, and informational actions with calm authority.
- **Secondary / Success (Health Green):** Powers the primary "JÁ TOMEI" confirmation action and "em dia" status indicators.
- **Warning (Amber):** Signals delayed doses ("atrasado") in the caregiver traffic-light system.
- **Error (Alert Red):** Reserved for missed doses ("perdeu dose") and the emergency "Pedir ajuda" action.

```yaml
colors:
  success: "#006D3D"
  on-success: "#FFFFFF"
  success-container: "#C2FFD2"
  on-success-container: "#00391D"
  warning: "#984800"
  on-warning: "#FFFFFF"
  warning-container: "#FFDBC8"
  on-warning-container: "#512300"
  light:
    primary: "#004B95"
    on-primary: "#FFFFFF"
    primary-container: "#1D63B8"
    on-primary-container: "#FFFFFF"
    secondary: "#006D3D"
    on-secondary: "#FFFFFF"
    secondary-container: "#96F4B4"
    on-secondary-container: "#00391D"
    tertiary: "#7B3900"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#A04C00"
    on-tertiary-container: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#690005"
    background: "#F9F9FF"
    on-background: "#191C21"
    surface: "#F9F9FF"
    surface-dim: "#D9D9E1"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F2F3FB"
    surface-container: "#EDEDF5"
    surface-container-high: "#E7E8EF"
    surface-container-highest: "#E1E2EA"
    on-surface: "#191C21"
    surface-variant: "#DEE2F0"
    on-surface-variant: "#424752"
    outline: "#727783"
    outline-variant: "#C2C6D4"
    inverse-surface: "#2E3036"
    inverse-on-surface: "#EFF0F8"
    inverse-primary: "#A9C7FF"
  dark:
    primary: "#A9C7FF"
    on-primary: "#003063"
    primary-container: "#1D63B8"
    on-primary-container: "#D4E1FF"
    secondary: "#7DDA9C"
    on-secondary: "#00391D"
    secondary-container: "#007240"
    on-secondary-container: "#96F4B5"
    tertiary: "#FFB689"
    on-tertiary: "#512300"
    tertiary-container: "#A04C00"
    on-tertiary-container: "#FFDAC5"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#111319"
    on-background: "#E1E2EA"
    surface: "#111319"
    surface-dim: "#111319"
    surface-bright: "#37393F"
    surface-container-lowest: "#0C0E13"
    surface-container-low: "#191C21"
    surface-container: "#1D2025"
    surface-container-high: "#272A30"
    surface-container-highest: "#32353B"
    on-surface: "#E1E2EA"
    surface-variant: "#424752"
    on-surface-variant: "#C2C6D4"
    outline: "#8C919D"
    outline-variant: "#424752"
    inverse-surface: "#E1E2EA"
    inverse-on-surface: "#2E3036"
    inverse-primary: "#125DB2"
```

## Typography

Legibility for older adults is paramount. **Noto Sans** drives all functional UI, buttons, medication names, and body copy with open counters and high x-height. **Noto Serif** adds warmth to welcoming headlines and milestone confirmations, while **Spline Sans Mono** keeps times, dosages, and adherence percentages tabular and unmistakable.

On the elderly mobile app, primary body and button text is sized at a minimum of `20px–26px` (`body-lg`, `title-lg`, `headline-sm`) so every instruction is readable without glasses or strain.

```yaml
typography:
  display-lg:
    fontFamily: "Noto Serif"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Noto Serif"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Noto Serif"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Noto Sans"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Noto Sans"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: 0px
  title-md:
    fontFamily: "Noto Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Noto Sans"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Noto Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Noto Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Noto Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  mono-lg:
    fontFamily: "Spline Sans Mono"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Mobile screens use a single-column **Fluid Grid** with generous `20px`–`24px` page margins and minimum `56px`–`72px` touch targets spaced at least `16px` apart to accommodate hand tremors. The fixed bottom navigation bar holds at most 3 items (`Hoje`, `Remédios`, `Ajuda`) with large icons and labels.

The caregiver web dashboard uses a **Fixed Left Sidebar** (`260px`) paired with a fluid 12-column main content area (`max-w-1280px`) and `24px` gutters.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **Tonal Layers** (`surface` → `surface-container-lowest` cards) paired with crisp `1px` `outline-variant` borders for clear edge definition—essential for low-vision users. Shadows are kept subtle and ambient only on floating bottom navigation or primary action buttons. No glassmorphism or backdrop blur is used, ensuring maximum text contrast at all times.

## Shapes

Generous, friendly **Rounded Corners** soften the clinical context and clearly delineate interactive touch targets. Primary elderly mobile buttons use `rounded-xl` (`24px`) or `rounded-full` (`9999px`) for unmistakable tappability, while cards use `rounded-lg` (`16px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm, deliberate, and reassuring. Confirmation feedback (such as the green check animation after "JÁ TOMEI") decelerates smoothly so the user clearly registers success. Continuous loops or distracting decorative animations are avoided.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  confirm-check:
    duration: 400ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, respectful, direct, and free of medical or technical jargon. Speaks to the elderly user like a caring family member ("Hora do seu remédio da pressão", "Muito bem! Próxima dose às 14h"), and to the caregiver with calm clarity ("Em dia", "Atrasado 25 min", "Dose perdida").
- **Language:** Portuguese (Brazil) exclusively across all screens, labels, dates, and charts.
- **Action labels:** Concrete everyday verbs ("JÁ TOMEI", "Lembrar em 10 min", "Ligar para Maria", "Exportar PDF")—never "OK", "Submit", or "Registrar dose".
- **Numbers & times:** 24-hour Brazilian format (`08:00`, `14:00`, `20:00`) and tabular numerals (`tabular-nums`) for all dosages and adherence percentages (`94%`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`

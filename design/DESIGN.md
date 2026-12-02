# Design System Specification — Prague Outdoors (`design/DESIGN.md`)

This document defines the visual tokens, allowed colour pairs (WCAG 2.2 Level AA/AAA contrast), typography, button/form/focus styling, and visual tone for **Prague Outdoors**, translating the low-fidelity wireframes from `1_Prague_Outdoors_Analysis_Wireframes.pdf` into a responsive, high-contrast web interface.

---

## 1. Visual Tone & Editorial Direction

- **Tone:** Calm, welcoming, outdoors-first Central European editorial guide. Clean whitespace, natural woodland greens, warm autumn/terracotta accents, and crisp legible typography designed to be read outdoors on a phone in bright daylight.
- **Layout Geometry:** Softly rounded cards (`12px` radius), crisp `1px` sage borders, subtle elevation only on interactive hover/modal overlays, max content width `1152px` (`72rem`) matching Wireframe Section 4.

---

## 2. Colour Tokens & Verified Contrast Pairs (Requirement C2, E4)

All foreground/background pairs used for body text, headings, labels, badges, and buttons meet or exceed **WCAG 2.2 AA** (≥ `4.5:1` normal text, ≥ `3.0:1` large text & UI borders).

| Token | Hex | Role | Paired With | Contrast Ratio | WCAG Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--color-text` | `#18221C` | Primary body & heading ink | `--color-bg` (`#F8FAF8`) | **15.59 : 1** | AAA Pass |
| `--color-text` | `#18221C` | Primary body & heading ink | `--color-surface` (`#FFFFFF`) | **16.35 : 1** | AAA Pass |
| `--color-text-muted` | `#44554A` | Secondary text, captions, breadcrumbs | `--color-bg` (`#F8FAF8`) | **7.57 : 1** | AAA Pass |
| `--color-text-muted` | `#44554A` | Secondary text, captions, meta | `--color-surface` (`#FFFFFF`) | **7.94 : 1** | AAA Pass |
| `--color-text-muted` | `#44554A` | Secondary text on tinted cards | `--color-surface-alt` (`#EDF3EE`) | **7.06 : 1** | AA+ Pass |
| `--color-primary` | `#1B4D38` | Primary buttons, links, active nav, H2 | `--color-surface` (`#FFFFFF`) | **9.70 : 1** | AAA Pass |
| `--color-primary` | `#1B4D38` | Links & primary accents | `--color-bg` (`#F8FAF8`) | **9.25 : 1** | AAA Pass |
| `--color-on-primary` | `#FFFFFF` | Text on primary button / active pill | `--color-primary` (`#1B4D38`) | **9.70 : 1** | AAA Pass |
| `--color-primary-hover` | `#133828` | Hover/active state of primary button | `--color-on-primary` (`#FFFFFF`) | **12.93 : 1** | AAA Pass |
| `--color-accent` | `#8C4A19` | Category tags / seasonal warm highlight | `--color-surface` (`#FFFFFF`) | **6.76 : 1** | AA+ Pass |
| `--color-accent-bg` | `#FDF3EC` | Tag pill background | `--color-accent` (`#8C4A19`) | **6.18 : 1** | AA+ Pass |
| `--color-notice-bg` | `#132A1F` | Top student-notice bar & footer | `--color-notice-text` (`#F3F7F4`) | **14.09 : 1** | AAA Pass |
| `--color-footer-muted` | `#C7D6CC` | Secondary footer text | `--color-notice-bg` (`#132A1F`) | **10.10 : 1** | AAA Pass |
| `--color-error` | `#A61B1B` | Validation errors & error banners | `--color-surface` (`#FFFFFF`) | **7.52 : 1** | AAA Pass |
| `--color-success` | `#165B33` | Form confirmation messages | `--color-surface` (`#FFFFFF`) | **8.14 : 1** | AAA Pass |
| `--color-border-strong` | `#637769` | Input & interactive control borders | `--color-surface` (`#FFFFFF`) | **4.80 : 1** | AA UI Pass (≥ 3:1) |

> **Disallowed Combinations:** Never place `--color-text-muted` on `--color-primary`, never place `--color-accent` on `--color-surface-alt` without checking, and never use white text on `--color-border-strong`.

---

## 3. Typography & Hierarchy

- **Font Family:** `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` (0 KB download, 0 ms layout shift).
- **Scale (Fluid & Mobile-First):**
  - `h1`: `clamp(1.75rem, 1.35rem + 2vw, 2.5rem)` (`28px` → `40px`), line-height `1.2`, weight `700`.
  - `h2`: `clamp(1.35rem, 1.15rem + 1vw, 1.75rem)` (`21.6px` → `28px`), line-height `1.25`, weight `700`.
  - `h3`: `1.15rem` (`18.4px`), line-height `1.3`, weight `700`.
  - Body: `1rem` (`16px`), line-height `1.6`, max measure `68ch`.
  - Small/meta: `0.875rem` (`14px`) minimum for readable labels.

---

## 4. Breakpoints & Grid System (D1, D2, D3)

Matching Part 1 Section 4 Wireframes and Requirement D1/D2:
- **Mobile (default, `320px – 767px`):** 1-column stack (fact tiles 2-column), hamburger menu button, touch targets ≥ `44 × 44 px`.
- **Tablet (`>= 768px` / `48rem`):** Horizontal single-row navigation, 2-column card grids, side-by-side hero.
- **Desktop (`>= 1024px` / `64rem`, designed up to `1280px`+):** Max container `1152px`, 3-column place/event grids, 2-column asymmetric visit-planning grid (`1.2fr 1fr`).

---

## 5. Interactive Controls: Buttons, Forms & Focus States

- **Buttons:** Minimum height `44px`, padding `0.65rem 1.25rem`, `border-radius: 8px`, font-weight `600`.
  - *Primary:* Solid `--color-primary` fill, `#FFFFFF` text, `2px solid transparent`.
  - *Secondary:* `#FFFFFF` fill, `2px solid --color-primary`, `--color-primary` text.
- **Form Inputs (`<input>`, `<select>`, `<textarea>`):**
  - Full-width (`100%`), minimum height `44px`, `1.5px solid --color-border-strong` (`#637769`), `8px` radius, `#FFFFFF` background.
  - Invalid state (`[aria-invalid="true"]`): `2px solid --color-error` (`#A61B1B`) + subtle `#FEF2F2` tint + explicit inline error text linked via `aria-describedby`.
- **Focus States (`:focus-visible`):**
  - Never suppress browser focus outlines!
  - Consistent `3px solid #0B57D0` (or `#F59E0B` on dark header/footer surfaces) with `outline-offset: 2px` on all links, buttons, inputs, radio labels, tabs, and modal controls.
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`):**
  - Disables CSS transitions, smooth scrolling, and transform hover lifts (`transition-duration: 0.01ms !important`).

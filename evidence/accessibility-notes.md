# Accessibility Verification Notes — Prague Outdoors

**Target Standard:** WCAG 2.2 Level AA (Requirements E1–E4)  
**Test Environment:** Local HTTP server (`python3 -m http.server 8765 --directory src`), Chromium headless & interactive browser session, plus automated Python contrast/DOM audit (`evidence/automated-audit.txt`).

---

## 1. Automated & Browser-Verified Checks (Completed)

- **Colour Contrast (`E4`):** Verified programmatically across all 15 token pairs in `evidence/automated-audit.txt`. Minimum normal-text ratio is `6.18 : 1` (`--color-accent` on `--color-accent-bg`), primary body text is `15.59 : 1` / `16.35 : 1`, and interactive border contrast is `4.80 : 1` (exceeding the `3.0 : 1` UI component threshold).
- **Semantic HTML & Landmarks (`E2`):** Every page uses `<header>`, `<nav aria-label="Main navigation">`, `<nav aria-label="Breadcrumb">`, `<main id="main-content">`, `<section>`, `<article>`, and `<footer>`. Each page has `lang="en"`, exactly one `<h1>`, and zero skipped heading levels.
- **Responsive Overflow (`D2`):** Verified in Chromium at `320 × 640`, `375 × 812`, `768 × 1024`, and `1280 × 800`: `document.documentElement.scrollWidth <= window.innerWidth` on every tested page (`index.html`, `trails.html` comparison table scrolled safely inside `.table-wrap`).
- **Reduced Motion (`E4`):** Verified `@media (prefers-reduced-motion: reduce)` in `src/css/base.css` disables transitions and smooth scrolling.
- **Interactive Controls Tested Live (`B1`, `E2`):**
  - Mobile `Menu` toggle updates `aria-expanded` (`false` ↔ `true`) and closes on `Escape`.
  - `places.html` radio group updates `#places-status` (`aria-live="polite"`) and `<dialog id="place-dialog">` opens/closes via native modal focus management.
  - `seasons.html` WAI-ARIA Tabs support click and `ArrowLeft`/`ArrowRight`/`Home`/`End` navigation (`aria-selected`, `tabindex`).
  - `trails.html` & `transport.html` `<details>`/`<summary>` accordions toggle cleanly.
  - `plan.html` contact form validates empty/invalid fields, sets `aria-invalid="true"`, links errors via `aria-describedby`, focuses `#contact-name` as first invalid control, and announces JSON submission status in `#form-status` (`aria-live="polite"`).

---

## 2. Manual Screen Reader & Cross-Browser Protocol (To Record Before Final Upload)

Because automated headless runs cannot replace human VoiceOver/NVDA listening or Firefox/Safari/Edge testing (Requirements E3, J1), the team should complete and initial these manual checks on a desktop/laptop before creating the final ZIP:

- [ ] **Keyboard-only walkthrough (`Tab` / `Shift+Tab` / `Enter` / `Space` / `Escape`):** Confirm visible `:focus-visible` outline on skip link, all 9 nav links, place modal, seasons tabs, accordions, and form inputs.
- [ ] **macOS VoiceOver / Windows NVDA test:**
  - Read `places.html` radio filter announcement (`"1 place shown in forest"`).
  - Open & close Petřín `<dialog>` modal and confirm focus returns to `"Quick details"` button.
  - Switch `seasons.html` tabs with Arrow keys and confirm tab/panel names are announced.
  - Submit invalid & valid form on `plan.html` and confirm inline errors and live status banner are read aloud.
- [ ] **Cross-browser visual check (`J1`):** Open `http://localhost:8080/` in current **Chrome**, **Firefox**, **Safari**, and **Edge**.

# Evaluation Report — Prague Outdoors (`EVALUATION.md`)

**Project:** Prague Outdoors — *Green Prague through the seasons*  
**Authors:** Lijie Luo, Zongyuan Chi, Jingyi Liu  
**Evaluation Date:** 2 December 2026  

> **Performance Data Disclaimer (Requirement G5):** All performance checks and planned Lighthouse measurements in this repository are **lab measurements** collected locally via `http://localhost` with simulated mobile throttling, **not field data (CrUX / Real User Monitoring)** from real visitors on a production server.

---

## 1. PRD Acceptance Criteria Evaluation (Requirements K1, K2)

| Criterion ID | Description | Status | Verifiable Evidence |
| :--- | :--- | :--- | :--- |
| **AC1.1** | Shared header with student teaching-only notice, SVG logo, skip link, and 9-page nav across all pages. | **Met** | `evidence/automated-audit.txt` (`notice=True`, `Identical nav: True (9 items)`); verified in live Chromium test on `http://localhost:8765`. |
| **AC1.2** | Mobile `< 768 px` menu collapses behind toggle button with `aria-expanded` and zero horizontal scroll down to `320 px`. | **Met** | Live Chromium test at `320x640` (`didHorizontalScroll: false`) and `375x812` (`Menu` toggle `aria-expanded: false -> true`). |
| **AC1.3** | `index.html` displays hero (`H1`), 4 fact tiles, 6 place cards, 2 guide reasons, and all 3 authors. | **Met** | `src/index.html` + `evidence/automated-audit.txt` (`All 3 authors on index.html: True`). |
| **AC2.1** | `places.html` shows 8 place cards with responsive WebP `srcset`, `width`/`height`, transport info, and `[n]` links. | **Met** | `src/places.html` + `evidence/automated-audit.txt` (`bad_imgs=[]`, `Broken internal links: []`). |
| **AC2.2** | Landscape radio filter updates visible cards and `aria-live="polite"` result count. | **Met** | Live Chromium test on `places.html` (`Forest` -> `"1 place shown in \"forest\"."`, `All` -> `"8 places shown."`). |
| **AC2.3** | "Quick details" opens accessible `<dialog>` modal and closes cleanly returning focus. | **Met** | `src/js/places.js` + live Chromium test (`role="dialog"` opened & closed on `Close` click). |
| **AC3.1** | `trails.html` comparison table scrolls inside `.table-wrap` at `320 px` with zero horizontal page scroll. | **Met** | Live Chromium test on `trails.html` at `320x640` (`pageDidHorizontalScroll: false`, table scrolled inside wrapper). |
| **AC3.2** | `seasons.html` WAI-ARIA Tabs switch panels and update `aria-selected`/`tabindex` via click and keyboard arrows. | **Met** | `src/js/seasons.js` + live Chromium test (`Winter` tab `aria-selected="true"`, `#panel-winter` visible). |
| **AC3.3** | Accordions on `trails.html` and `transport.html` toggle cleanly and respect `prefers-reduced-motion`. | **Met** | `src/css/base.css` (`prefers-reduced-motion: reduce`) + live Chromium accordion click test on `trails.html`. |
| **AC4.1** | `events.html` and `local.html` load JSON via Fetch (`js/data.js` + `js/config.js`) and handle loading, error, and empty states. | **Met** | `src/js/data.js` + live Chromium test on `events.html` (6 events loaded, error banner + Retry verified, empty banner verified) & `local.json` (HTTP 200). |
| **AC4.2** | `plan.html` contact form validates required fields, shows `aria-describedby` errors, and focuses first invalid field. | **Met** | `src/js/plan.js` + live Chromium empty-submit test (inline errors shown, focus moved to `#contact-name`). |
| **AC4.3** | Valid contact form submits JSON payload via Fetch to configured mock endpoint and updates `aria-live` status. | **Met** | Live Chromium valid-submit test (`Reference: PO-2026-MOCK-001` confirmation banner displayed). |
| **AC4.4** | `sources.html` lists authors, LAU `CZ0100`, asset/AI notes, and ISO 690 bibliography matching all `[n]` links. | **Met** | `src/sources.html` + `evidence/automated-audit.txt` (`Broken internal links: []`). |
| **AC5.1** | All 9 pages have `lang="en"`, unique title/description, one `<h1>`, valid heading hierarchy, canonical, OG, and JSON-LD. | **Met** | `evidence/automated-audit.txt` (`9/9` unique titles/descriptions, `h1=1`, `skipped_h=False`, `og=True`, `jsonld=True`). |
| **AC5.2** | `sitemap.xml` and `robots.txt` list all 9 pages accurately. | **Met** | `src/sitemap.xml` and `src/robots.txt`. |
| **AC5.3** | `EVALUATION.md` documents status + evidence for all PRD/DoD items plus reflection. | **Met** | This document (`EVALUATION.md`) + `evidence/` directory. |

---

## 2. Definition of Done (DoD) Evaluation

| DoD ID | Criterion | Status | Evidence / Notes |
| :--- | :--- | :--- | :--- |
| **DOD-01** | Teaching-only notice in header + 3 authors on first page & footer | **Met** | `evidence/automated-audit.txt` (`notice=True`, `authors=True`). |
| **DOD-02** | ≥ 8 subpages sharing identical navigation and footer | **Met** | 9 pages total (`index.html` + 8 subpages), `Identical nav: True (9 items)`. |
| **DOD-03** | All text/UI colours ≥ 4.5:1 (≥ 3:1 UI borders) | **Met** | `evidence/automated-audit.txt` (15/15 pairs passed, minimum text `6.18:1`, border `4.80:1`). |
| **DOD-04** | SVG logo/favicon + multi-width WebP + `design/source/` & `ASSETS.md` | **Met** | `design/source/`, `design/ASSETS.md`, `src/assets/images/` (39 WebP files, 368 KB total). |
| **DOD-05** | Responsive `320px`/`375px`/`768px`/`1280px` with zero horizontal scroll | **Met** | Live Chromium test (`didHorizontalScroll: false` on all tested breakpoints). |
| **DOD-06** | Layout uses Flexbox and CSS Grid only | **Met** | `src/css/base.css` and `src/css/components.css`. |
| **DOD-07** | Full keyboard operability with visible `:focus-visible` | **Partly met** | `:focus-visible` rules implemented and Escape/focus-first-error tested; full manual keyboard walkthrough checklist in `evidence/accessibility-notes.md` pending team sign-off. |
| **DOD-08** | Animations respect `prefers-reduced-motion` | **Met** | `src/css/base.css` (`@media (prefers-reduced-motion: reduce)`). |
| **DOD-09** | Automated accessibility (axe/Lighthouse) + VoiceOver/NVDA manual test | **Partly met** | Automated DOM/contrast/ARIA checks passed with 0 errors; DevTools Lighthouse Accessibility & VoiceOver/NVDA sign-off pending in `evidence/accessibility-notes.md`. |
| **DOD-10** | W3C Nu HTML Checker & CSS Validator (0 errors) | **Partly met** | Local Python HTMLParser & JSON-LD checks passed (`evidence/automated-audit.txt`); online W3C validator export pending network run by team. |
| **DOD-11** | No API keys, passwords, personal data, EXIF GPS, or `node_modules` | **Met** | `evidence/automated-audit.txt` (`node_modules present: False`) + clean SVG-compiled WebP assets. |
| **DOD-12** | Lighthouse Mobile Performance ≥ 90, LCP ≤ 2.5s, CLS ≤ 0.1, TBT ≤ 200ms on every page | **Partly met** | Total JS is 25.1 KB (0 third-party scripts), CSS 18.9 KB, WebP images 368 KB; per-page Chrome DevTools Lighthouse reports to be saved in `evidence/lighthouse/` before ZIP upload. |
| **DOD-13** | Central `config.js` + Fetch `data.js` + loading/error/empty states | **Met** | `src/js/config.js`, `src/js/data.js`, verified live on `events.html`, `local.html`, `plan.html`. |
| **DOD-14** | Form validates, focuses first error, submits JSON, announces status | **Met** | Verified live on `plan.html` in Chromium. |
| **DOD-15** | Complete Technical SEO (`lang`, titles, descriptions, canonical, OG, JSON-LD, sitemap, robots) | **Met** | `evidence/automated-audit.txt` + `src/sitemap.xml` + `src/robots.txt`. |
| **DOD-16** | Multi-column tables scroll inside focusable `.table-wrap` on mobile | **Met** | Verified live on `trails.html` at `320x640`. |
| **DOD-17** | Dynamic status updates use `aria-live="polite"` | **Met** | Verified on `places.html`, `events.html`, `local.html`, `plan.html`. |

---

## 3. Team Reflection (Requirement K3)

Testing against a strict PRD and DoD caught three concrete issues early that would otherwise have caused failures during evaluation. First, our Part 1 analysis originally grouped Seasons and Events on one page and Transport inside Plan your visit (7 pages total), which fell short of Requirement B1 ("at least 8 subpages with shared navigation"). Catching this during Increment 1 let us split `seasons.html`, `events.html`, and `transport.html` cleanly without bloating the single-row tablet/desktop navigation bar.

Second, testing `trails.html` at `320 px` viewport width during Increment 3 immediately exposed how a 6-column route comparison table breaks mobile layout if left unwrapped. That prompted us to add **DOD-16** (requiring every wide data table to sit inside a keyboard-focusable `overflow-x: auto` container) and verify `scrollWidth <= innerWidth` programmatically. Third, implementing form submission on a static local server revealed that `fetch(..., { method: "POST" })` fails with `HTTP 501` on Python's built-in `http.server`. Adding an explicit `USE_MOCK_DATA` mode in `src/js/config.js` and `src/js/data.js` ensured smooth local evaluation while keeping the real `POST` JSON payload path ready for next semester.

Next time, we would define exact page counts against rubric minimums in Part 1 before drawing wireframes, include a mock error/empty-state test harness in the initial PRD rather than adding it mid-project, and reserve dedicated time in the final sprint for exporting W3C validator and Chrome Lighthouse evidence across all browsers.

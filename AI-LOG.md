# AI Usage Log — Prague Outdoors (`AI-LOG.md`)

In accordance with Requirement **A5**, this file records the AI tools used and key prompts across each development increment.

## Tools Used
- **Antigravity AI Coding Assistant** (architecture planning, semantic HTML5/CSS3/JS generation, WCAG contrast & SEO audit scripts, browser QA delegation).
- **WebP / Image Pipeline (`cwebp`, `sips`, headless Chrome)** for compiling vector illustrations into multi-width WebP assets.

---

## Key Prompts & Actions per Increment

### Increment 1 — PRD, DoD, Design System & Core Shell
- **Key Prompt:** *"Based on `1_Prague_Outdoors_Analysis_Wireframes.pdf` and all course requirements (A1–K3), define `PRD.md`, `DoD.md`, `design/DESIGN.md` with verified WCAG 2.2 AA contrast tokens, and build the shared mobile-first HTML5/CSS3 shell and `index.html` with the student teaching-only header notice and all 3 authors."*
- **Outcome & Review:** Expanded the 7-page Part 1 sitemap cleanly to 9 pages (`index.html` + 8 subpages) to satisfy Requirement B1, created SVG logo/favicon, and verified colour contrast ratios mathematically (`>= 4.5:1`).

### Increment 2 — Visual Assets & Places Directory (`places.html`)
- **Key Prompt:** *"Create 13 cohesive Prague outdoor scene illustrations in `design/source/illustrations/`, convert them to `400w`, `800w`, and `1200w` WebP images in `src/assets/images/`, document licences in `design/ASSETS.md`, and implement `places.html` with radio filtering, `aria-live` count updates, and an accessible `<dialog>` modal."*
- **Outcome & Review:** Generated all 39 WebP files (368 KB total) with zero EXIF GPS data; verified radio filtering and modal focus return in live browser testing.

### Increment 3 — Walks, Seasons & Transport (`trails.html`, `seasons.html`, `transport.html`)
- **Key Prompt:** *"Implement `trails.html` with a 6-column comparison table inside a keyboard-scrollable container so `320px` viewports never overflow, `<details>`/`<summary>` accordions, WAI-ARIA APG Tabs with arrow-key support on `seasons.html`, and `transport.html` for PID transit & reserve rules."*
- **Outcome & Review:** Added DoD-16 (`tabindex="0"` scrollable table wrapper) after checking `320px` table behaviour; verified zero horizontal page overflow in Chromium.

### Increment 4 — Data Layer, Dynamic Pages & Validated Form (`events.html`, `local.html`, `plan.html`, `sources.html`)
- **Key Prompt:** *"Create a centralized `src/js/config.js` and Fetch module `src/js/data.js` handling loading, error (with Retry), and empty states for JSON datasets (`events.json`, `local.json`, `weather.json`, `map-points.json`), plus an accessible validated contact/suggestion form on `plan.html` that submits JSON and focuses the first invalid field."*
- **Outcome & Review:** Added explicit testing toggles ("Test error state", "Test empty state", "Simulate server error on submit") and verified static server compatibility (`GET` on mock JSON endpoint when `USE_MOCK_DATA: true`) to avoid HTTP 501 errors on Python's `http.server`.

### Increment 5 — Technical SEO, Audits & Evaluation
- **Key Prompt:** *"Add unique titles, meta descriptions, canonical URLs, Open Graph tags, Schema.org JSON-LD, `sitemap.xml`, and `robots.txt`; run automated contrast/HTML/link audits and live browser QA across all 9 pages; compile `EVALUATION.md` and `evidence/` honestly distinguishing verified checks from remaining manual browser/online steps."*
- **Outcome & Review:** Executed `verify_project.py` (saved to `evidence/automated-audit.txt`) and live Chromium browser tests on `http://localhost:8765`, confirming zero console errors and zero broken links.

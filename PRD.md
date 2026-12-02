# Product Requirements Document (PRD) — Prague Outdoors

**Project:** Prague Outdoors — *Green Prague through the seasons*  
**Authors:** Lijie Luo, Zongyuan Chi, Jingyi Liu  
**Course:** Internet Technologies – Client Side (INFOAN3k / ETE52E), Winter Semester 2026/27  
**Institution:** Czech University of Life Sciences Prague, Faculty of Economics and Management  
**Region:** City of Prague (*Hlavní město Praha*), Czechia — LAU 1 and LAU 2 unit (code `CZ0100`)  
**Part 1 Reference:** `1_Prague_Outdoors_Analysis_Wireframes.pdf` (16 November 2026)  
**Document Status:** Final (Updated after Increment 5)

---

## 1. Vision, Purpose & Target Audience

Prague Outdoors highlights the natural, seasonal, and local-community potential of Prague beyond the crowded historic centre:
- **Regional development:** Encourage visitors to explore outer districts (Kunratický les, Prokopské údolí, Ladronka, Holešovice, Karlín, Troja) and support local markets and outdoor services.
- **Year-round tourism:** Showcase Prague's hills, forests, riverbanks, and parks across spring, summer, autumn, and winter.
- **Practical utility:** Provide clear English-language guidance, public transport connections (metro/tram/bus), and accessible route comparisons.

**Target Groups:**
1. **Tourists:** Short English copy, mobile-first layout, clear metro/tram directions.
2. **Residents & Students:** Route comparison table, place filtering by landscape type, seasonal overview and events.
3. **Local Producers & Event Organisers:** Directory visibility and a validated contact/submission form (prepared for backend submission next semester).

---

## 2. Technical Scope & Stack Justification (Requirement B3, G4)

- **Stack:** Semantic **HTML5**, modular **CSS3** (Custom Properties, Flexbox, CSS Grid, mobile-first media queries), and **Vanilla ES6+ JavaScript** (`type="module"`), served statically without any build step or `node_modules`.
- **Justification:**
  1. **Performance (G1–G4):** Zero framework runtime overhead keeps total delivered JS well under 25 KB uncompressed, eliminates render-blocking bundles, and helps achieve Lighthouse Performance ≥ 90, LCP ≤ 2.5 s, CLS ≤ 0.1, and TBT ≤ 200 ms.
  2. **Accessibility (E1–E4):** Native HTML5 landmarks, `<dialog>`, `<details>`, `<fieldset>`/`<legend>`, and direct WAI-ARIA Authoring Practices Guide (APG) controls avoid opaque third-party widget markup.
  3. **Maintainability & Portability:** Unzipping and running a local HTTP server (e.g. `python3 -m http.server 8080 --directory src`) works on any OS with zero package installation.
- **System Fonts:** Uses a zero-latency system sans-serif font stack (`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`) to eliminate webfont FOIT/FOUT and layout shifts (`CLS = 0`).
- **Backend & Third-Party API Readiness (H1–H4):** All JSON mock endpoints (`places`, `trails`, `events`, `local`, `weather`, `contact`) are centralized in `src/js/config.js` and accessed via `src/js/data.js` using the Fetch API. Next semester, switching `USE_MOCK_DATA` / endpoint URLs in `config.js` connects the UI to a real server, Map API, and Weather API without altering page components.

---

## 3. Scope Evolution & Architectural Decisions from Part 1 (A3)

| Decision ID | Increment | Change / Decision | Rationale |
| :--- | :--- | :--- | :--- |
| **DEC-01** | Increment 1 | Expanded Part 1's 7-page sitemap (`index`, `places`, `trails`, `events`, `local`, `plan`, `sources`) to **9 pages (`index.html` + 8 subpages)** by splitting `Seasons & events` into `seasons.html` and `events.html`, and extracting `transport.html` (*Transport & Rules*). | Satisfies Requirement **B1** ("at least 8 subpages with shared navigation") while preserving the Part 1 wireframe patterns and single-row tablet/desktop header navigation. |
| **DEC-02** | Increment 2 | Generated bespoke photographic/editorial WebP assets via AI image generation (`image-generator`) and converted them into `400w`, `800w`, and `1200w` WebP variants using `cwebp`, keeping source PNGs in `design/source/`. | Original team photographs from Lijie Luo were not bundled in the repository; AI-generated placeholders meet **C3/C4/G3** and can be swapped 1-for-1 later. |
| **DEC-03** | Increment 3 | Added native `<dialog>` place quick-view modal (`places.html`), WAI-ARIA APG Tabs (`seasons.html`), and `<details>`/`<summary>` Accordion (`trails.html` & `transport.html`). | Meets **B1** interactive component requirements and **E2** ("Semantic HTML first; WAI-ARIA only where native HTML is not sufficient"). |
| **DEC-04** | Increment 4 | Implemented static HTML fallback content alongside progressive Fetch loading from `src/data/*.json` plus explicit loading, error (with Retry), and empty states. | Ensures immediate first paint (LCP) and resilience while satisfying **H1–H4** and Part 1 Wireframe 4.4 notes. |
| **DEC-05** | Increment 5 | Added `sitemap.xml`, `robots.txt`, unique canonical URLs (`https://prague-outdoors.example/`), Open Graph tags, and Schema.org JSON-LD (`TouristDestination`, `WebSite`, `Event`, `Place`). | Satisfies **I1–I4** technical SEO requirements using a clean planned production domain placeholder. |

---

## 4. Increments, User Stories & Acceptance Criteria (A2, A3)

### Increment 1 — Design System, Shared Shell & Home Page
- **User Story:** *As a visitor on mobile, tablet, or desktop, I want a clear, accessible navigation shell with the required student-project notice and an overview home page so I can immediately understand Prague Outdoors and reach any section.*
- **Status:** `Done`
- **Acceptance Criteria:**
  - **AC1.1:** *When* any page is opened in a browser, *then* the header displays the student teaching-only notice, SVG logo, skip-to-main-content link, and shared navigation across all 9 pages.
  - **AC1.2:** *When* the viewport is `< 768 px` (tested down to `320 px`), *then* the navigation collapses behind an accessible `Menu` toggle button with `aria-expanded` and `aria-controls`, with zero horizontal page overflow.
  - **AC1.3:** *When* `index.html` is viewed, *then* it displays the hero (`H1`), "Prague in numbers" (4 tiles), "Places to start with" (6 cards), "Why this guide" (2 cards), and "About this project" listing all 3 authors (Lijie Luo, Zongyuan Chi, Jingyi Liu).

### Increment 2 — Visual Assets & Places Directory (`places.html`)
- **User Story:** *As a tourist or resident, I want to browse 8 Prague nature spots and filter them by landscape type so I can quickly choose where to go and see how to get there.*
- **Status:** `Done`
- **Acceptance Criteria:**
  - **AC2.1:** *When* `places.html` loads, *then* 8 place cards (Petřín, Vyšehrad, Kampa & Čertovka, Charles Bridge & riverbanks, Kunratický les, Děvín & Prokopské údolí, Park Ladronka, Zoo Praha) render with responsive `<picture>` WebP `srcset`, `width`/`height`, transport info, and `[n]` source links.
  - **AC2.2:** *When* a user selects a landscape radio option (`All`, `Forest`, `Valley`, `River`, `Park`), *then* matching cards filter immediately and an `aria-live="polite"` status announces the updated count (e.g., `"2 places shown."`).
  - **AC2.3:** *When* a user activates "Quick details" on a place card, *then* an accessible `<dialog>` modal opens with focus trapped inside, closes on `Escape` or Close button, and returns focus to the triggering button.

### Increment 3 — Walks, Seasons & Transport (`trails.html`, `seasons.html`, `transport.html`)
- **User Story:** *As a resident or visitor planning an outing, I want to compare walking routes in a table, explore seasonal highlights via tabs, and check metro/tram access and protected-area rules without horizontal page overflow.*
- **Status:** `Done`
- **Acceptance Criteria:**
  - **AC3.1:** *When* `trails.html` is viewed at `320 px`–`375 px`, *then* the 6-column comparison table scrolls horizontally inside its own focusable wrapper (`overflow-x: auto`) while the page itself has zero horizontal scroll.
  - **AC3.2:** *When* a user interacts with the seasonal Tabs component on `seasons.html` using mouse or arrow keys (`ArrowLeft`/`ArrowRight`/`Home`/`End`), *then* the active tab, `aria-selected`, `tabindex`, and visible `tabpanel` switch accordingly.
  - **AC3.3:** *When* a user toggles tips or rules in the accordion sections on `trails.html` and `transport.html`, *then* sections expand and collapse smoothly while respecting `prefers-reduced-motion`.

### Increment 4 — Dynamic Data Layer, Local Community, Plan Visit Form & Sources (`events.html`, `local.html`, `plan.html`, `sources.html`)
- **User Story:** *As a visitor or local producer, I want upcoming events and local services loaded from JSON via Fetch, API-ready map/weather widgets, and a validated contact form so the site is ready for next semester's backend and third-party APIs.*
- **Status:** `Done`
- **Acceptance Criteria:**
  - **AC4.1:** *When* `events.html` or `local.html` loads, *then* `js/data.js` fetches JSON from endpoints configured in `js/config.js`, displaying loading, error (with Retry + error simulation toggle for testing), and empty states appropriately.
  - **AC4.2:** *When* the Contact & Suggestion form on `plan.html` is submitted with invalid or missing required fields (`Name`, `E-mail`, `Message`), *then* inline errors linked via `aria-describedby` appear, `aria-invalid="true"` is set, and keyboard focus moves to the first invalid field.
  - **AC4.3:** *When* a valid form is submitted, *then* the payload is sent as JSON via Fetch to the configured mock endpoint, and an `aria-live="polite"` status message confirms success (or reports an error if simulated failure is triggered).
  - **AC4.4:** *When* `sources.html` is opened, *then* it lists all authors, LAU `CZ0100` info, asset/AI disclosures, and full ISO EN ČSN 690 citations matching every `[n]` reference across the site.

### Increment 5 — Technical SEO, Accessibility, Performance & Evaluation
- **User Story:** *As the project team preparing for final evaluation, I want complete technical SEO metadata, validated HTML/CSS, accessibility verification, and a documented evaluation report so every requirement is provably satisfied.*
- **Status:** `Done`
- **Acceptance Criteria:**
  - **AC5.1:** *When* each HTML page is inspected, *then* it has `lang="en"`, a unique `<title>`, unique `<meta name="description">`, one `<h1>` with valid heading hierarchy, `<link rel="canonical">`, Open Graph tags, and valid JSON-LD structured data.
  - **AC5.2:** *When* `sitemap.xml` and `robots.txt` are checked at the site root (`src/`), *then* all 9 pages are listed with matching canonical URLs.
  - **AC5.3:** *When* evaluated in `EVALUATION.md`, *then* every PRD acceptance criterion and DoD item is marked `Met`, `Partly met`, or `Not met` with verifiable evidence in `evidence/`.

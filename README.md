# Prague Outdoors — Green Prague through the seasons

**Prague Outdoors** is a responsive, accessible, multi-page front-end web presentation highlighting the natural, seasonal, and local-community potential of the **City of Prague** (LAU 1 & LAU 2 unit `CZ0100`), built on top of our Part 1 analysis and wireframes (`1_Prague_Outdoors_Analysis_Wireframes.pdf`).

> **Teaching Notice:** This project was created by students for teaching purposes only in *Internet Technologies – Client Side (INFOAN3k / ETE52E)*, Winter Semester 2026/27, Czech University of Life Sciences Prague (Faculty of Economics and Management).

---

## Authors

- **Lijie Luo** — Analysis, content research, photography plan
- **Zongyuan Chi** — Information architecture, wireframes, data modelling
- **Jingyi Liu** — Front-end implementation, accessibility, GitHub repository

**GitHub:** https://github.com/LJY-LIU29  
**Design / Wireframes Reference:** `1_Prague_Outdoors_Analysis_Wireframes.pdf` (Figma wireframes & design tokens documented in `design/DESIGN.md`)

---

## How to Run Locally (Important: Never via `file://`)

Because the site uses ES modules (`type="module"`) and the `fetch()` API for JSON datasets (`src/data/*.json`), it **must** be served over HTTP:

### Option 1 — Python 3 (built-in on macOS & Linux)
```bash
python3 -m http.server 8080 --directory src
```
Then open: `http://localhost:8080/`

### Option 2 — VS Code Live Server or Node `serve`
Serve the `src/` directory via any local static HTTP server (no build step or `node_modules` required).

---

## Technology Stack

- **HTML5:** 9 semantic pages (`index.html` + 8 subpages: `places.html`, `trails.html`, `seasons.html`, `events.html`, `local.html`, `transport.html`, `plan.html`, `sources.html`).
- **CSS3:** Mobile-first Flexbox & CSS Grid (`src/css/tokens.css`, `base.css`, `components.css`), WCAG 2.2 AA contrast tokens, and `prefers-reduced-motion` support.
- **Vanilla JavaScript (ES Modules):** Zero external dependencies (25.1 KB total JS across all 8 modules). Central API/mock configuration in `src/js/config.js` and Fetch layer in `src/js/data.js`.
- **Assets:** SVG logo & favicon (`src/assets/`), 13 scenic illustrations compiled to `400w`/`800w`/`1200w` WebP (`src/assets/images/`), source files in `design/source/`.

---

## Project Folder Structure

```text
├── README.md
├── PRD.md
├── DoD.md
├── AI-LOG.md
├── EVALUATION.md
├── 1_Prague_Outdoors_Analysis_Wireframes.pdf
├── design/
│   ├── DESIGN.md
│   ├── ASSETS.md
│   └── source/
├── evidence/
│   ├── automated-audit.txt
│   ├── accessibility-notes.md
│   └── lighthouse/
└── src/
    ├── index.html, places.html, trails.html, seasons.html,
    │   events.html, local.html, transport.html, plan.html, sources.html
    ├── robots.txt, sitemap.xml
    ├── css/ (tokens.css, base.css, components.css)
    ├── js/  (config.js, data.js, main.js, places.js, seasons.js, events.js, local.js, plan.js)
    ├── data/ (places.json, trails.json, events.json, local.json, weather.json, map-points.json, contact-response.json)
    └── assets/ (logo.svg, favicon.svg, images/*.webp)
```

---

## Final Pre-Submission Checks for the Team

Before packaging the final Moodle ZIP:
1. Run **Chrome DevTools Lighthouse (Mobile preset)** on every page served at `http://localhost:8080/` and export reports into `evidence/lighthouse/`.
2. Validate HTML via [W3C Nu HTML Checker](https://validator.w3.org/nu/) and CSS via [W3C CSS Validator](https://jigsaw.w3.org/css-validator/) and save outputs in `evidence/`.
3. Validate JSON-LD via [Schema Markup Validator](https://validator.schema.org/) and update `EVALUATION.md` with those final report links.
4. Optionally replace AI-generated WebP placeholders in `src/assets/images/` with Lijie Luo's original photographs (`400w`/`800w`/`1200w` WebP, EXIF stripped) and update `design/ASSETS.md`.
5. Push the committed Git history to `https://github.com/LJY-LIU29`.

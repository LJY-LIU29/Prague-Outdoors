# Prague Outdoors — Green Prague through the seasons

**Prague Outdoors** is a responsive, accessible, multi-page front-end web guide to the parks, forests, riverbanks, and green spaces of Prague. Built as a student project for *Internet Technologies – Client Side* (Winter Semester 2026/27) at Czech University of Life Sciences Prague (Faculty of Economics and Management).

> **Teaching Notice:** This project was created by students for teaching purposes only.

---

## Live Demo

🌐 **Production:** https://ljy-liu29.github.io/Prague-Outdoors/  
🔧 **Local Development:** See [How to Run Locally](#how-to-run-locally)

---

## Authors

| Name | Role |
|------|------|
| **Jingyi Liu** (LJY-LIU29) | Front-end implementation, accessibility, GitHub repository |
| **Lijie Luo** | Analysis, content research, photography plan |
| **Zongyuan Chi** | Information architecture, wireframes, data modelling |

**Repository:** https://github.com/LJY-LIU29/Prague-Outdoors

---

## Features

- **8 Featured Green Spaces** – Petřín, Vyšehrad, Kampa, Charles Bridge, Kunratický les, Prokopské údolí, Park Ladronka, Prague Zoo
- **Interactive Filtering** – Filter places by category (Forest, Valley, River, Park, Historic Site, Zoo)
- **Seasonal Planner** – Tabbed interface for Spring, Summer, Autumn, Winter highlights
- **Event Calendar** – Dynamic events loaded via Fetch API with loading/error/empty states
- **Walking Routes** – Comparison table + detailed cards for 4 curated walks
- **Interactive Map** – Leaflet.js map with 8 place markers, reset view button, OpenStreetMap link
- **Local Markets & Services** – Directory of producers and outdoor services
- **Transport Guide** – PID metro/tram/bus connections + protected area rules
- **Contact Form** – Validated form with JSON payload (demo mode)

---

## Technology Stack

| Layer | Technology |
|-------|------------|
| **HTML** | Semantic HTML5 (9 pages), Microdata/JSON-LD structured data |
| **CSS** | CSS Custom Properties, Flexbox, CSS Grid, Mobile-first, WCAG 2.2 AA contrast, `prefers-reduced-motion` |
| **JavaScript** | Vanilla ES Modules (zero dependencies), Central Fetch layer with mock/production config |
| **Map** | Leaflet.js 1.9.4 + OpenStreetMap tiles |
| **Assets** | SVG logo/favicon, 13 WebP images (400w/800w/1200w responsive) |
| **Architecture** | Static site, no build step, no framework, progressive enhancement |

---

## Project Structure

```text
├── README.md
├── PRD.md                 # Product Requirements Document
├── DoD.md                 # Definition of Done
├── AI-LOG.md              # AI-assisted development log
├── EVALUATION.md          # Evaluation & validation reports
├── 1_Prague_Outdoors_Analysis_Wireframes.pdf
├── design/
│   ├── DESIGN.md          # Design system documentation
│   ├── ASSETS.md          # Asset inventory & sources
│   └── source/            # Figma exports, source images
├── evidence/
│   ├── automated-audit.txt
│   ├── accessibility-notes.md
│   └── lighthouse/        # Lighthouse CI reports
└── src/
    ├── index.html
    ├── places.html
    ├── trails.html
    ├── seasons.html
    ├── events.html
    ├── local.html
    ├── transport.html
    ├── plan.html
    ├── about.html
    ├── robots.txt, sitemap.xml
    ├── css/
    │   ├── tokens.css     # Design tokens (colors, spacing, typography)
    │   ├── base.css       # Reset, typography, layout primitives
    │   └── components.css # UI components (cards, forms, tables, footer, etc.)
    ├── js/
    │   ├── config.js      # API endpoints & mock config
    │   ├── data.js        # Central Fetch abstraction
    │   ├── main.js        # Shared utilities (mobile nav, modal, etc.)
    │   ├── places.js      # Places filter & deep linking
    │   ├── seasons.js     # Seasonal tabs
    │   ├── events.js      # Event calendar & Fetch states
    │   ├── local.js       # Producer directory
    │   └── plan.js        # Contact form + API placeholders
    ├── data/              # JSON datasets (mock API responses)
    │   ├── places.json
    │   ├── trails.json
    │   ├── events.json
    │   ├── local.json
    │   ├── weather.json
    │   ├── map-points.json
    │   └── contact-response.json
    └── assets/
        ├── logo.svg, favicon.svg
        └── images/        # WebP illustrations
```

---

## How to Run Locally

Because the site uses ES Modules (`type="module"`) and `fetch()` for JSON datasets, it **must be served over HTTP** — opening `index.html` via `file://` will not work.

### Option 1 — Python 3 (built-in on macOS & Linux)
```bash
python3 -m http.server 8080 --directory src
```
Then open: http://localhost:8080/

### Option 2 — VS Code Live Server
Right-click `src/index.html` → **Open with Live Server**

### Option 3 — Node.js `serve`
```bash
npx serve src -l 8080
```

---

## Accessibility & Standards

- **WCAG 2.2 AA** — Semantic HTML, ARIA roles, focus management, skip links, sufficient contrast
- **Responsive** — Mobile-first, works from 320px to 1440px+
- **Progressive Enhancement** — Core content works without JS; map & events enhance when available
- **Valid HTML/CSS** — W3C Nu HTML Checker, W3C CSS Validator
- **JSON-LD** — Structured data for places, events, organization

---

## Development Notes

### API Layer (`src/js/data.js`)
The Fetch abstraction in `data.js` supports both **mock mode** (local JSON files) and **production mode** (real API endpoints). Switch via `config.js`:

```js
// config.js
export const API_CONFIG = {
  baseUrl: 'https://api.example.com',  // production
  mockMode: true,                      // set false for production
};
```

### Adding New Places
1. Add entry to `src/data/places.json`
2. Add card markup to `src/places.html` (follow existing pattern)
3. Add coordinates to `src/index.html` map initialization
4. Run Lighthouse audit on affected pages

### CSS Design Tokens (`src/css/tokens.css`)
All colors, spacing, typography, and breakpoints defined as CSS custom properties for easy theming.

---

## Pre-Submission Checklist

Before final submission:
- [ ] Run **Chrome DevTools Lighthouse (Mobile)** on every page → export to `evidence/lighthouse/`
- [ ] Validate HTML via [W3C Nu HTML Checker](https://validator.w3.org/nu/)
- [ ] Validate CSS via [W3C CSS Validator](https://jigsaw.w3.org/css-validator/)
- [ ] Validate JSON-LD via [Schema Markup Validator](https://validator.schema.org/)
- [ ] Update `EVALUATION.md` with report links
- [ ] Replace placeholder WebP images with original photography (400w/800w/1200w, EXIF stripped)
- [ ] Update `design/ASSETS.md` with final asset inventory
- [ ] Push committed history to GitHub

---

## License

This project is for educational purposes only. All content, data, and images are sourced from official Czech public sources (ČSÚ, Prague City Hall, Prague City Tourism, etc.) and are attributed in the [About Us](https://ljy-liu29.github.io/Prague-Outdoors/about.html) page.

---

*Built with ❤️ by students of CULS Prague — Faculty of Economics and Management*
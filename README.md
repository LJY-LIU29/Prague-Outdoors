# Prague Outdoors — Green Prague through the seasons

**Prague Outdoors** is a responsive, accessible, multi-page front-end web guide to the parks, forests, riverbanks, and green spaces of Prague. Built as a student project for *Internet Technologies – Client Side* (Winter Semester 2026/27) at Czech University of Life Sciences Prague (Faculty of Economics and Management).

> **Teaching Notice:** This project was created by students for teaching purposes only.

---

## 📄 Documentation

**Technical Documentation (Parts 2 & 3):** [`3_Prague_Outdoors_Documentation.pdf`](3_Prague_Outdoors_Documentation.pdf) — 25-page project realisation and technical documentation covering:
- Project overview, regional scope (LAU CZ0100), target groups
- Functional & non-functional requirements (8 modules)
- System design: 10 pages, design tokens, WebP pipeline, data layer
- Development increments (7 increments), team responsibilities, AI collaboration
- Testing protocol: **100/100 Lighthouse Performance** on all 10 pages, LCP 1.23–1.40s, CLS 0.00
- WCAG 2.2 AA contrast verification (15/15 pairs, min 6.18:1)
- W3C CSS Validator: 0 errors across 3 stylesheets
- Course requirements coverage mapping (A1–K3)
- Next semester backend integration plan

**Part 1 Analysis & Wireframes:** [`1_Prague_Outdoors_Analysis_Wireframes.pdf`](1_Prague_Outdoors_Analysis_Wireframes.pdf) — Card sorting, sitemap, navigation storyboard, use-case diagrams, wireframes

---

## Live Demo

🌐 **Production:** https://ljy-liu29.github.io/Prague-Outdoors/  
🔧 **Local Development:** See [Run it step by step](#run-it-step-by-step)

---

## 📊 Performance Highlights (from Documentation)

| Metric | Target | Achieved (Lab) | Evidence |
|--------|--------|----------------|----------|
| Lighthouse Performance | ≥ 90 | **100** (all 10 pages) | `evidence/lighthouse/summary.json` |
| Largest Contentful Paint | ≤ 2.5 s | **1.23–1.40 s** | `evidence/lighthouse/*.html` |
| Cumulative Layout Shift | ≤ 0.1 | **0.00** | `evidence/lighthouse/*.html` |
| Total Blocking Time | ≤ 200 ms | **0–20.4 ms** | `evidence/lighthouse/*.html` |
| WCAG 2.2 AA Contrast | ≥ 4.5:1 | **6.18:1 – 16.35:1** (15/15 pairs) | `evidence/automated-audit.txt` |
| W3C CSS Validation | 0 errors | **0 errors** (3 files) | `evidence/css-validation-report.json` |
| Broken Links | 0 | **0** | `evidence/automated-audit.txt` |

> **Note:** Performance measurements are local lab results under simulated mobile throttling (not real-user field data).

---

## Features

### Interactive Place Explorer
- **8 Featured Green Spaces** — Petřín, Vyšehrad, Kampa, Charles Bridge, Kunratický les, Prokopské údolí, Park Ladronka, Prague Zoo
- **Category Filtering** — Filter places by type: Forest, Valley, River, Park, Historic Site, Zoo, Nature Reserve
- **Detailed Place Cards** — Each place shows summary, district, elevation/area, transport connections, highlights, and best season
- **Interactive Map** — Leaflet.js map with 8 color-coded markers, custom icons, reset view button, and OpenStreetMap link
- **Modal Details** — Click any marker or card button to see full place information in an accessible modal dialog

### Seasonal Planning
- **Seasonal Tabs** — Spring, Summer, Autumn, Winter with tailored content for each season
- **Seasonal Highlights** — What to see, where to go, and seasonal events for each period
- **Responsive Design** — Works seamlessly from mobile (320px) to desktop (1440px+)

### Events & Activities
- **Dynamic Event Calendar** — Events loaded via Fetch API with loading, error, and empty states
- **Category Tags** — Events tagged by type (festival, market, sport, cultural, nature)
- **Location Integration** — Events linked to their green space locations

### Walking Routes
- **4 Curated Walks** — Comparison table with distance, duration, difficulty, and highlights
- **Detailed Route Cards** — Step-by-step descriptions, elevation profiles, and transport connections
- **Place Integration** — Routes connect multiple green spaces with transport guidance

### Local Directory
- **Producers & Markets** — Farmers' markets, local producers, and neighborhood services near green spaces
- **Search & Filter** — Find services by category and location
- **Contact Information** — Addresses, opening hours, and contact details

### Transport Guide
- **PID Integration** — Metro, tram, and bus connections to every green space
- **Protected Area Rules** — Guidelines for nature reserves and protected zones
- **Accessibility Notes** — Step-free access and barrier-free routes where available

### Contact & Planning
- **Validated Contact Form** — JSON payload submission with client-side validation
- **Plan Your Visit** — Practical information, accessibility notes, and suggestion form
- **Mock API Mode** — Works offline with local JSON data; ready for backend integration

---

## Technology Stack

| Layer | Technology |
|-------|------------|
| **HTML** | Semantic HTML5 (9 pages), Microdata/JSON-LD structured data, ARIA roles |
| **CSS** | CSS Custom Properties (design tokens), Flexbox, CSS Grid, Mobile-first, WCAG 2.2 AA contrast, `prefers-reduced-motion` |
| **JavaScript** | Vanilla ES Modules (zero dependencies), Central Fetch layer with mock/production config, Progressive enhancement |
| **Map** | Leaflet.js 1.9.4 + OpenStreetMap tiles, custom DivIcon markers |
| **Assets** | SVG logo/favicon, 13 WebP images (400w/800w/1200w responsive, srcset/sizes) |
| **Architecture** | Static site, no build step, no framework, ready for GitHub Pages deployment |

---

## Project Structure

```text
├── README.md
├── PRD.md                 # Product Requirements Document
├── DoD.md                 # Definition of Done
├── AI-LOG.md              # AI-assisted development log
├── EVALUATION.md          # Evaluation & validation reports
├── 1_Prague_Outdoors_Analysis_Wireframes.pdf   # Part 1: Analysis & wireframes
├── 3_Prague_Outdoors_Documentation.pdf         # Part 2 & 3: Technical documentation
├── .gitignore
├── robots.txt
├── pages/                 # All HTML pages
│   ├── index.html         # Home page with hero, places, map
│   ├── places.html        # All places with filtering
│   ├── trails.html        # Walking routes & comparison
│   ├── seasons.html       # Seasonal guide with tabs
│   ├── events.html        # Event calendar
│   ├── local.html         # Local markets & producers
│   ├── transport.html     # Transport guide & rules
│   ├── plan.html          # Plan visit & contact form
│   └── about.html         # Project info & sources
├── public/                # Static public files
│   └── sitemap.xml        # SEO sitemap
├── css/                   # Stylesheets
│   ├── tokens.css         # Design tokens (colors, spacing, typography)
│   ├── base.css           # Reset, typography, layout primitives
│   └── components.css     # UI components (cards, forms, tables, footer, map, etc.)
├── js/                    # JavaScript modules
│   ├── config.js          # API endpoints & mock config
│   ├── data.js            # Central Fetch abstraction
│   ├── main.js            # Shared utilities (mobile nav, modal, etc.)
│   ├── places.js          # Places filter & deep linking
│   ├── seasons.js         # Seasonal tabs
│   ├── events.js          # Event calendar & Fetch states
│   ├── local.js           # Producer directory
│   ├── index.js           # Home page map & modal
│   └── plan.js            # Contact form + API placeholders
├── data/                  # JSON datasets (mock API responses)
│   ├── places.json
│   ├── trails.json
│   ├── events.json
│   ├── local.json
│   ├── weather.json
│   ├── map-points.json
│   └── contact-response.json
├── assets/                # Static assets
│   ├── logo.svg
│   ├── favicon.svg
│   └── images/            # WebP illustrations (responsive)
├── design/                # Design documentation
│   ├── DESIGN.md          # Design system documentation
│   ├── ASSETS.md          # Asset inventory & sources
│   └── source/            # Figma exports, source images
└── evidence/              # Audit & validation reports
    ├── automated-audit.txt
    ├── accessibility-notes.md
    └── lighthouse/        # Lighthouse CI reports
```

---

## Run it step by step

Because the site uses ES Modules (`type="module"`) and `fetch()` for JSON datasets, it **must be served over HTTP** — opening `index.html` via `file://` will not work.

### What you need

- **Python 3** (built-in on macOS & Linux) — or Node.js / VS Code
- **Git** (to clone the repository)
- A modern browser (Chrome, Firefox, Safari, Edge)

### Step 1 — Clone the repository

```bash
git clone https://github.com/LJY-LIU29/Prague-Outdoors.git
cd Prague-Outdoors
```

### Step 2 — Start a local server

**Option A — Python 3 (recommended, no install needed)**
```bash
# From the project root
python3 -m http.server 8080
```
Then open: **http://localhost:8080/pages/index.html**

**Option B — Node.js `serve`**
```bash
npx serve -l 8080
```
Then open: **http://localhost:8080/pages/index.html**

**Option C — VS Code Live Server**
1. Install "Live Server" extension in VS Code
2. Right-click `pages/index.html` → **Open with Live Server**

**Option D — Any static server**
```bash
# PHP
php -S localhost:8080

# Ruby
ruby -run -ehttpd . -p8080

# Go
go run github.com/gaorx/gohttp/cmd/gohttp@latest -p 8080
```

### Step 3 — Explore the site

Navigate through all 9 pages:
- **Home** (`index.html`) — Hero, featured places, interactive map
- **Places** (`places.html`) — All 8 places with category filter
- **Walks** (`trails.html`) — 4 walking routes with comparison table
- **Seasons** (`seasons.html`) — Spring/Summer/Autumn/Winter tabs
- **Events** (`events.html`) — Dynamic event calendar
- **Local** (`local.html`) — Markets & producers directory
- **Transport** (`transport.html`) — PID connections & rules
- **Plan Visit** (`plan.html`) — Practical info & contact form
- **About Us** (`about.html`) — Project background & sources

---

## 📋 Course Requirements Coverage (A1–K3)

The project satisfies all course requirements for *Internet Technologies – Client Side* (Winter 2026/27). Full mapping in [`3_Prague_Outdoors_Documentation.pdf`](3_Prague_Outdoors_Documentation.pdf) Table 4-5 and `EVALUATION.md`:

| Group | Requirement | Implementation |
|-------|-------------|----------------|
| **A1–A6** | PRD, DoD, increments, AI log, explainability | `PRD.md`, `DoD.md`, `AI-LOG.md`; plain HTML/CSS/JS |
| **B1–B4** | ≥ 8 subpages, shared nav, form, data list, widgets | **10 pages** in `pages/`; Leaflet 1.9.4 + SRI; `<dialog>`, APG tabs, `<details>`, radio filter |
| **C1–C4** | Wireframes, DESIGN.md contrast, SVG/WebP, ASSETS.md | Follows Part 1 PDF; **15 contrast pairs ≥ 4.5:1**; SVG logo/favicon; **40 WebP files** |
| **D1–D3** | Mobile-first breakpoints, no overflow, Flexbox & Grid | `css/base.css` & `css/components.css` (48rem/64rem); `.table-wrap` |
| **E1–E4** | WCAG 2.2 AA, semantic HTML + ARIA, contrast, reduced motion | Landmarks, skip link, `:focus-visible`, `prefers-reduced-motion`, min **6.18:1** |
| **F1–F3** | W3C valid HTML/CSS, clean folders + README, no secrets | **0 CSS errors**; `README.md`; no API keys, no EXIF GPS, no `node_modules` |
| **G1–G5** | Lighthouse ≥ 90, LCP/CLS/TBT, WebP, small JS, lab note | **100/100** Performance on all 10 pages; LCP **1.23–1.40 s**; CLS **0.00** |
| **H1–H4** | JSON data, Fetch module, UI states, central config, JSON form | **7 JSON files**; `js/data.js` & `js/config.js`; loading/error/empty states |
| **I1–I4** | Unique titles/descriptions, 1 `<h1>`, canonical/OG, sitemap, JSON-LD | `evidence/automated-audit.txt` (10/10), `robots.txt`, `public/sitemap.xml` |
| **J1–J4** | Cross-browser, authors on 1st page, teaching notice, GitHub link | Authors on `index.html`; teaching notice in every header; GitHub link in README |
| **K1–K3** | EVALUATION.md with evidence & reflection; ZIP ready | `EVALUATION.md`, `evidence/` (Lighthouse, validators, checklists), no `node_modules` |

---

## Deployment

### GitHub Pages (Automatic)
The site is configured for GitHub Pages deployment from the `main` branch. After pushing changes:

1. Go to **Settings → Pages** in the GitHub repository
2. Source: **Deploy from a branch** → `main` → `/(root)`
3. The site will be available at: `https://LJY-LIU29.github.io/Prague-Outdoors/`

> **Note:** Because HTML files are in `pages/`, GitHub Pages will serve them at `/pages/index.html`. For root deployment (`/`), move HTML files to root or configure a custom domain with path rewriting.

### Other Static Hosts
Works on any static host: Netlify, Vercel, Cloudflare Pages, Firebase Hosting, etc. Just set the **publish directory** to the project root.

---

## 🚀 Next Semester Plan (Backend Integration)

Per the technical documentation, the codebase is prepared for backend integration:

1. **Contact Form → Real Backend** — Change `USE_MOCK_DATA` to `false` in `js/config.js` and point `contactSubmit` to your backend endpoint (POST JSON).
2. **Live Weather API** — Connect `plan.html` weather preview to a forecast API (e.g., Open-Meteo, ČHMÚ) via `fetchResource("weather")`.
3. **Live Events & Trail Data** — Load events, local producers, and map markers from backend JSON endpoints into `events.html`, `local.html`, and the home page map.
4. **Producer/Event Submissions** — Extend the validated form on `plan.html` to submit new listings to the backend.

All Fetch calls route through `js/data.js` with centralized config in `js/config.js` — only endpoints need updating.

---

## Accessibility

- **WCAG 2.2 AA** — Semantic HTML, ARIA roles, focus management, skip links, sufficient contrast
- **Responsive** — Mobile-first, works from 320px to 1440px+
- **Keyboard Navigation** — All interactive elements accessible via keyboard
- **Screen Reader Support** — Proper heading structure, landmarks, labels, and live regions
- **Reduced Motion** — Respects `prefers-reduced-motion` for animations
- **Valid HTML/CSS** — W3C Nu HTML Checker, W3C CSS Validator
- **JSON-LD** — Structured data for places, events, organization
# Prague Outdoors — Green Prague through the seasons

**Prague Outdoors** is a responsive, accessible, multi-page front-end web guide to the parks, forests, riverbanks, and green spaces of Prague. Built as a student project for *Internet Technologies – Client Side* (Winter Semester 2026/27) at Czech University of Life Sciences Prague (Faculty of Economics and Management).

> **Teaching Notice:** This project was created by students for teaching purposes only.

---

## Live Demo

🌐 **Production:** https://ljy-liu29.github.io/Prague-Outdoors/  
🔧 **Local Development:** See [Run it step by step](#run-it-step-by-step)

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
├── 1_Prague_Outdoors_Analysis_Wireframes.pdf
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

## Accessibility

- **WCAG 2.2 AA** — Semantic HTML, ARIA roles, focus management, skip links, sufficient contrast
- **Responsive** — Mobile-first, works from 320px to 1440px+
- **Keyboard Navigation** — All interactive elements accessible via keyboard
- **Screen Reader Support** — Proper heading structure, landmarks, labels, and live regions
- **Reduced Motion** — Respects `prefers-reduced-motion` for animations
- **Valid HTML/CSS** — W3C Nu HTML Checker, W3C CSS Validator
- **JSON-LD** — Structured data for places, events, organization

---

## Development

### API Layer (`js/config.js` + `js/data.js`)
The Fetch abstraction supports both **mock mode** (local JSON files) and **production mode** (real API endpoints):

```js
// js/config.js
export const APP_CONFIG = Object.freeze({
  USE_MOCK_DATA: true,  // Set false for production
  ENDPOINTS: Object.freeze({
    places: "../data/places.json",
    // ...other endpoints
  })
});
```

### Adding New Places
1. Add entry to `data/places.json`
2. Add card markup to `pages/places.html` (follow existing pattern)
3. Add coordinates to `pages/index.html` map initialization (or map-points.json)
4. Add images to `assets/images/` (400w/800w/1200w WebP)
5. Run Lighthouse audit on affected pages

### CSS Design Tokens (`css/tokens.css`)
All colors, spacing, typography, and breakpoints defined as CSS custom properties for easy theming.

---

## Credits

**Data Sources:**
- Czech Statistical Office (ČSÚ) — LAU codes, demographics
- Prague City Hall (Magistrát hl. m. Prahy) — Parks, forests, protected areas
- Prague City Tourism — Visitor information, events
- PID (Praha Integrovaná Doprava) — Public transport connections
- OpenStreetMap contributors — Map tiles & geographic data

**Icons & Assets:**
- Custom SVG logo & favicon
- Leaflet.js for interactive maps
- System UI fonts (no external font loading)

---

*Built with ❤️ by students of CULS Prague — Faculty of Economics and Management*
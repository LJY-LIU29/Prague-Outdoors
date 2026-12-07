# Prague Outdoors — Project Presentation

**Green Prague through the seasons**  
A responsive, accessible, multi-page front-end web guide to Prague's parks, forests, riverbanks, and green spaces.

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Key Features & Functions](#key-features--functions)
3. [Technical Architecture](#technical-architecture)
4. [Web Technologies Used](#web-technologies-used)
5. [Accessibility & Standards](#accessibility--standards)
6. [Project Structure](#project-structure)
7. [Development Workflow](#development-workflow)
8. [Deployment](#deployment)
9. [Future Enhancements](#future-enhancements)

---

## 🎯 Project Overview

### Purpose
**Prague Outdoors** is a student project for the course **Internet Technologies – Client Side (INFOAN3k / ETE52E)**, Winter Semester 2026/27, at the **Czech University of Life Sciences Prague (Faculty of Economics and Management)**.

The goal: Create a clear, accessible, mobile-friendly web guide helping both visitors and residents discover Prague's rich network of parks, forests, riverbanks, and walking trails — all reachable by public transport.

### Target Audience
- Tourists seeking nature experiences beyond the historic centre
- Prague residents looking for new walking routes
- Cyclists, inline skaters, families, and urban explorers
- Local producers and event organisers

### Scope
- **8 featured green spaces** across Prague
- **4 curated walking routes** with detailed comparison
- **Seasonal planner** for all four seasons
- **Dynamic event calendar** loaded via Fetch API
- **Interactive map** with Leaflet.js + OpenStreetMap
- **Transport guide** with PID connections
- **Local markets & services directory**
- **Contact form** for suggestions (demo mode)

---

## 🌟 Key Features & Functions

### 1. Places Explorer (`places.html`)
| Function | Description |
|----------|-------------|
| **Category Filter** | Radio-button filter: All, Forest, Valley, River, Park, Historic Site, Zoo |
| **Multi-category Support** | Vyšehrad appears in both "Park" and "Historic Site" |
| **Deep Linking** | Hash-based URLs from Walks page (e.g., `places.html#vysehrad`) |
| **Quick Details Modal** | Click "Quick details" → modal with transport, highlights, best season |
| **Responsive Cards** | CSS Grid layout: 1 col mobile → 2 col tablet → 3 col desktop |
| **WCAG Compliant** | ARIA labels, keyboard navigation, focus management |

**Featured Places:**
1. **Petřín** (Park & Hill) – Orchards, Rose Garden, Lookout Tower
2. **Vyšehrad** (Park & Historic Site) – Brick ramparts, Slavín cemetery, Vltava views
3. **Kampa & Čertovka** (River & Island Park) – Mill wheel, shaded lawns
4. **Charles Bridge** (Historic Site) – Střelecký Island, dawn walks
5. **Kunratický les** (Forest) – 295 ha, Nový hrad ruins, deer enclosure
6. **Prokopské údolí** (Valley / Nature Reserve) – Limestone cliffs, quarry lake
7. **Park Ladronka** (Park) – 4.2 km lit circuit, Witches' Night festival
8. **Prague Zoo** (Zoo) – Troja valley, Botanical Garden neighbour

---

### 2. Walks Comparison (`trails.html`)
| Function | Description |
|----------|-------------|
| **Comparison Table** | Distance, time, difficulty, surface, transit start (scrollable on mobile) |
| **Route Detail Cards** | 4 cards with descriptions, tags, links to place profiles & transport |
| **Accordion Safety Tips** | Footwear & surfaces, Czech trail blazes, seasonal ticks (expandable) |
| **Difficulty Grading** | Easy, Moderate, Easy–Moderate with terrain notes |

**Routes:**
- **Nový hrad loop** – 5.2 km, 1.5 h, Easy–Moderate, Metro C Roztyly
- **Up Petřín hill** – 3.4 km, 1.2 h, Moderate (steep), Tram 9/12/22 Újezd
- **Prokopské údolí** – 6.0 km, 2.0 h, Easy/Moderate, Metro B Jinonice / Train S6
- **River walk Kampa–Charles Bridge** – 2.6 km, 50 min, Easy, Tram 12/22 Hellichova

---

### 3. Seasonal Planner (`seasons.html`)
| Function | Description |
|----------|-------------|
| **Tabbed Interface** | ARIA-compliant tabs: Spring, Summer, Autumn, Winter |
| **Detailed Panels** | Highlights + "What to pack" for each season |
| **Grid Overview** | 4 cards with images, tags, best places per season |
| **CTA to Events** | Button linking to Events page |

**Seasonal Content:**
- **Spring** – Petřín blossoms, Prokopské wildflowers, Witches' Night (30 Apr)
- **Summer** – Kunratický les shade, Kampa/Střelecký islands, Troja breezes
- **Autumn** – Vyšehrad panoramas, Děvín ridge, golden Kunratický les
- **Winter** – Vltava swans, Karlín Advent markets, Holešovice Hall 22

---

### 4. Events Calendar (`events.html`)
| Function | Description |
|----------|-------------|
| **Fetch API Integration** | Loads from `data/events.json` via central `data.js` abstraction |
| **Loading/Error/Empty States** | Progressive enhancement with status banners |
| **Season Filter** | Dropdown: All / Spring / Summer / Autumn / Winter |
| **Event Cards** | Tag, title, date/location, description, public transport |
| **Noscript Fallback** | Static event cards when JS disabled |
| **Mock/Production Ready** | Configurable via `config.js` |

**Sample Events:**
- Witches' Night at Park Ladronka (Spring)
- Karlín Christmas Market (Winter)
- Community walks, markets, workshops

---

### 5. Interactive Map (`index.html`)
| Function | Description |
|----------|-------------|
| **Leaflet.js 1.9.4** | OpenStreetMap tiles, responsive 500px height |
| **8 Custom Markers** | Color-coded by category (park, forest, river, etc.) |
| **Reset View Button** | Returns to default center (50.0755, 14.4378) zoom 12 |
| **OpenStreetMap Link** | Opens full OSM map centered on Prague |
| **Marker Click** | Logs place ID (ready for modal integration) |
| **Fallback Init** | Retry logic if Leaflet loads late |

---

### 6. Local Markets & Services (`local.html`)
| Function | Description |
|----------|-------------|
| **Fetch-based Directory** | Loads producers from `data/local.json` |
| **Loading/Empty/Error States** | Consistent with Events page |
| **Category Tags** | Markets, Outdoor Services |
| **Producer Cards** | Name, district/hours, summary, transport |
| **Call-to-Action** | Form link for producers to apply |

---

### 7. Transport & Rules (`transport.html`)
| Function | Description |
|----------|-------------|
| **PID Connections Table** | 8 destinations × Metro/Tram/Train/Bus, step-free info |
| **Protected Area Accordions** | Nature reserves, municipal forests, shared paths |
| **Rules Content** | Stay on trails, no fires, leashed dogs, carry out litter |
| **CTA to Plan Visit** | Links to weather/map planning page |

---

### 8. Plan Your Visit (`plan.html`)
| Function | Description |
|----------|-------------|
| **Metro Quick Reference** | 4 lines × key stations × green areas reached |
| **Good-to-Know Tips** | PID tickets, signage, reserve respect |
| **API Placeholders** | Map & Weather widgets (ready for next semester) |
| **Contact Form** | Validated, accessible, JSON payload demo |
| **Form Validation** | Real-time field validation, ARIA live errors |
| **Submit Simulation** | Mock success/error responses |

---

### 9. About Us (`about.html`)
| Section | Content |
|---------|---------|
| **Project Goal** | Course context, sustainability mission, 8 green areas |
| **Authors** | Liu Jingyi (LJY-LIU29), Lijie Luo, Zongyuan Chi |
| **Key Sources** | ČSÚ, Prague City Hall, Prague City Tourism, Vyšehrad NP, Prague Zoo, Praha 6, Pražská tržnice |
| **Technical Notes** | Static site, semantic HTML5, CSS custom properties, vanilla JS modules, WCAG 2.2 AA, progressive enhancement |

---

### 10. Shared UI Components (All Pages)
| Component | Features |
|-----------|----------|
| **Header/Navigation** | Responsive hamburger menu, ARIA-current, skip link |
| **Footer** | Deep green (#132A1F), 2×4 nav grid, centered GitHub/student info, single divider |
| **Breadcrumbs** | Home → Current page |
| **Cards** | Media + body + actions, consistent styling |
| **Buttons** | Primary, Secondary, Outline variants |
| **Forms** | Accessible labels, error states, checkboxes |
| **Accordions** | `<details>`/`<summary>` native, open by default |
| **Tables** | Scrollable wrapper, caption, scope headers |

---

## 🏗 Technical Architecture

### Architecture Pattern
```
┌─────────────────────────────────────────────────────────────┐
│                    BROWSER (Client)                          │
├─────────────────────────────────────────────────────────────┤
│  HTML5 (Semantic)  │  CSS3 (Custom Properties, Grid, Flex)  │
│  Vanilla JS (ESM)  │  Leaflet.js (Map)                      │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              FETCH ABSTRACTION LAYER (data.js)               │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐   │
│  │  Mock Mode   │    │  Config.js   │    │  Production  │   │
│  │ (local JSON) │◄───│  (API URLs)  │───►│   API Ready  │   │
│  └──────────────┘    └──────────────┘    └──────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    LOCAL JSON DATASETS                       │
│  places.json  trails.json  events.json  local.json          │
│  weather.json  map-points.json  contact-response.json       │
└─────────────────────────────────────────────────────────────┘
```

### Key Design Decisions
| Decision | Rationale |
|----------|-----------|
| **No Framework** | Zero dependencies, minimal bundle, educational value |
| **ES Modules** | Native browser support, clear dependency graph |
| **CSS Custom Properties** | Single source of truth for design tokens, easy theming |
| **Fetch Abstraction** | Swap mock ↔ production without changing page code |
| **Progressive Enhancement** | Core content works without JS; map/events enhance |
| **Mobile-First CSS** | Base styles for mobile, enhance with media queries |
| **Semantic HTML5** | SEO, accessibility, maintainability |

---

## 🛠 Web Technologies Used

### Core Technologies
| Category | Technologies |
|----------|--------------|
| **Markup** | HTML5 (semantic: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<dialog>`, `<details>`, `<summary>`) |
| **Styling** | CSS3: Custom Properties, Flexbox, CSS Grid, Media Queries, `prefers-reduced-motion`, `clamp()` fluid typography |
| **Scripting** | Vanilla JavaScript (ES2022): ES Modules, `fetch()`, `async/await`, `IntersectionObserver`, `AbortController` |
| **Mapping** | Leaflet.js 1.9.4 (via CDN), OpenStreetMap tiles |
| **Data** | JSON (mock API responses), JSON-LD (structured data) |

### CSS Architecture
```
src/css/
├── tokens.css       # Design tokens: colors, spacing, typography, breakpoints, shadows, radii
├── base.css         # Reset, typography, layout primitives, utility classes
└── components.css   # UI components: buttons, cards, forms, tables, footer, nav, modals, map
```

**Key CSS Custom Properties:**
```css
:root {
  --color-primary: #1B6B45;
  --color-primary-hover: #155536;
  --color-notice-bg: #132A1F;      /* Footer deep green */
  --color-surface: #ffffff;
  --color-surface-alt: #f5f9f6;
  --color-text: #1a1a1a;
  --color-text-muted: #4a4a4a;
  --space-1: 0.25rem;  --space-2: 0.5rem;  --space-3: 1rem;
  --space-4: 1.5rem;   --space-5: 2rem;    --space-6: 3rem;
  --text-xs: 0.75rem;  --text-sm: 0.875rem; --text-base: 1rem;
  --text-lg: 1.125rem; --text-xl: 1.5rem;  --text-2xl: 2rem;
  --radius-sm: 4px;    --radius-md: 8px;   --radius-lg: 12px;
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
}
```

### JavaScript Modules
```
src/js/
├── config.js        # API endpoints, mock mode toggle
├── data.js          # Central fetchResource() abstraction
├── main.js          # Shared: mobile nav, place modal, utilities
├── places.js        # Filter, deep linking, hash handling
├── seasons.js       # Tab switching, ARIA management
├── events.js        # Calendar render, filter, fetch states
├── local.js         # Producer directory render
└── plan.js          # Contact form validation, API placeholders
```

**Central Fetch Layer (`data.js`):**
```javascript
export async function fetchResource(resource, options = {}) {
  const { simulateError = false } = options;
  if (API_CONFIG.mockMode) {
    return fetch(`/data/${resource}.json`).then(r => r.json());
  }
  // Production: fetch from API_CONFIG.baseUrl
}
```

### Structured Data (JSON-LD)
Each page includes Schema.org markup:
- **index.html**: `TouristDestination`
- **places.html**: `ItemList` (8 places)
- **trails.html**: `WebPage` (walking routes)
- **seasons.html**: `WebPage` (seasonal guide)
- **events.html**: `Event` (individual events)
- **local.html**: `WebPage` (markets/services)
- **transport.html**: `WebPage` (transport/rules)
- **plan.html**: `ContactPage`
- **about.html**: `AboutPage`

---

## ♿ Accessibility & Standards

### WCAG 2.2 AA Compliance
| Criterion | Implementation |
|-----------|----------------|
| **1.1.1 Non-text Content** | All images have descriptive `alt`; SVG icons use `aria-hidden` |
| **1.3.1 Info & Relationships** | Semantic HTML, proper heading hierarchy, `<table>` with `<caption>`, `<th scope>` |
| **1.4.3 Contrast (Minimum)** | Design tokens ensure 4.5:1 text, 3:1 UI components |
| **1.4.4 Resize Text** | `rem` units, fluid typography, no fixed px text sizes |
| **2.1.1 Keyboard** | All interactive elements focusable, visible focus rings |
| **2.1.2 No Keyboard Trap** | Modal traps focus, `Escape` closes, focus returns to trigger |
| **2.4.1 Bypass Blocks** | Skip link on every page |
| **2.4.3 Focus Order** | Logical DOM order matches visual order |
| **2.4.7 Focus Visible** | Custom `:focus-visible` styles on all interactive elements |
| **3.2.2 On Input** | Form validation on submit, not on blur |
| **3.3.1 Error Identification** | ARIA live errors linked via `aria-describedby` |
| **3.3.2 Labels/Instructions** | All inputs have `<label>`, required marked with `*` |

### Additional Accessibility Features
- **ARIA Roles**: `tablist`/`tab`/`tabpanel`, `dialog`, `region` (scrollable tables), `status`/`alert`
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` disables transitions
- **Responsive**: 320px – 1440px+ tested
- **No JS Fallback**: Content accessible, events/places render via noscript

### Validation Reports
- **HTML**: W3C Nu HTML Checker — 0 errors
- **CSS**: W3C CSS Validator — 0 errors
- **JSON-LD**: Schema Markup Validator — valid
- **Lighthouse**: Performance ≥ 90, Accessibility 100, Best Practices ≥ 90, SEO ≥ 90

---

## 📁 Project Structure

```
prague-outdoors/
├── index.html
├── places.html
├── trails.html
├── seasons.html
├── events.html
├── local.html
├── transport.html
├── plan.html
├── about.html
├── robots.txt
├── sitemap.xml
├── .nojekyll
├── css/
│   ├── tokens.css
│   ├── base.css
│   └── components.css
├── js/
│   ├── config.js
│   ├── data.js
│   ├── main.js
│   ├── places.js
│   ├── seasons.js
│   ├── events.js
│   ├── local.js
│   └── plan.js
├── data/
│   ├── places.json
│   ├── trails.json
│   ├── events.json
│   ├── local.json
│   ├── weather.json
│   ├── map-points.json
│   └── contact-response.json
└── assets/
    ├── logo.svg
    ├── favicon.svg
    └── images/
        ├── hero-prague-400.webp
        ├── hero-prague-800.webp
        ├── hero-prague-1200.webp
        ├── place-petrin-400.webp
        ├── place-petrin-800.webp
        ├── place-petrin-1200.webp
        ├── place-vysehrad-400.webp
        ├── place-vysehrad-800.webp
        ├── place-vysehrad-1200.webp
        ├── place-kampa-400.webp
        ├── place-kampa-800.webp
        ├── place-kampa-1200.webp
        ├── place-charles-bridge-400.webp
        ├── place-charles-bridge-800.webp
        ├── place-charles-bridge-1200.webp
        ├── place-kunraticky-400.webp
        ├── place-kunraticky-800.webp
        ├── place-kunraticky-1200.webp
        ├── place-prokopske-400.webp
        ├── place-prokopske-800.webp
        ├── place-prokopske-1200.webp
        ├── place-ladronka-400.webp
        ├── place-ladronka-800.webp
        ├── place-ladronka-1200.webp
        ├── place-zoo-400.webp
        ├── place-zoo-800.webp
        ├── place-zoo-1200.webp
        ├── season-spring-400.webp
        ├── season-spring-800.webp
        ├── season-spring-1200.webp
        ├── season-summer-400.webp
        ├── season-summer-800.webp
        ├── season-summer-1200.webp
        ├── season-autumn-400.webp
        ├── season-autumn-800.webp
        ├── season-autumn-1200.webp
        ├── season-winter-400.webp
        ├── season-winter-800.webp
        └── season-winter-1200.webp
```

---

## 🔄 Development Workflow

### Local Development
```bash
# Clone
git clone https://github.com/LJY-LIU29/Prague-Outdoors.git
cd Prague-Outdoors

# Serve (Python 3)
python3 -m http.server 8080
# Open http://localhost:8080/

# Or VS Code Live Server: Right-click index.html → "Open with Live Server"
# Or Node: npx serve -l 8080
```

### Adding a New Place
1. **Add data** → `data/places.json`
2. **Add card markup** → `places.html` (follow existing pattern with `data-place-card`, `data-category`, etc.)
3. **Add map coordinates** → `index.html` → `placeCoords` object
4. **Add category color** → `index.html` → `categoryColors` object
5. **Test** → Run Lighthouse on `places.html` and `index.html`

### Switching to Production API
```javascript
// js/config.js
export const API_CONFIG = {
  baseUrl: 'https://api.prague-outdoors.example',  // Your API
  mockMode: false,                                  // Set false
};
```
No changes needed in page modules — they use `fetchResource()` from `data.js`.

### Git Workflow
```bash
git checkout -b feature/new-place
# Make changes
git add .
git commit -m "feat: add new place [Name]"
git push origin feature/new-place
# Open PR → review → merge to main
```

---

## 🚀 Deployment

### GitHub Pages (Current)
1. **Repository**: https://github.com/LJY-LIU29/Prague-Outdoors
2. **Settings → Pages** → Source: Deploy from branch → `main` → `/ (root)`
3. **Live URL**: https://ljy-liu29.github.io/Prague-Outdoors/
4. **`.nojekyll`** included to bypass Jekyll processing

### Requirements for Static Hosting
- Any static host works: Netlify, Vercel, Cloudflare Pages, GitHub Pages
- No build step, no Node.js runtime required
- Serve root directory
- Ensure `Content-Type: application/json` for `.json` files

### Performance Optimisations
- **Responsive Images**: `srcset` with 400w/800w/1200w WebP
- **Lazy Loading**: `loading="lazy"` on all below-fold images
- **Font Preconnect**: Not used (system fonts only — zero font requests)
- **Minimal CSS**: ~15 KB gzipped
- **Minimal JS**: ~25 KB total across 8 modules
- **Leaflet from CDN**: Cached, SRI integrity hashes

---

## 🔮 Future Enhancements

### Semester 2 (Server-Side Integration)
| Feature | Description |
|---------|-------------|
| **Real API Backend** | Node.js/Express or Python/FastAPI with PostgreSQL |
| **User Authentication** | Login for producers/event organisers |
| **Admin Dashboard** | Manage places, events, producers |
| **Search & Autocomplete** | Full-text search across places, trails, events |
| **User Favourites** | Save places/walks to profile |
| **Multilingual** | Czech/English/German content |
| **PWA** | Service worker, offline cache, install prompt |

### Map Enhancements
- Marker clustering for dense areas
- Popup with place details on marker click
- GPX/KML export for walking routes
- Elevation profiles for trails

### Advanced Features
- **Weather Integration** | OpenWeatherMap or Czech Hydrometeorological Institute API
- **Real-time Transit** | PID API for live departures
- **Accessibility Audit** | Automated CI with axe-core
- **Internationalization** | i18next or similar

---

## 📚 References & Sources

### Official Data Sources
| Source | Data Used |
|--------|-----------|
| **Český statistický úřad (ČSÚ)** | Population, area statistics |
| **Magistrát hl. m. Prahy** | Park/forest boundaries, trail data, transport |
| **Prague City Tourism** | Event dates, visitor info |
| **Národní kulturní památka Vyšehrad** | Historic site details |
| **Zoologická zahrada hl. m. Prahy** | Zoo information |
| **Městská část Praha 6** | Park Ladronka data |
| **Pražská tržnice** | Holešovice Market Hall 22 |

### Technical References
- **MDN Web Docs** — HTML, CSS, JavaScript APIs
- **WCAG 2.2 Guidelines** — W3C
- **Leaflet.js Documentation** — Map implementation
- **OpenStreetMap** — Map tiles & attribution
- **Schema.org** — Structured data vocabulary

---

## 👥 Authors & Acknowledgements

| Name | GitHub | Role |
|------|--------|------|
| **Liu Jingyi** | [@LJY-LIU29](https://github.com/LJY-LIU29) | Front-end implementation, accessibility, repository |
| **Lijie Luo** | — | Analysis, content research, photography plan |
| **Zongyuan Chi** | — | Information architecture, wireframes, data modelling |

**Course:** Internet Technologies – Client Side  
**Institution:** Czech University of Life Sciences Prague  
**Faculty:** Faculty of Economics and Management  
**Semester:** Winter 2026/27  

---

## 📄 License

This project is for **educational purposes only**. All content, data, and images are sourced from official Czech public sources and attributed in the [About Us](about.html) page.

---

*Last updated: December 2026*  
*Document version: 1.0*  
*Project repository: https://github.com/LJY-LIU29/Prague-Outdoors*  
*Live demo: https://ljy-liu29.github.io/Prague-Outdoors/*
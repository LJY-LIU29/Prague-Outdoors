# Prague Outdoors — Project Documentation

> **Project:** Prague Outdoors — Green Prague through the seasons  
> **Course:** Internet Technologies – Client Side  
> **Semester:** Winter Semester 2026/27  
> **University:** Czech University of Life Sciences Prague (CULS)  
> **Faculty:** Faculty of Economics and Management  
> **Author:** Jingyi Liu (LJY-LIU29)  
> **Repository:** https://github.com/LJY-LIU29/Prague-Outdoors  
> **Live Demo:** https://ljy-liu29.github.io/Prague-Outdoors/

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Core Functions](#2-core-functions)
3. [Technical Architecture](#3-technical-architecture)
4. [Web Technologies Used](#4-web-technologies-used)
5. [Project Structure](#5-project-structure)
6. [Development Setup](#6-development-setup)
7. [Deployment](#7-deployment)
8. [Accessibility & Standards](#8-accessibility--standards)
9. [Future Improvements](#9-future-improvements)

---

## 1. Project Overview

### 1.1 Purpose
Prague Outdoors is a responsive, accessible, multi-page front-end web guide to Prague's green spaces — parks, forests, riverbanks, valleys, and nature reserves. It serves English-speaking visitors and residents who want to explore nature in Prague beyond the historic centre, without needing a car.

### 1.2 Target Audience
- Tourists visiting Prague looking for nature experiences
- International students and expats living in Prague
- Local residents seeking new walking routes and seasonal activities
- Nature enthusiasts and photographers

### 1.3 Key Value Propositions
- **No car needed** — All locations accessible via PID public transport (metro, tram, bus)
- **Seasonal guidance** — What to see and do in each season
- **Interactive exploration** — Map with 8 key locations, filterable place directory
- **Practical details** — Transport connections, opening hours, highlights, best seasons
- **Offline-capable** — Works with local JSON data (mock API mode)

### 1.4 Scope
9 HTML pages covering:
1. **Home** — Hero, featured places, interactive map
2. **Places** — All 8 places with category filtering
3. **Walks** — 4 curated walking routes
4. **Seasons** — Seasonal guide with tabs
5. **Events** — Dynamic event calendar
6. **Local** — Markets & producers directory
7. **Transport** — PID connections & protected area rules
8. **Plan Visit** — Practical info & contact form
9. **About Us** — Project background & sources

---

## 2. Core Functions

### 2.1 Interactive Place Explorer
| Feature | Description |
|---------|-------------|
| **8 Featured Green Spaces** | Petřín, Vyšehrad, Kampa, Charles Bridge, Kunratický les, Prokopské údolí, Park Ladronka, Prague Zoo |
| **Category Filtering** | Filter by type: Forest, Valley, River, Park, Historic Site, Zoo, Nature Reserve |
| **Detailed Place Cards** | Summary, district, elevation/area, transport connections, highlights, best season |
| **Interactive Map** | Leaflet.js map with 8 color-coded markers, custom icons, reset view button, OpenStreetMap link |
| **Modal Details** | Click any marker or card button → accessible modal with full place information |

### 2.2 Seasonal Planning
| Feature | Description |
|---------|-------------|
| **Seasonal Tabs** | Spring, Summer, Autumn, Winter with tailored content |
| **Seasonal Highlights** | What to see, where to go, and seasonal events for each period |
| **Responsive Design** | Works seamlessly from mobile (320px) to desktop (1440px+) |

### 2.3 Events & Activities
| Feature | Description |
|---------|-------------|
| **Dynamic Event Calendar** | Events loaded via Fetch API with loading, error, and empty states |
| **Category Tags** | Events tagged by type (festival, market, sport, cultural, nature) |
| **Location Integration** | Events linked to their green space locations |

### 2.4 Walking Routes
| Feature | Description |
|---------|-------------|
| **4 Curated Walks** | Comparison table with distance, duration, difficulty, highlights |
| **Detailed Route Cards** | Step-by-step descriptions, elevation profiles, transport connections |
| **Place Integration** | Routes connect multiple green spaces with transport guidance |

### 2.5 Local Directory
| Feature | Description |
|---------|-------------|
| **Producers & Markets** | Farmers' markets, local producers, neighborhood services near green spaces |
| **Search & Filter** | Find services by category and location |
| **Contact Information** | Addresses, opening hours, contact details |

### 2.6 Transport Guide
| Feature | Description |
|---------|-------------|
| **PID Integration** | Metro, tram, and bus connections to every green space |
| **Protected Area Rules** | Guidelines for nature reserves and protected zones |
| **Accessibility Notes** | Step-free access and barrier-free routes where available |

### 2.7 Contact & Planning
| Feature | Description |
|---------|-------------|
| **Validated Contact Form** | JSON payload submission with client-side validation |
| **Plan Your Visit** | Practical information, accessibility notes, suggestion form |
| **Mock API Mode** | Works offline with local JSON data; ready for backend integration |

---

## 3. Technical Architecture

### 3.1 Architecture Overview
```
┌─────────────────────────────────────────────────────────────┐
│                    BROWSER (Client)                         │
├─────────────────────────────────────────────────────────────┤
│  HTML5 (Semantic)                                           │
│  ├── pages/index.html         – Home page                   │
│  ├── pages/places.html        – Places with filtering       │
│  ├── pages/trails.html        – Walking routes              │
│  ├── pages/seasons.html       – Seasonal tabs               │
│  ├── pages/events.html        – Event calendar              │
│  ├── pages/local.html         – Local directory             │
│  ├── pages/transport.html     – Transport guide             │
│  ├── pages/plan.html          – Plan visit & contact        │
│  └── pages/about.html         – Project info                │
├─────────────────────────────────────────────────────────────┤
│  CSS3 (Custom Properties, Grid, Flexbox)                   │
│  ├── css/tokens.css       – Design tokens (colors, spacing) │
│  ├── css/base.css         – Reset, typography, layout       │
│  └── css/components.css   – UI components                   │
├─────────────────────────────────────────────────────────────┤
│  JavaScript (ES Modules, Vanilla)                           │
│  ├── js/config.js         – API endpoints & mock config     │
│  ├── js/data.js           – Central Fetch abstraction       │
│  ├── js/main.js           – Shared utilities                │
│  ├── js/places.js         – Places filter & deep linking    │
│  ├── js/seasons.js        – Seasonal tabs                   │
│  ├── js/events.js         – Event calendar & Fetch states   │
│  ├── js/local.js          – Producer directory              │
│  ├── js/index.js          – Home page map & modal           │
│  └── js/plan.js           – Contact form                    │
├─────────────────────────────────────────────────────────────┤
│  Data Layer (JSON)                                          │
│  ├── data/places.json       – Place details                 │
│  ├── data/trails.json       – Walking routes                │
│  ├── data/events.json       – Events calendar               │
│  ├── data/local.json        – Local producers               │
│  ├── data/weather.json      – Weather data (placeholder)    │
│  ├── data/map-points.json   – Map coordinates               │
│  └── data/contact-response.json – Form mock response       │
├─────────────────────────────────────────────────────────────┤
│  External Libraries                                         │
│  └── Leaflet.js 1.9.4 + OpenStreetMap tiles                │
└─────────────────────────────────────────────────────────────┘
```

### 3.2 Data Flow
```
User Interaction
      │
      ▼
┌─────────────┐     fetch()      ┌─────────────┐
│  UI/JS      │ ──────────────▶  │  Data Layer │
│  (ES Modules)                 │  (JSON files)│
└─────────────┘ ◀────────────── └─────────────┘
      │                          (Mock API Mode)
      ▼
┌─────────────┐
│  DOM Update │
│  (Progressive│
│   Enhancement)│
└─────────────┘
```

### 3.3 Key Architectural Decisions
| Decision | Rationale |
|----------|-----------|
| **Vanilla ES Modules** | Zero dependencies, fast loading, native browser support |
| **Central Fetch Layer** | Single point for mock/production switching, timeout handling |
| **CSS Custom Properties** | Easy theming, consistent design tokens |
| **Mobile-First CSS Grid/Flexbox** | Responsive without media query complexity |
| **Progressive Enhancement** | Core content works without JS; map/events enhance when available |
| **Static Site (No Build)** | Simple deployment to GitHub Pages, no CI/CD complexity |
| **Mock API Mode** | Works offline; ready for backend integration next semester |

---

## 4. Web Technologies Used

### 4.1 HTML5
| Feature | Implementation |
|---------|----------------|
| **Semantic Elements** | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<dialog>` |
| **ARIA Roles & Attributes** | `role="dialog"`, `aria-modal`, `aria-labelledby`, `aria-controls`, `aria-expanded`, `aria-current` |
| **Microdata / JSON-LD** | `TouristDestination`, `Event`, `Place` structured data for SEO |
| **Responsive Images** | `<picture>`, `srcset`, `sizes` for WebP (400w/800w/1200w) |
| **Forms** | Native validation (`required`, `type="email"`, `pattern`), custom JS validation |
| **Accessibility** | Skip links, focus management, heading hierarchy, landmarks |

### 4.2 CSS3
| Feature | Implementation |
|---------|----------------|
| **CSS Custom Properties** | Design tokens: colors, spacing, typography, breakpoints, shadows, radii |
| **CSS Grid** | 2×4 navigation grid, place cards, route comparison tables |
| **Flexbox** | Header, footer, card layouts, modal positioning |
| **Media Queries** | Mobile-first: 30rem, 48rem, 64rem, 768px breakpoints |
| **Container Queries** | Component-level responsiveness (where supported) |
| **Animation/Transition** | `prefers-reduced-motion` respected, smooth hover/focus transitions |
| **WCAG 2.2 AA Contrast** | All text/background combinations meet 4.5:1 ratio |

### 4.3 JavaScript (ES2022+)
| Feature | Implementation |
|---------|----------------|
| **ES Modules** | `import`/`export` with `type="module"` in HTML |
| **Fetch API** | Central `data.js` with timeout, abort controller, error handling |
| **Async/Await** | All async operations |
| **DOM APIs** | `querySelector`, `classList`, `dataset`, `dialog.showModal()` |
| **Event Handling** | Delegated events, passive listeners where appropriate |
| **Leaflet.js Integration** | Custom `L.DivIcon` markers, click handlers, keyboard accessibility |
| **LocalStorage** | Form draft persistence (planned) |

### 4.4 External Libraries
| Library | Version | Purpose | Loading |
|---------|---------|---------|---------|
| **Leaflet.js** | 1.9.4 | Interactive maps | `<script defer>` + CSS via CDN |
| **OpenStreetMap Tiles** | — | Map base layer | TileLayer in Leaflet |

### 4.5 Assets & Media
| Asset Type | Format | Optimization |
|------------|--------|--------------|
| **Logo/Favicon** | SVG | Scalable, small file size |
| **Photos** | WebP | 3 responsive widths (400w, 800w, 1200w) via `srcset` |
| **Icons** | Inline SVG | No extra requests, styleable via CSS |

### 4.6 Development Tools
| Tool | Purpose |
|------|---------|
| **Python `http.server`** | Local development server (ES modules require HTTP) |
| **VS Code Live Server** | Alternative local server with auto-reload |
| **W3C Validators** | HTML & CSS validation |
| **Lighthouse** | Performance, accessibility, SEO audits |
| **Git** | Version control with conventional commits |

---

## 5. Project Structure

```
prague-outdoors/
├── README.md
├── index.html                    # Root redirect → pages/index.html
├── .nojekyll                     # Disable Jekyll on GitHub Pages
├── .gitignore
├── pages/                        # All HTML pages (served at /pages/)
│   ├── index.html               # Home: hero, featured places, map
│   ├── places.html              # All places with category filter
│   ├── trails.html              # 4 walking routes + comparison
│   ├── seasons.html             # Seasonal tabs (Spring/Summer/Autumn/Winter)
│   ├── events.html              # Dynamic event calendar
│   ├── local.html               # Markets & producers directory
│   ├── transport.html           # PID connections & rules
│   ├── plan.html                # Plan visit & contact form
│   └── about.html               # Project background & sources
├── public/                       # Static public files
│   └── sitemap.xml              # SEO sitemap
├── css/                          # Stylesheets
│   ├── tokens.css               # Design tokens (colors, spacing, typography)
│   ├── base.css                 # Reset, typography, layout primitives
│   └── components.css           # UI components (cards, forms, tables, footer, map)
├── js/                           # JavaScript modules
│   ├── config.js                # API endpoints & mock config
│   ├── data.js                  # Central Fetch abstraction
│   ├── main.js                  # Shared utilities (mobile nav, modal)
│   ├── places.js                # Places filter & deep linking
│   ├── seasons.js               # Seasonal tabs
│   ├── events.js                # Event calendar & Fetch states
│   ├── local.js                 # Producer directory
│   ├── index.js                 # Home page map & modal
│   └── plan.js                  # Contact form + API placeholders
├── data/                         # JSON datasets (mock API responses)
│   ├── places.json
│   ├── trails.json
│   ├── events.json
│   ├── local.json
│   ├── weather.json
│   ├── map-points.json
│   └── contact-response.json
├── assets/                       # Static assets
│   ├── logo.svg
│   ├── favicon.svg
│   └── images/                  # WebP illustrations (responsive)
├── design/                       # Design documentation
│   ├── DESIGN.md                # Design system documentation
│   ├── ASSETS.md                # Asset inventory & sources
│   └── source/                  # Figma exports, source images
└── evidence/                     # Audit & validation reports
    ├── automated-audit.txt
    ├── accessibility-notes.md
    └── lighthouse/              # Lighthouse CI reports
```

---

## 6. Development Setup

### 6.1 Prerequisites
- **Git** — Version control
- **Python 3** (built-in on macOS/Linux) **or** Node.js **or** VS Code
- Modern browser (Chrome, Firefox, Safari, Edge)

### 6.2 Clone & Run

```bash
# 1. Clone repository
git clone https://github.com/LJY-LIU29/Prague-Outdoors.git
cd Prague-Outdoors

# 2. Start local server (required for ES modules + fetch)
# Option A: Python 3 (recommended)
python3 -m http.server 8080

# Option B: Node.js serve
npx serve -l 8080

# Option C: VS Code Live Server
# Right-click pages/index.html → "Open with Live Server"

# 3. Open in browser
# http://localhost:8080/pages/index.html
```

> **Why a server?** ES Modules (`type="module"`) and `fetch()` for local JSON files are blocked by CORS when opening via `file://` protocol.

### 6.3 Development Workflow
1. Edit files in `pages/`, `css/`, `js/`, `data/`
2. Refresh browser to see changes
3. Run Lighthouse audit before committing
4. Commit with conventional commit messages
5. Push to GitHub → auto-deploys to GitHub Pages

---

## 7. Deployment

### 7.1 GitHub Pages (Current)
1. Repository Settings → Pages
2. Source: **Deploy from a branch** → `main` → `/(root)`
3. Site available at: `https://ljy-liu29.github.io/Prague-Outdoors/`
4. Root `index.html` redirects to `/pages/index.html`

### 7.2 Alternative Static Hosts
| Platform | Publish Directory | Notes |
|----------|-------------------|-------|
| **Netlify** | Project root | Auto-detects, forms support |
| **Vercel** | Project root | Fast CDN, edge functions |
| **Cloudflare Pages** | Project root | Free tier generous |
| **Firebase Hosting** | Project root | `firebase deploy` |
| **Surge.sh** | Project root | `surge .` |

### 7.3 Custom Domain (Optional)
1. Add `CNAME` file to project root with domain
2. Configure DNS (A/ALIAS/CNAME to GitHub Pages IPs)
3. Enable HTTPS in repository settings

---

## 8. Accessibility & Standards

### 8.1 WCAG 2.2 AA Compliance
| Criterion | Implementation |
|-----------|----------------|
| **1.1.1 Non-text Content** | All images have `alt`; SVG icons have `aria-hidden="true"` |
| **1.3.1 Info & Relationships** | Semantic HTML, proper heading hierarchy (`h1`→`h2`→`h3`) |
| **1.4.3 Contrast (Minimum)** | All text ≥ 4.5:1; large text ≥ 3:1 |
| **1.4.4 Resize Text** | Rem-based typography, works at 200% zoom |
| **2.1.1 Keyboard** | All interactive elements focusable and operable |
| **2.4.3 Focus Order** | Logical tab order, skip link to main content |
| **2.4.7 Focus Visible** | Custom focus styles on all interactive elements |
| **3.2.2 On Input** | No unexpected context changes on input |
| **4.1.2 Name, Role, Value** | ARIA roles/labels on custom components (modal, tabs) |

### 8.2 Progressive Enhancement
| Feature | Without JS | With JS |
|---------|------------|---------|
| **Navigation** | Works (CSS-only hamburger) | Enhanced mobile menu |
| **Place Cards** | All content visible | Filter, modal details |
| **Map** | Static fallback image | Interactive Leaflet map |
| **Events** | Empty state message | Dynamic calendar |
| **Seasons** | All content stacked | Tabbed interface |
| **Contact Form** | Native HTML5 validation | Enhanced validation, mock submit |

### 8.3 Validation Results
- ✅ **W3C Nu HTML Checker** — All 9 pages valid
- ✅ **W3C CSS Validator** — No errors
- ✅ **Lighthouse** — Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 90, SEO ≥ 90

---

## 9. Future Improvements

### 9.1 Next Semester (Backend Integration)
- [ ] Replace mock API with real backend (Node.js/Express or Python/FastAPI)
- [ ] User authentication for saved routes/favorites
- [ ] Real-time weather integration (Open-Meteo API)
- [ ] Event submission by local organizers
- [ ] Multi-language support (Czech, German)

### 9.2 Enhanced Features
- [ ] GPX/KML export for walking routes
- [ ] Offline mode with Service Worker + Cache API
- [ ] Push notifications for seasonal events
- [ ] User-generated content (photos, reviews)
- [ ] Accessibility audit automation in CI/CD

### 9.3 Technical Debt
- [ ] Migrate to `git filter-repo` for history rewriting
- [ ] Add TypeScript for type safety
- [ ] Implement component library documentation
- [ ] Add automated visual regression testing
- [ ] Optimize bundle size (currently no bundler needed)

---

## Appendix A: Data Sources
| Data | Source | License |
|------|--------|---------|
| **Parks & Forests** | Prague City Hall (Magistrát hl. m. Prahy) | Public domain |
| **Protected Areas** | Czech Nature Conservation Agency | Public domain |
| **Transport (PID)** | Praha Integrovaná Doprava | Public domain |
| **Demographics (LAU)** | Czech Statistical Office (ČSÚ) | Public domain |
| **Map Tiles** | OpenStreetMap contributors | ODbL |
| **Events** | Prague City Tourism | Public domain |

---

## Appendix B: Browser Support
| Browser | Minimum Version | Notes |
|---------|----------------|-------|
| **Chrome** | 89+ | Full support |
| **Firefox** | 78+ | Full support |
| **Safari** | 15+ | Full support |
| **Edge** | 89+ | Full support |
| **Mobile Safari** | iOS 15+ | Full support |
| **Chrome Android** | 89+ | Full support |

---

*Document Version: 1.0*  
*Last Updated: December 2026*  
*Author: Jingyi Liu (LJY-LIU29)*  
*Course: Internet Technologies – Client Side, Winter Semester 2026/27*  
*Czech University of Life Sciences Prague*
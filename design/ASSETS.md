# Asset Inventory & Licensing — Prague Outdoors (`design/ASSETS.md`)

This document lists the origin, source file, delivery formats, and licence of every visual asset used on **Prague Outdoors** (Requirement **C4**).

> **Note on Photography Replacement (Part 1 Alignment):**  
> In `1_Prague_Outdoors_Analysis_Wireframes.pdf` (Section 1.7), team member **Lijie Luo** planned original photographs with EXIF location data stripped. Because original camera files were not present in the workspace repository, bespoke vector illustrations were created as clean, self-contained placeholders and compiled into optimized multi-width WebP (`400w`, `800w`, `1200w`). Each WebP file can be replaced 1-for-1 with real photographs (`400w`/`800w`/`1200w` WebP) without changing any HTML or CSS.

---

## 1. Brand & Vector Assets

| Asset Name | Source File (`design/source/`) | Delivery File (`src/assets/`) | Dimensions | Origin & Tool | Licence |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Prague Outdoors Logo | `design/source/logo.svg` | `src/assets/logo.svg` | `48 × 48` (vector) | Original SVG created by project team with AI assistance (Antigravity) | CC BY 4.0 (educational project) |
| Site Favicon | `design/source/favicon.svg` | `src/assets/favicon.svg` | `32 × 32` (vector) | Original SVG created by project team with AI assistance (Antigravity) | CC BY 4.0 (educational project) |

---

## 2. Scenic Illustrations (Responsive WebP Sets)

All 13 scenic assets are stored as vector originals in `design/source/illustrations/<name>.svg`, rendered via headless Chromium to lossless intermediate PNGs, and encoded with `cwebp` (`-q 84`) into three responsive widths (`-400.webp`, `-800.webp`, `-1200.webp`) in `src/assets/images/`. Zero EXIF or GPS metadata is embedded.

| Asset ID | Subject & Page Usage | Source SVG | WebP Widths (`src/assets/images/`) | Origin & Tool | Licence |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `hero-prague` | Prague green hills & Vltava panorama (`index.html`) | `hero-prague.svg` | `400w`, `800w`, `1200w` | AI-assisted original SVG illustration (Antigravity + `cwebp`) | CC BY 4.0 |
| `place-petrin` | Petřín Hill & Lookout Tower (`index.html`, `places.html`) | `place-petrin.svg` | `400w`, `800w`, `1200w` | AI-assisted original SVG illustration (Antigravity + `cwebp`) | CC BY 4.0 |
| `place-vysehrad` | Vyšehrad ramparts & Vltava (`index.html`, `places.html`) | `place-vysehrad.svg` | `400w`, `800w`, `1200w` | AI-assisted original SVG illustration (Antigravity + `cwebp`) | CC BY 4.0 |
| `place-kampa` | Kampa Island & Čertovka canal (`index.html`, `places.html`) | `place-kampa.svg` | `400w`, `800w`, `1200w` | AI-assisted original SVG illustration (Antigravity + `cwebp`) | CC BY 4.0 |
| `place-charles-bridge` | Charles Bridge & riverbanks (`index.html`, `places.html`) | `place-charles-bridge.svg` | `400w`, `800w`, `1200w` | AI-assisted original SVG illustration (Antigravity + `cwebp`) | CC BY 4.0 |
| `place-kunraticky` | Kunratický les forest trail (`index.html`, `places.html`) | `place-kunraticky.svg` | `400w`, `800w`, `1200w` | AI-assisted original SVG illustration (Antigravity + `cwebp`) | CC BY 4.0 |
| `place-prokopske` | Děvín & Prokopské údolí cliffs (`index.html`, `places.html`) | `place-prokopske.svg` | `400w`, `800w`, `1200w` | AI-assisted original SVG illustration (Antigravity + `cwebp`) | CC BY 4.0 |
| `place-ladronka` | Park Ladronka plateau (`places.html`, `local.html`) | `place-ladronka.svg` | `400w`, `800w`, `1200w` | AI-assisted original SVG illustration (Antigravity + `cwebp`) | CC BY 4.0 |
| `place-zoo` | Zoo Praha Troja hillside (`places.html`, `local.html`) | `place-zoo.svg` | `400w`, `800w`, `1200w` | AI-assisted original SVG illustration (Antigravity + `cwebp`) | CC BY 4.0 |
| `season-spring` | Spring cherry blossoms (`seasons.html`) | `season-spring.svg` | `400w`, `800w`, `1200w` | AI-assisted original SVG illustration (Antigravity + `cwebp`) | CC BY 4.0 |
| `season-summer` | Summer Vltava & canopy (`seasons.html`) | `season-summer.svg` | `400w`, `800w`, `1200w` | AI-assisted original SVG illustration (Antigravity + `cwebp`) | CC BY 4.0 |
| `season-autumn` | Autumn park foliage (`seasons.html`) | `season-autumn.svg` | `400w`, `800w`, `1200w` | AI-assisted original SVG illustration (Antigravity + `cwebp`) | CC BY 4.0 |
| `season-winter` | Winter Karlín/Prague lights (`seasons.html`, `local.html`) | `season-winter.svg` | `400w`, `800w`, `1200w` | AI-assisted original SVG illustration (Antigravity + `cwebp`) | CC BY 4.0 |

---

## 3. Fonts & Third-Party Libraries

- **Typography:** System UI font stack (`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`) — zero external font files or licences required.
- **Third-Party UI Libraries:** None (0 external CSS or JS packages).

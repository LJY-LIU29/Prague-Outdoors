# Lighthouse Reports Directory (`evidence/lighthouse/`)

Per Requirements **G1, G2, and G5**, Lighthouse reports (Mobile preset, default throttling, served via `http://localhost:8080/` — **never** `file://`) must be included in the final Moodle ZIP for all 9 pages:

1. `index.html`
2. `places.html`
3. `trails.html`
4. `seasons.html`
5. `events.html`
6. `local.html`
7. `transport.html`
8. `plan.html`
9. `sources.html`

> **Note:** Automated Lighthouse CLI (`lighthouse` / `npx`) was not installed in the build environment. Run Lighthouse directly inside **Google Chrome DevTools → Lighthouse → Mobile → Analyze page load** against `http://localhost:8080/<page>` and save each `.html` or `.json` report into this folder before zipping.

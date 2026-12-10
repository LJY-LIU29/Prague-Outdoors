# Keyboard Accessibility Walkthrough Checklist
**Project:** Prague Outdoors  
**Standard:** WCAG 2.2 Level AA (DoD-07)  
**Date:** [Fill in test date]  
**Tester:** [Fill in name]

---

## Test Environment
- [ ] Browser: Chrome / Firefox / Safari
- [ ] OS: Windows / macOS / Linux
- [ ] Zoom: 100%
- [ ] Viewport widths tested: 320px, 375px, 768px, 1280px

---

## Global Elements (All Pages)

### Skip Link
- [ ] `Tab` from page start → "Skip to main content" link appears
- [ ] `Enter` on skip link → Focus moves to `<main id="main-content">`
- [ ] Skip link is first focusable element

### Header Navigation
- [ ] `Tab` → Logo (link to index.html)
- [ ] `Tab` → Student notice banner (non-interactive, should be skipped)
- [ ] `Tab` → Menu toggle (mobile) / Nav links (desktop)
- [ ] Mobile: `Enter`/`Space` on menu toggle → Navigation opens, `aria-expanded="true"`
- [ ] Mobile: `Tab` through nav links → Each link focusable
- [ ] Mobile: `Escape` → Menu closes, focus returns to toggle
- [ ] Desktop: All 9 nav links reachable via `Tab`
- [ ] Current page highlighted (`aria-current="page"`)

### Footer
- [ ] `Tab` through footer navigation links (8 items + Sources)
- [ ] GitHub link focusable
- [ ] All links have visible `:focus-visible` outline (3px solid)

---

## Page-Specific Tests

### index.html (Home)
- [ ] Hero section: CTA buttons focusable
- [ ] "Places to start with" cards: "Details & transportation" buttons focusable
- [ ] `Enter` on place button → Place dialog opens
- [ ] Place dialog: `Tab` through badge, summary, district, transport, highlights, season
- [ ] `Escape` → Dialog closes, focus returns to trigger button
- [ ] "All You Need to Know" cards: Links focusable
- [ ] Map: Markers focusable via `Tab` (if implemented)
- [ ] "Project Authors" section: Author cards focusable (if links)

### places.html
- [ ] Filter radio group: `Tab` to fieldset, `Arrow keys` between options
- [ ] `Space`/`Enter` to select filter → Results update, aria-live announces count
- [ ] Place cards: "Quick details" buttons focusable
- [ ] Place dialog: Same as index.html
- [ ] All 8 places reachable

### trails.html
- [ ] Comparison table: Wrapper has `tabindex="0"` for horizontal scroll
- [ ] `Tab` into table wrapper → Arrow keys scroll horizontally
- [ ] Accordions: `Tab` to summary, `Enter`/`Space` to expand/collapse
- [ ] Accordion content focusable when open

### seasons.html
- [ ] Tabs: `Tab` to tablist
- [ ] `Arrow Left/Right` → Move between tabs, `aria-selected` updates
- [ ] `Home`/`End` → First/last tab
- [ ] `Tab` from tab → Enters active tabpanel
- [ ] Tabpanels: Content focusable

### events.html
- [ ] Season filter dropdown: `Tab` to select, `Arrow keys` to change
- [ ] Event cards: Content readable
- [ ] Loading/Error/Empty states announced via aria-live

### local.html
- [ ] Accordions for markets/services: Same as trails.html
- [ ] External links open in new tab (rel="noopener noreferrer")

### transport.html
- [ ] Accordions for transport rules: Same as trails.html
- [ ] Tables: Horizontal scroll wrapper if needed

### plan.html
- [ ] Contact form: `Tab` through Name, Email, Subject, Message, Consent, Submit
- [ ] Empty submit → Inline errors appear, `aria-invalid="true"`, focus to first error
- [ ] Invalid email → Error on email field
- [ ] Valid submit → JSON payload sent, success message in aria-live region
- [ ] Mock error toggle → Error message announced

### sources.html
- [ ] Bibliography links: All external links focusable
- [ ] Author cards: Same as index.html

### about.html
- [ ] Content sections focusable
- [ ] External source links focusable

---

## Focus Indicators
- [ ] All interactive elements have `:focus-visible` outline (3px solid)
- [ ] Focus outline color: `--color-focus-light` (light mode) / `--color-focus-dark` (dark mode)
- [ ] No elements have `outline: none` or `outline: 0` without replacement

---

## Reduced Motion (DoD-08)
- [ ] Enable "Reduce motion" in OS settings
- [ ] Verify no animations/transitions play (or play at 0.01ms)
- [ ] Accordions expand/collapse instantly
- [ ] Dialog open/close instant
- [ ] Tab switching instant

---

## Sign-off
| Test Item | Pass/Fail | Notes |
|-----------|-----------|-------|
| Global skip link | | |
| Header navigation (mobile) | | |
| Header navigation (desktop) | | |
| Footer navigation | | |
| Focus indicators | | |
| Reduced motion | | |
| index.html | | |
| places.html | | |
| trails.html | | |
| seasons.html | | |
| events.html | | |
| local.html | | |
| transport.html | | |
| plan.html | | |
| about.html | | |
| sources.html | | |

**Overall Result:** [PASS / FAIL]

**Tester Signature:** _________________________ **Date:** _______________
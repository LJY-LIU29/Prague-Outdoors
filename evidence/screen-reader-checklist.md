# Screen Reader Testing Checklist
**Project:** Prague Outdoors  
**Standard:** WCAG 2.2 Level AA (DoD-09)  
**Date:** [Fill in test date]  
**Tester:** [Fill in name]

---

## Test Environment
- [ ] Screen Reader: NVDA (Windows) / VoiceOver (macOS/iOS) / JAWS (Windows)
- [ ] Browser: Chrome (NVDA/JAWS) / Safari (VoiceOver)
- [ ] OS: Windows 10/11 / macOS 13+ / iOS 16+
- [ ] Viewport widths tested: 320px, 375px, 768px, 1280px

---

## Global Checks (All Pages)

### Document Structure
- [ ] Page language announced: "English"
- [ ] Page title announced correctly
- [ ] Landmarks announced: `banner`, `navigation`, `main`, `contentinfo`
- [ ] Heading hierarchy logical (H1 → H2 → H3)
- [ ] No heading levels skipped

### Skip Link
- [ ] "Skip to main content" announced first
- [ ] Activating moves to main content
- [ ] Focus announcement: "Main content, heading level 1, [page title]"

### Header
- [ ] Logo announced: "Prague Outdoors, link"
- [ ] Student notice announced: "Student project for Internet Technologies Client Side Czech University of Life Sciences Prague For teaching purposes only, status"
- [ ] Navigation announced: "Navigation, list, 9 items"
- [ ] Current page announced: "[Page name], current, link"

### Footer
- [ ] Footer announced: "Content info"
- [ ] Navigation list announced
- [ ] GitHub link announced
- [ ] Student notice in footer announced
- [ ] Authors in footer announced: "Authors: Liu Jingyi, Lijie Luo, Zongyuan Chi"

---

## Page-Specific Tests

### index.html (Home)
- [ ] Hero: H1 announced, lead paragraph read
- [ ] "Prague in numbers": 4 fact tiles announced with labels and values
- [ ] "Places to start with": 6 cards announced with name, tag, description
- [ ] Place buttons: "Details and transportation, button"
- [ ] Place dialog: 
  - [ ] Dialog announced: "Place details, dialog"
  - [ ] Badge announced: "Park & Hill" (or similar)
  - [ ] Summary read
  - [ ] District, Transport, Highlights, Season announced as definition list
  - [ ] "Plan your visit, button" in footer
  - [ ] Close button: "Close, button"
  - [ ] Escape closes, focus returns
- [ ] "All You Need to Know": 8 cards announced
- [ ] Map: Markers announced if focusable
- [ ] "Project Authors": 3 author cards with name, role, GitHub link

### places.html
- [ ] Filter: "Filter by landscape, radio group"
- [ ] Radio options: "All, checked, radio button", "Forest, not checked, radio button", etc.
- [ ] Selection change announced via aria-live: "2 places shown in forest"
- [ ] Place cards: Same as index
- [ ] Place dialog: Same as index

### trails.html
- [ ] Table: "Walking routes comparison, table with 6 columns, 4 rows"
- [ ] Column headers announced
- [ ] Row data announced with headers
- [ ] Horizontal scroll: "Table wrapper, focusable" → Arrow keys scroll
- [ ] Accordions: "Tips for walkers, heading level 3, expanded/collapsed"
- [ ] Accordion content read when expanded

### seasons.html
- [ ] Tabs: "Seasons, tablist, 4 tabs"
- [ ] Tab states: "Spring, selected, tab", "Summer, not selected, tab"
- [ ] Arrow key navigation: Tab announcement changes
- [ ] Tabpanel: "Spring panel" content read
- [ ] Seasonal content: Images with alt text read

### events.html
- [ ] Filter: "Filter by season, combobox" or "select"
- [ ] Events loaded: "Loading events..." → "6 events loaded" (aria-live)
- [ ] Error state: "Error loading events. Retry, button" (aria-live)
- [ ] Empty state: "No events for this season" (aria-live)
- [ ] Event cards: Date, title, location, description read

### local.html
- [ ] Accordions for markets/services: Same as trails
- [ ] External links: "Holešovice Market Hall 22, link, opens in new window"

### transport.html
- [ ] Accordions for transport rules: Same as trails
- [ ] Tables with horizontal scroll if needed

### plan.html
- [ ] Form: "Plan your visit, form"
- [ ] Fields: "Name, required, edit text", "Email, required, edit text", "Subject, combobox", "Message, required, multiline edit text"
- [ ] Consent: "I agree to privacy policy, checkbox, not checked"
- [ ] Submit: "Send message, button"
- [ ] Validation:
  - [ ] Empty submit: "Name, invalid entry, required" → Focus to name
  - [ ] Invalid email: "Email, invalid entry, enter a valid email address"
  - [ ] Valid submit: "Reference: PO-2026-MOCK-001, status" (aria-live)
- [ ] Error simulation: "Simulated server error, status" (aria-live)

### sources.html
- [ ] Authors section: Same as index
- [ ] LAU info: Definition list read
- [ ] Bibliography: 15 sources with numbered references
- [ ] External links announced with "opens in new window"
- [ ] Asset disclosure read
- [ ] Code libraries table read
- [ ] Disclaimers read

### about.html
- [ ] Project goal read
- [ ] Authors section read
- [ ] Key sources list read
- [ ] Technical notes read

---

## Live Region Announcements (DoD-17)
- [ ] places.html filter: Count announced politely
- [ ] events.html load: "6 events loaded" / "Error loading events" / "No events"
- [ ] local.html load: Similar
- [ ] plan.html form: Success/error messages announced
- [ ] No aggressive/assertive live regions (only polite)

---

## Images & Non-Text Content
- [ ] All images have meaningful `alt` text
- [ ] Decorative images have `alt=""` or `role="presentation"`
- [ ] SVG icons: `aria-hidden="true"` or have accessible names
- [ ] Map markers: Accessible names or hidden from SR

---

## Forms
- [ ] All inputs have associated `<label>` (explicit or implicit)
- [ ] Required fields announced as required
- [ ] Error messages linked via `aria-describedby`
- [ ] Error messages read when field focused
- [ ] Success messages announced via aria-live

---

## Dynamic Content
- [ ] Dialog: Focus trapped, announced as dialog
- [ ] Tabs: Panel changes announced
- [ ] Accordions: Expanded/collapsed state announced
- [ ] No content changes without announcement

---

## VoiceOver Specific (macOS/iOS)
- [ ] Rotor → Headings: All headings listed correctly
- [ ] Rotor → Landmarks: All landmarks listed
- [ ] Rotor → Links: All links have meaningful names
- [ ] Rotor → Form Controls: All form fields listed
- [ ] Touch exploration (iOS): All elements reachable

---

## NVDA Specific (Windows)
- [ ] Elements List (NVDA+F7): Headings, Links, Landmarks correct
- [ ] Browse mode: All content readable
- [ ] Focus mode: Forms work correctly
- [ ] Speech Viewer: Announcements visible

---

## Sign-off
| Screen Reader | Page | Pass/Fail | Notes |
|---------------|------|-----------|-------|
| NVDA / VoiceOver | Global | | |
| NVDA / VoiceOver | index.html | | |
| NVDA / VoiceOver | places.html | | |
| NVDA / VoiceOver | trails.html | | |
| NVDA / VoiceOver | seasons.html | | |
| NVDA / VoiceOver | events.html | | |
| NVDA / VoiceOver | local.html | | |
| NVDA / VoiceOver | transport.html | | |
| NVDA / VoiceOver | plan.html | | |
| NVDA / VoiceOver | about.html | | |
| NVDA / VoiceOver | sources.html | | |

**Overall Result:** [PASS / FAIL]

**Tester Signature:** _________________________ **Date:** _______________
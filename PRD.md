# PRD — DWT Website

## 1. Goal
A two-page (home + /services/ catalogue, added on owner request 2026-12-15), English, premium editorial travel website that builds trust and converts visitors into WhatsApp / phone / email enquiries for a Mannarkkad-based travel and documentation agency.

## 2. Company facts (source: posters + brief)
| Item | Value | Status |
|---|---|---|
| Name | Desert World Travel and Tourism (DWT) | Confirmed |
| Address | Welcome Plaza, Nellipuzha, Mannarkkad, Kerala, India | Confirmed (posters omit "Kerala, India"; brief supplies it) |
| Primary phone | +91 85906 69614 | Confirmed (appears on every poster) |
| Secondary phone A | +91 90741 19311 | **Needs confirmation** (4 posters) |
| Secondary phone B | +91 81291 63713 | Owner confirmed (2026-12-15) as a second WhatsApp number; shown in the footer as WhatsApp only, not as a call line |
| Email | desertworld1310@gmail.com | Confirmed |
| WhatsApp | +91 99618 56581 | Confirmed by owner (separate from primary phone) |
| Map link | — | Missing |
| Social media | None | Do not add |

## 3. Services (complete list, grouped)
**Travel & ticketing:** International flight tickets · Domestic flight tickets · Train tickets · Bus tickets · Tour packages
**Visa & emigration:** Visiting visa · Visa stamping · Saudi VFS appointment assistance · Emigration services
**Hajj & Umrah:** Hajj services · Umrah services · Umrah visa assistance
**Passport:** Passport appointment assistance · New passport · Child passport · Tatkal · Lost/damaged passport assistance · Renewal · Normal services · Name change assistance
**Documentation:** PCC (police clearance certificate) appointment assistance · Educational / Marriage / Medical / Birth certificate attestation
**Financial:** Money transfer · Money exchange

Poster cross-check: the Malayalam list poster (14 items) matches the brief exactly. Poster "All solutions" is a slogan, not a service — omitted.

## 4. Non-goals
Backend, database, admin, auth, payment gateway, live booking, blog, multi-language (Malayalam is a possible later phase; posters are partly Malayalam), social links, testimonials, statistics.

## 5. Functional requirements
- Sticky/overlaid nav with smooth anchor scrolling, scroll-offset for fixed header, active-section highlight, mobile full-screen menu (focus-trapped, Esc closes).
- Every service has a WhatsApp enquiry link with a prefilled message: `https://wa.me/919961856581?text=<encoded>`, e.g. "Hello DWT, I'd like to enquire about Umrah visa assistance."
- `tel:+918590669614`, `mailto:desertworld1310@gmail.com?subject=…`.
- FAQ: accessible accordion (button + `aria-expanded` + `aria-controls`, region panels, keyboard operable).
- SEO: title, description, canonical, Open Graph + Twitter card, `LocalBusiness`/`TravelAgency` JSON-LD with verified data only (no geo/hours/rating/sameAs until verified).
- Reduced motion, keyboard focus states, skip link, alt text, optimised images.
- Disabled-until-supplied: Tour Packages content, map link, secondary phones.

## 6. Section-by-section design plan

### 01 Navigation
Overlaid transparent on hero; white logo variant left; links (Home, About, Services, Tour Packages, Contact) centre-right in 14px/500 tracking +0.01em; pill "Enquire Now" (white fill, navy text) right. After ~80px scroll: solid off-white bar with navy logo and a hairline bottom border (no blur/glass). Mobile: logo + menu button → full-screen navy panel, large stacked links, call/WhatsApp at bottom.

### 02 Hero
Full-viewport (min 640, 100svh) cinematic photograph with a single restrained dark-navy gradient at the bottom/left for legibility (≥4.5:1). Headline "The world is closer than you think." in Manrope 600, tight leading (1.0), clamp(44px, 7vw, 112px), bottom-left, wrapped over three lines for editorial rhythm. Supporting line at ~20px in 80% white beside/below. Two pills: primary white "Explore Our Services", secondary outlined "Get in Touch". Bottom-right: small vertical "Scroll" cue with the address line as a quiet caption ("Mannarkkad, Kerala") — verified info only. Image inset with a 24px off-white frame on desktop (nod to reference 15.56.16) rather than edge-to-edge, radius 0–8px. Motion: slow 1.04→1.0 image settle on load, headline line-by-line mask reveal (≈0.9s total).

### 03 About
Off-white. Asymmetric 12-col grid: heading "Making every journey a little simpler." spans cols 1–7 at ~72px; a small label "About DWT" above. Body copy (3 short sentences, no history/claims) sits in cols 8–12 lower, offset down. One tall portrait image (4:5) cols 1–4 and one small landscape (3:2) overlapping lower-right with a 48px vertical offset. Contact facts strip beneath: office location, hours = TBC. Image clip-path reveal on scroll.
Draft copy: "DWT is a travel and documentation desk in Mannarkkad. We help with tickets, visas, passports, pilgrimage travel and the paperwork in between — and we answer on WhatsApp, by phone or in person." (Pending owner approval.)

### 04 Services
White → off-white. **Three-tier composition, deliberately not a uniform grid:**
- **Tier 1 — Feature trio (asymmetric photographic grid, 12 cols):** Flight Ticketing (large 7-col × tall, landscape aeroplane/wing photo), Visa & Passport (5-col, upper), Hajj & Umrah (5-col, lower, offset). Each tile: full-bleed photo, bottom-left title at 36–48px, 2-line description, list of included sub-services as inline text, pill "Enquire on WhatsApp". Sizes differ; image hover = 1.03 scale only.
- **Tier 2 — Index list (interactive):** a numbered, ruled list (01–…) for Train & Bus tickets, Tour packages, Visa stamping, Emigration, Passport detail rows, PCC assistance, four attestation types, Money transfer, Money exchange. Rows: title left, one-line descriptor middle, "Enquire ↗" right (WhatsApp, prefilled per service). Category filter tabs above (All · Travel · Visa · Passport · Documents · Money) as text tabs with an underline, not boxes. Hover: row indent 12px + blue underline.
- Tier 1 tiles expand sub-services as WhatsApp chips so every one of the 27 items has its own enquiry link.
Wording rule: "assistance" for appointments, PCC, VFS; money services carry neutral wording and "Enquire for details".

### 05 Tour Packages
Dark navy band. Large photographic mosaic (3 asymmetric image panels) with heading "Tour packages, planned with you." and copy: "Tell us where you want to go. We'll put the trip together." Single pill CTA "Plan a trip on WhatsApp". **No destinations, prices or itineraries.** Panels are mood imagery only (unlabelled or labelled generically: "Beaches", "Mountains", "Cities" only if the owner approves). Data-driven component ready to accept real packages (`packages.ts`, empty → renders enquiry-led layout).

### 06 FAQ
Off-white, two-column: left sticky heading "Questions, answered." + small note and contact link; right accordion with hairline dividers, plus/minus icon, no boxes. Six items: flight ticket enquiries; Saudi VFS appointment assistance; passport services; Umrah visa assistance; certificate attestation; contacting DWT. Answers are procedural and non-committal ("what to send us on WhatsApp", "we'll confirm requirements and timelines for your case"); no fees, timelines, or approval promises.

### 07 Call to Action
Full-bleed cinematic photo (golden-hour desert or aircraft at dusk), centred headline "Your next journey starts here." at clamp(48px, 8vw, 120px), one large WhatsApp pill (brand blue fill, white text, WhatsApp glyph via Lucide `message-circle`) and a secondary text link "or call +91 85906 69614". Parallax ≤ 40px (disabled on reduced motion).

### 08 Contact & Footer
Premium dark navy #121638. Top: 2-column — left large "Visit or reach us." + address; right: ruled list of Phone, WhatsApp, Email, each as full-width row with arrow. Below: oversized white DWT logo, quick nav, services shortcut list, "Open in Maps" link (hidden until verified), © line. No social icons.

## 7. Content rules
Plain, specific, short. No "world-class", "seamless", "unforgettable", "best price", "fastest". Sentence-case headings. English only.

## 8. Success criteria
Lighthouse ≥ 95 (Perf/A11y/SEO/BP) on mobile; LCP < 2.5s; zero CLS; all links functional; no console errors; passes keyboard-only walkthrough; passes reduced-motion check.

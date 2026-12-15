# TASKS.md

Status key: ☐ todo · ◐ in progress · ☑ done · ⏸ awaiting approval

## Phase 1 — Discovery & planning ☑ (approved)
- ☑ Inspect project folder (was empty)
- ☑ Analyse 3 website references and 8 posters
- ☑ Extract company info and 27-item service list
- ☑ Write CLAUDE.md, PRD.md, DESIGN_SYSTEM.md, ASSET_REQUIREMENTS.md, TASKS.md
- ☑ Section-by-section design plan (PRD §6)
- ☑ Image asset list (ASSET_REQUIREMENTS §B)
- ☑ Missing information list
- ☑ Owner approval to start Phase 2

## Phase 2 — Foundation ⏸ (awaiting review)
- ☑ Scaffold Vite 8 + React 19 + TS; Tailwind v4 (@tailwindcss/vite), Motion, Lucide, Manrope variable (only these)
- ☑ Tokens in `src/styles/index.css` (@theme), base styles, `container-content`, `section-y`, `label`, skip link, focus, reduced-motion
- ☑ `src/data/`: company (unverified items flagged), services (27 items + 3 featured), faq (draft copy), packages (empty)
- ☑ `src/lib/contact.ts` (wa.me / tel / mailto), `src/lib/motion.ts` (shared easing + variants), `MotionConfig reducedMotion="user"`
- ☑ SEO meta, Open Graph, TravelAgency JSON-LD (verified data only) in `index.html`
- ☑ `references/` untouched, `.gitignore`, README
- ☑ `npm run build` passes (typecheck + production build)
- ☑ Review gate (approved)

## Phase 3 — Sections (each requires approval before the next is "frozen")
- ☑ 01 Navigation + mobile menu — APPROVED, frozen (logo file swap allowed)
- ☑ 02 Hero — APPROVED, frozen (photo swap allowed)
  - Revised on owner request (2026-12-15): full-width 3-slide banner slider, slide 1 = UAE visit visa (WhatsApp enquiry); UAE visit visa also first in services
- ☑ 03 About — APPROVED, frozen
- ☑ 04 Services (feature trio + filterable index of all 27) — APPROVED, frozen
  - Revised on owner request: index is now a card grid showing 6, with "View all services (n)" / "Show fewer"
  - Revised on owner request: photo cards (16:9 on phones, 4:3 above), category over image, arrow button, hover lift; 8 new stand-in photos
- ☑ 05 Tour Packages (enquiry-led, unlabelled mood mosaic; renders real packages when supplied) — APPROVED, frozen
- ☑ 06 FAQ (draft answers) — APPROVED, frozen
- ☑ 07 CTA — APPROVED, frozen
- ☑ 08 Contact + Footer — APPROVED, frozen
- ◐ Photography: stand-ins (WebP) in place for every slot (licence log); final selection pending

- ☑ Premium Arabic direction (owner request 2026-12-15): layout, imagery and geometric ornament only; brand colours and Manrope kept; English only

- ☑ Home banners (owner request 2026-12-15): UAE visit visa split banner under hero, Hajj & Umrah full-photo banner, passports and paperwork split banner; water-fill hover on all buttons

## Phase 4 — QA & polish ⏸ (awaiting review)
- ☑ Performance: LazyMotion + `m` with async `domAnimation` (critical JS 122 → 102 KB gzip); build-time prerender (`scripts/prerender.mjs`) + hydration
- ☑ Images: all WebP (Unsplash-served), art-directed mobile hero crop (H-02), media-specific hero preload
- ☑ Accessibility: alt text, names, headings, landmarks, duplicate ids, anchors all pass; label/name mismatches fixed; contrast fixes (`dune-600` for text on light, footer © 55%); keyboard + skip link + focus rings checked; CTA parallax now honours reduced motion
- ☑ Links: 64 links — 36 WhatsApp (all primary number, prefilled), 1 tel, 1 mailto, 0 broken anchors
- ☑ Content audit: no marketing claims, placeholders, social links or unverified numbers rendered
- ☑ robots.txt; temporary favicon (stand-in logo)
- ☑ Lighthouse (production build): mobile 96 / 100 / 100 / 100, desktop 100 / 100 / 100 / 100; CLS 0; TBT 0
- ◐ Mobile LCP 2.7 s (target < 2.5 s) — remaining: render-blocking CSS/font (~150–300 ms)
- ◐ Responsive pass: verified at 375 and 1440; 768 / 1024 / 1920 not yet checked
- ☐ Real reduced-motion run in a browser with the OS setting on (verified in code only)

## Phase 5 — Deploy
- ☐ GitHub repo, Vercel project, domain, OG image, final owner sign-off

## Open items / blockers
1. Original logo files (SVG/transparent PNG) — owner
2. Confirm secondary phone +91 90741 19311 (+91 81291 63713 is now a confirmed second WhatsApp number)
3. Confirm WhatsApp is active on +91 85906 69614
4. Google Maps link
5. Real tour packages (or approval to ship enquiry-led)
6. Approve About + FAQ copy; approve Hajj/Umrah imagery approach
7. Approve proposed `dune` accent colour
8. Domain name

## Change — separate Services page (owner request, 2026-12-15)
- ☑ New page `/services/` (services/index.html, src/pages/ServicesPage.tsx): navy header with breadcrumb, sticky category bar, one section per category (sticky intro + photo cards), assistance disclaimer
- ☑ Home Services section: feature trio kept; card grid replaced by 6 preview cards across categories + "View all services" → /services/
- ☑ Nav and footer work on both pages (Services → /services/, other sections → /#id); footer service categories link to /services/#category
- ☑ Both pages prerendered (scripts/prerender.mjs)
- ☑ Polish pass at 375/768/1024/1440/1920: no horizontal overflow; footer link columns side by side on tablet; nav active-state fixes
- ☑ Lighthouse mobile, both pages: 100/100/100/100 (home LCP 1.9 s, services LCP 1.3 s)
- ☐ Real reduced-motion run (still open)

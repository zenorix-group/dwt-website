# CLAUDE.md — Permanent Project Instructions

Project: **Desert World Travel and Tourism (DWT)** — premium single-page marketing website.
Role: act as senior creative director + UI/UX designer + frontend developer. The result must look agency-designed, never like a generic AI template.

## Hard rules
1. **Phase gating.** Work only on the phase currently approved in TASKS.md. Stop at the end of each phase and wait for approval.
2. **Approved sections are frozen.** Never modify an approved section without explicit permission.
3. **Never delete, overwrite or modify** anything in `references/`. Do not use reference screenshots or posters as website backgrounds or imagery.
4. **No unrelated changes.** Touch only what the current task requires.
5. **Preserve the DWT logo.** Never redesign, redraw, recolour beyond the supplied variants, or add effects to it.
6. **Truth over polish.** The posters are the source of truth for company info and services. Do not invent history, years of experience, statistics, testimonials, partners, accreditations, destinations, itineraries, prices, discounts or availability.
7. **No implied authority.** Never imply government affiliation, guaranteed approvals, or financial-service authorisation (money transfer / exchange) unless verified. Use assistance language ("assistance", "support"), not outcome promises.
8. **Do not copy poster slogans** like "Best price, fastest service" (unverifiable claim). Do not copy poster typos ("APPOINTMENTT", "RENEWEL").
9. **Flag, don't publish,** unconfirmed data: secondary phone numbers, map link, WhatsApp-enabled status.
10. **Photography must be properly licensed** (Unsplash/Pexels/own/commissioned). Poster photos are not licensed for reuse. Keep a licence log in ASSET_REQUIREMENTS.md.

## Company data (canonical)
- Name: Desert World Travel and Tourism · Brand: DWT
- Address: Welcome Plaza, Nellipuzha, Mannarkkad, Kerala, India
- Primary phone: +91 85906 69614
- Secondary (UNCONFIRMED — do not publish until approved): +91 90741 19311, +91 81291 63713
- Email: desertworld1310@gmail.com
- No social links exist. Do not invent any.

## Scope boundaries
Two static pages (home + /services/ catalogue, owner-approved 2026-12-15), English, responsive. No backend, database, admin, auth, payments or live flight booking. Enquiries go via WhatsApp (`wa.me`), `tel:` and `mailto:`.

## Stack
React + Vite + TypeScript + Tailwind CSS + Motion for React + Lucide icons. Keep lightweight; avoid extra dependencies. Deploy target: GitHub → Vercel.

## Design guardrails (see DESIGN_SYSTEM.md)
No glassmorphism, excess gradients, repetitive card grids, big radii, emoji icons, decorative blobs, AI illustrations, fake social proof, or placeholder copy in production. Pill buttons only for buttons; images use small radius (≤8px) or none. Every section gets a deliberate composition.

## Engineering standards
Semantic HTML, keyboard accessible, visible focus, WCAG AA contrast, `prefers-reduced-motion` honoured, images responsive (`srcset`, AVIF/WebP, explicit width/height, lazy below fold, hero preloaded), no layout shift, no broken links or dead buttons.

## Documents
PRD.md (requirements & section plans) · DESIGN_SYSTEM.md · ASSET_REQUIREMENTS.md · TASKS.md. Keep them updated whenever decisions change.

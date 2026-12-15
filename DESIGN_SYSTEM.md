# DESIGN_SYSTEM.md

## 1. Reference learnings (principles, not copying)
- **15.56.16 (primary):** inset hero photo inside a framed canvas, overlaid minimal nav, asymmetric image/text split under hero, 3-up photographic package cards, light FAQ, dark rounded-corner footer, calm neutral palette.
- **15.56.44:** large light-weight sans headings, small caps-style section labels with slash ("/ABOUT US"), asymmetric 2:1 image grids, lots of whitespace, FAQ as left-heading / right-list.
- **15.57.02:** selective creative moment — mixed-size shapes and bold colour blocks, ruled lists with arrow buttons. Use ONLY once (the services index), with restraint and without the big pill radii or bright orange/yellow.
- **Rejected from refs:** partner-logo strip, testimonials, statistics, subscribe forms, search bars, language/currency selectors, social icons, 16–24px radii.

## 2. Colour
| Token | Hex | Use |
|---|---|---|
| navy-900 | #121638 | Footer, dark bands, headlines on light |
| brand-600 | #07549B | Primary actions, links, accents |
| paper | #F5F5F2 | Main background |
| ink | #171717 | Body text |
| white | #FFFFFF | Surfaces, text on dark |
| **dune-400** (proposed addition) | #C8A47E | Rare accent (labels, index numbers, underline on dark) — nods to "Desert"; ≤2% of any screen |
| dune-600 | #8A6A45 | Dune for text on light backgrounds (section numbers); 4.55:1 on paper |
| line | rgba(23,23,23,.12) | Hairlines on light |
| line-dark | rgba(255,255,255,.16) | Hairlines on dark |
| ink-muted | #5B5B57 | Secondary text (contrast 6.3:1 on paper) |

Changes proposed vs brief: added `dune-400` and two neutral support tokens. Primary palette unchanged. Navy #121638 matches the navy used on the Malayalam services poster. Poster teal/green/brown/red accents are **not** adopted.
Contrast: brand-600 on white 7.6:1; white on navy 16:1; dune-400 on navy 7.4:1 (not for text on paper).

## 3. Typography — Manrope (variable, self-hosted via @fontsource-variable/manrope, `font-display: swap`, latin subset)
| Style | Size (clamp) | Weight | Line | Tracking |
|---|---|---|---|---|
| Display (hero/CTA) | 44→112px | 600 | 0.98–1.0 | −0.035em |
| H1/H2 section | 36→72px | 500–600 | 1.05 | −0.025em |
| H3 | 24→36px | 600 | 1.15 | −0.015em |
| Body L | 18→20px | 400 | 1.6 | 0 |
| Body | 16px | 400 | 1.65 | 0 |
| Label | 12–13px | 600 | 1.2 | +0.12em UPPER |
| Button | 14–15px | 600 | 1 | 0 |
Max measure 62ch. Headings sentence case.

## 4. Spacing & layout
4px base: 4·8·12·16·24·32·48·64·96·128·160. Section padding Y: 96 (mobile) / 128–160 (desktop). 12-column grid, 24px gutters (16 mobile), max content 1320px, outer page padding 24 (mobile) / 40 (desktop). Design at 1440. Breakpoints: 640, 768, 1024, 1280, 1536.

## 5. Shape
Radius: buttons full pill; images 0–6px (hero frame 8px); accordion/list: none (hairlines). No shadows except a faint 0 1px 0 hairline-like. No glass, no blur, no decorative blobs.

## 6. Buttons
- Primary (on dark/photo): white fill, navy text, pill, 48px height, 24px x-padding.
- Primary (on light): brand-600 fill, white text.
- Secondary: 1px border currentColor, transparent.
- WhatsApp: brand-600 fill with Lucide `message-circle` (no third-party green brand glyph unless owner requests).
- Hover: 150ms background shift + arrow nudges 2px. Focus: 2px outline offset 3px, brand-600 on light / white on dark.

## 7. Imagery
Authentic, high-res, natural colour, slightly desaturated/warm grade applied consistently via photo selection (not CSS filters). Portrait + landscape mix. One navy tint overlay (linear, 0→55%) only where text sits. No posters, stock "handshake" clichés, or cartoon art.

## 8. Motion (Motion for React)
- Easing `cubic-bezier(.22,1,.36,1)`; durations 500–900ms; transforms/opacity only.
- Hero headline line mask reveal; images clip-path/scale reveal once on enter (`once: true`, 20% threshold); accordion height animate; nav state transition 250ms.
- Max one parallax (CTA). All disabled under `prefers-reduced-motion` (content simply appears).

## 9. Icons
Lucide, 1.5px stroke, 20px, only for functional cues (arrow, phone, mail, map-pin, plus/minus, menu/x, message-circle). No emoji.

## 10. Accessibility
AA contrast, focus-visible, skip link, 44px touch targets, landmarks, one `<h1>`, descriptive link text ("Enquire about Umrah visa on WhatsApp"), alt text for photos (decorative = empty alt).

## 11. Logo usage
Use supplied logo as-is: lowercase "dwt" wordmark + "Desert World Travel And Tourism" lockup. Variants required: white (dark backgrounds), navy (light). Clear space = height of the "w". Min width 96px. Never recolour outside the supplied palette, stretch, outline or add effects. Posters show the logo in white, blue, navy and brown — **navy and white** only on site. (See ASSET_REQUIREMENTS: original vector needed.)


## 12. Premium Arabic direction — layout and imagery only (owner, 2026-12-15; audience: Dubai / UAE)
- Brand colours, Manrope and the original tokens are unchanged. The direction applies to layout, imagery and ornament only.
- Motif: eight-pointed-star lattice (`pattern-gold` utility, white line-work, low opacity, masked), thin white hairline frames on the hero and CTA, star glyph in section labels. Decorative only. No arches or radii on images (≤8px rule stands). No Arabic script.
- Overlays on photography are neutral near-black, not blue, and as light as legibility allows.
- Posters in `references/` are brand reference only; never used as imagery.

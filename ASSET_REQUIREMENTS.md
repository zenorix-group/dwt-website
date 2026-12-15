# ASSET_REQUIREMENTS.md

## A. Logo (CRITICAL — missing)
The posters contain the logo only embedded in raster artwork (WebP, with background). A clean file is required.
| Asset | Spec | Status |
|---|---|---|
| dwt-logo-white (lockup with tagline) | SVG preferred, else PNG ≥1600px wide, transparent bg | **Request from owner/designer** |
| dwt-logo-navy (lockup) | same | **Request** |
| dwt-mark-only ("dwt" without tagline) | SVG / transparent PNG | Request (for small nav sizes where tagline is illegible) |
| Favicon / app icon | Derived from mark, 32/180/512 px | Derive after logo received |
| OG image (1200×630) | Built from approved hero + logo | Build in Phase 3 |
Fallback if no vector exists: carefully isolate from the highest-resolution poster (15.48.06, 2048px white-on-blue) without altering letterforms — owner must approve. The logo font appears to be a heavy geometric sans with a slab-like tagline; **do not retype it**.

## B. Photography (all licensed; log source + licence + URL + author)
Delivery: AVIF + WebP + JPEG fallback; widths 640/1024/1600/2400; quality ~60–70; hero ≤ 250KB at 1600w. Keep originals outside `public/`.

| ID | Section | Subject / description | Orientation & min size | Notes |
|---|---|---|---|---|
| H-01 | Hero | Cinematic wide: aircraft wing over clouds at golden hour, or aircraft/runway at dusk. Negative space lower-left for headline | Landscape 21:9–16:9, 2880×1620 | Primary choice. Alt: desert dunes at dawn with traveller silhouette |
| H-02 | Hero (mobile crop) | Same scene, portrait-safe focal point | Art-directed 4:5, 1440×1800 | Supply separate crop |
| A-01 | About | Quiet travel detail: hands with passport and boarding pass on a table, window light (no identifiable faces) | Portrait 4:5, 1600×2000 | |
| A-02 | About | Airport terminal window / departure board bokeh, or suitcase at a doorway | Landscape 3:2, 1800×1200 | |
| S-01 | Services · Flights | Aircraft in flight from below / aeroplane wing | Landscape 4:3 or 3:2, 2000×1400 | Large tile |
| S-02 | Services · Visa & Passport | Passports and documents on desk, neutral; **no national emblems** that suggest government affiliation | Portrait 4:5, 1600×2000 | Avoid fake stamps/official seals |
| S-03 | Services · Hajj & Umrah | Respectful wide view of Masjid al-Haram / Madinah, dusk or dawn, no close-ups of identifiable people; or abstract prayer beads/Quran on rehal | Landscape 3:2, 2000×1400 | Use sensitively; owner approval |
| S-04 | Services index (optional hover images) | Train window; coach bus on road | 4:3 each | Optional |
| T-01–03 | Tour Packages | Three mood images: tropical beach; mountains/valley; historic city at dusk. Generic, **not tied to a claimed destination** | Mixed: 4:5, 3:4, 16:10, ≥1600 on long edge | Replace with real package imagery when supplied |
| C-01 | CTA | Desert dunes golden hour with a lone footpath, or aircraft climbing at sunset. Centre-safe for headline | Landscape 16:9, 2880×1620 | Echoes "Desert" in the name |
| F-01 | Footer (optional) | Subtle dark texture or cropped skyline in navy | — | Optional; may be plain navy |

Do not use: poster photos (child at Kaaba, woman with passport, police illustration, stamp hand), screenshots, AI-generated people/landmarks, or photos with visible brand logos.

## C. Other required inputs
- Confirmed secondary phone numbers (see PRD §2).
- Google Maps share link / place URL for the office.
- Office hours (optional) and any licence/registration the owner wants shown (only if documentary proof supplied).
- Real tour packages (title, destination, duration, inclusions, imagery, price policy) — section ships enquiry-led until then.
- Approved copy for About paragraph and FAQ answers.
- Domain name (for canonical/OG URLs).

## D. Licence log (fill during Phase 3)
| ID | Source | Author | Licence | URL | Approved |
|---|---|---|---|---|---|
| H-01 (stand-in) | Unsplash `photo-1436491865332-7a61a109cc05` (wing over clouds at sunset) | Verify on Unsplash page | Unsplash Licence | https://unsplash.com/photos/photo-1436491865332-7a61a109cc05 | Stand-in only |
| A-01 (stand-in) | Unsplash `photo-1517400508447-f8dd518b86db` (traveller at departures board, face not visible) | Verify on Unsplash page | Unsplash Licence | https://unsplash.com/photos/photo-1517400508447-f8dd518b86db | Stand-in only (replaced 1530521954074 on 2026-12-15) |
| A-02 (stand-in) | Unsplash `photo-1569154941061-e231b4725ef1` (unbranded aircraft at terminal gate) | Verify on Unsplash page | Unsplash Licence | https://unsplash.com/photos/photo-1569154941061-e231b4725ef1 | Stand-in only (replaced 1556388158 on 2026-12-15) |
| S-01 (stand-in) | Unsplash `photo-1544016768-982d1554f0b9` (jet climbing at dusk) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1544016768-982d1554f0b9 | Stand-in only |
| S-02 (stand-in) | Unsplash `photo-1521295121783-8a321d551ad2` (desk globe) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1521295121783-8a321d551ad2 | Stand-in only |
| S-03 (stand-in) | Unsplash `photo-1591604129939-f1efa4d9f7fa` (Masjid an-Nabawi, Madinah, dusk) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1591604129939-f1efa4d9f7fa | Stand-in only — owner to approve |
| T-01 (stand-in) | Unsplash `photo-1507525428034-b723cf961d3e` (beach at sunset) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1507525428034-b723cf961d3e | Stand-in only |
| T-02 (stand-in) | Unsplash `photo-1464822759023-fed622ff2c3b` (mountains, forest) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1464822759023-fed622ff2c3b | Stand-in only |
| T-03 (stand-in) | Unsplash `photo-1451337516015-6b6e9a44a8a3` (road through green hills) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1451337516015-6b6e9a44a8a3 | Stand-in only |
| C-01 (stand-in) | Unsplash `photo-1473580044384-7ba9967e16a0` (desert dunes, footprints) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1473580044384-7ba9967e16a0 | Stand-in only |
| Card: train (stand-in) | Unsplash `photo-1532105956626-9569c03602f6` (station concourse) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1532105956626-9569c03602f6 | Stand-in only |
| Card: bus (stand-in) | Unsplash `photo-1544620347-c4fd4a3d5957` (coach at dusk) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1544620347-c4fd4a3d5957 | Stand-in only |
| Card: wing (stand-in) | Unsplash `photo-1517479149777-5f3b1511d5ad` (wing at sunrise) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1517479149777-5f3b1511d5ad | Stand-in only |
| Card: signing (stand-in) | Unsplash `photo-1450101499163-c8848c66ca85` (hand signing document) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1450101499163-c8848c66ca85 | Stand-in only |
| Card: paperwork (stand-in) | Unsplash `photo-1554224155-6726b3ff858f` (forms on desk) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1554224155-6726b3ff858f | Stand-in only |
| Card: application (stand-in) | Unsplash `photo-1586282391129-76a6df230234` (application clipboard) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1586282391129-76a6df230234 | Stand-in only |
| Card: Kaaba (stand-in) | Unsplash `photo-1580418827493-f2b22c0a76cb` (Masjid al-Haram, wide) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1580418827493-f2b22c0a76cb | Stand-in only — owner to approve |
| Card: currency (stand-in) | Unsplash `photo-1580519542036-c47de6196ba5` (mixed world banknotes) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1580519542036-c47de6196ba5 | Stand-in only |
| Logo (stand-in) | Isolated from poster 15.48.06 via SVG luminance filter; letterforms untouched | DWT | Company-owned | `public/brand/` | **Temporary — replace with official vector** |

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
| H-01 hero slide 2 (stand-in) | Unsplash `photo-1539612793508-4539a972242b` (wing above clouds, golden hour) and `photo-1729350038150-495c628bd695` (portrait crop) | Verify on Unsplash page | Unsplash Licence | https://unsplash.com/photos/photo-1639616347414-b7904572cb49 | Stand-in; replaced 2026-12-15 |
| A-01 about, first image (stand-in) | Unsplash `photo-1510665724063-f77a01074aa2` (Burj Khalifa at night, low angle) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1510665724063-f77a01074aa2 | Stand-in; replaced terminal photo 2026-12-15 |
| A-02 about gate (stand-in) | Unsplash `photo-1758531491352-7887c1fe45b3` (aircraft at gate window) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1758531491352-7887c1fe45b3 | Stand-in |
| About traveller (stand-in) | Unsplash `photo-1547378352-6b09c0a74c8d` (silhouette with luggage) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1547378352-6b09c0a74c8d | Stand-in |
| S-01 flights tile (stand-in) | Unsplash `photo-1732091562152-225151ce292f` (wing over ocean) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1732091562152-225151ce292f | Stand-in |
| S-02 visa tile (stand-in) | Unsplash `photo-1655722725332-9925c96dd627` (passport with visa stamps) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1655722725332-9925c96dd627 | Stand-in |
| S-03 Hajj tile and hero slide 3 (stand-in) | Unsplash `photo-1646424857576-2a66db82a65c` (green dome and minarets, Madinah) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1646424857576-2a66db82a65c | Stand-in, owner to approve |
| C-01 CTA (stand-in) | Unsplash `photo-1650556443811-4f515ca1b1f9` (desert dunes) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1650556443811-4f515ca1b1f9 | Stand-in |
| Card: train | Unsplash `photo-1708053611310-80959cee39cc` (bullet train at platform) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1708053611310-80959cee39cc | Stand-in |
| Card: bus | Unsplash `photo-1759882608768-168d4c3a91c2` (coach) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1759882608768-168d4c3a91c2 | Stand-in |
| Card: wing | Unsplash `photo-1702341562779-d115413d244d` (wing at dusk) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1702341562779-d115413d244d | Stand-in |
| Card: currency | Unsplash `photo-1580519542036-c47de6196ba5` (international banknotes) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1580519542036-c47de6196ba5 | Stand-in |
| Card: kaaba | Unsplash `photo-1592326871020-04f58c1a52f3` (Makkah, pilgrims and clock tower) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1592326871020-04f58c1a52f3 | Stand-in, owner to approve |
| Card: signing | Unsplash `photo-1643224781823-5a6ed8e0835c` (hand signing) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1643224781823-5a6ed8e0835c | Stand-in |
| Card: paperwork | Unsplash `photo-1763729805496-b5dbf7f00c79` (hands signing a document) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1763729805496-b5dbf7f00c79 | Stand-in |
| Card: application | Unsplash `photo-1530469525856-cf37954301f7` (passport, airplane window) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1530469525856-cf37954301f7 | Stand-in |
| Banner UAE (stand-in) | Unsplash `photo-1634007626524-f47fa37810a7` (Burj Khalifa and highways at dusk) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1634007626524-f47fa37810a7 | Stand-in, added 2026-12-15 |
| Banner Hajj & Umrah (stand-in) | Unsplash `photo-1580418827493-f2b22c0a76cb` (Kaaba and pilgrims, Makkah) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1580418827493-f2b22c0a76cb | Stand-in, owner to approve |
| Banner documents (stand-in) | Unsplash `photo-1643224781823-5a6ed8e0835c` (hands completing a form) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1643224781823-5a6ed8e0835c | Stand-in |
| T-01 (stand-in) | Unsplash `photo-1518684079-3c830dcef090` (aerial, sail-shaped hotel on coast) | Verify on Unsplash page | Unsplash Licence | https://unsplash.com/photos/photo-1518684079-3c830dcef090 | Stand-in only (replaced beach 2026-12-15) |
| T-02 (stand-in) | Unsplash `photo-1520250497591-112f2f40a3f4` (resort pool, palms) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1520250497591-112f2f40a3f4 | Stand-in only (replaced mountains 2026-12-15) |
| T-03 (stand-in) | Unsplash `photo-1512632578888-169bbbc64f33` (grand mosque at dusk, reflection) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1512632578888-169bbbc64f33 | Stand-in only (replaced road 2026-12-15) |
| Hero slide 1: UAE (stand-in) | Unsplash `photo-1652707228067-25672fa0b082` (Dubai at dusk, light trails) | Verify on Unsplash page | Unsplash Licence | https://unsplash.com/photos/photo-1652707228067-25672fa0b082 | Stand-in; replaced 2026-12-15 |
| Card: Kaaba (stand-in) | Unsplash `photo-1580418827493-f2b22c0a76cb` (Masjid al-Haram, wide) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1580418827493-f2b22c0a76cb | Stand-in only — owner to approve |
| Card: currency (stand-in) | Unsplash `photo-1580519542036-c47de6196ba5` (mixed world banknotes) | Verify | Unsplash Licence | https://unsplash.com/photos/photo-1580519542036-c47de6196ba5 | Stand-in only |
| Logo (stand-in) | Isolated from poster 15.48.06 via SVG luminance filter; letterforms untouched | DWT | Company-owned | `public/brand/` | **Temporary — replace with official vector** |

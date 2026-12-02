# Homepage Reference Position Audit Report

**Project:** `tour` — [app/page.tsx](file:///c:/Users/shekh/Downloads/docs/app/page.tsx) & [app/layout.tsx](file:///c:/Users/shekh/Downloads/docs/app/layout.tsx)  
**Reference:** [Rajasthan — Where every journey tells a story (1).html](file:///c:/Users/shekh/Downloads/docs/Rajasthan%20%E2%80%94%20Where%20every%20journey%20tells%20a%20story%20(1).html)  
**Audit Scope:** **Position only** — top-to-bottom section order, intra-section element placement, CTA & navigation positions, and responsive positional visibility/stacking. Visual design (colors, typography, styling) and animations/effects are intentionally excluded.  
**Verification Note:** Derived from code inspection of JSX, HTML, and CSS layout/media-query rules; live browser screenshots were not captured.

---

## 1. Executive Summary (Position Only)

- **Page Section Order:** The reference places **12 main sections** (plus fixed header and footer) in an information-first sequence: `Hero → Destinations → Experiences → Heritage → Food → Festivals → Trip Planner → Map → Essential Guide → Gems → Itineraries → FAQ → Footer`. The existing homepage (`app/page.tsx`) renders **9 main sections** (`Hero → LookingFor → RoyalCities → TrendingDestinations → FeaturedTours → ExperienceShowcase → Services → TravelStories → FinalCta → Footer`).
- **Major Positional Gaps:**
  1. **7 reference sections have no position on the homepage:** Heritage (`#heritage`), Food (`#food`), Festivals (`#festivals`), Trip Planner (`#planner`), Essential Guide (`#guide`), Heritage Gems (`#gems`), and FAQ (`#fq`).
  2. **Key sections appear in reversed/different order:** `FeaturedTours` (itineraries) sits at **Position 5** in the existing page vs **Position 11** in the reference; `ExperienceShowcase` sits at **Position 6** vs **Position 3** in the reference.
  3. **Map is embedded instead of standalone:** `LocatorMap` sits inside `RoyalCities`'s top-right header (`Position 3`, hidden `<768px`) instead of a dedicated full-width section lower on the page (`Position 8` in reference, visible on all screens).
  4. **Enquiry / Planning form sits at the bottom + drawer:** The inline form is in `FinalCta` at **Position 9** (right before the footer) instead of mid-page (`Position 7` in reference).
  5. **Extra sections & floating overlays:** `LookingFor`, `TrendingDestinations`, `Services`, `TravelStories`, `FloatingContact`, and `FloatingYoutubePlayer` occupy positions not present in the reference (and on mobile `<768px`, `FloatingYoutubePlayer` at `bottom-left` collides with `FloatingContact`'s `bottom-0` sticky bar).

---

## 2. Top-to-Bottom Section Position Map

| Order | Reference Section (`rajasthan-layout.html`) | Existing Homepage Position (`app/page.tsx` / `app/layout.tsx`) | Status | Positional Difference |
|---|---|---|---|---|
| Top Fixed | `nav#nv` (Fixed top bar) | [Header.tsx](file:///c:/Users/shekh/Downloads/docs/components/layout/Header.tsx) | **PARTIALLY MATCHED** | Fixed top bar matches, but desktop nav collapses below `1280px` (`xl:`) vs `1100px`, Search input is absent from right slot, and `"Plan Your Trip"` is hidden `<640px`. |
| **01** | `header.hero#top` | [Hero.tsx](file:///c:/Users/shekh/Downloads/docs/components/homepage/Hero.tsx) | **PARTIALLY MATCHED** | Copy + dual CTAs at bottom-left match; featured box (`hero-window`) and scroll cue (`.hero-cue`) are hidden `<1024px`, whereas reference keeps `.feat` and `.scr` positioned on all sizes. |
| **02** | `section#destinations` | *Occupied by* [LookingFor.tsx](file:///c:/Users/shekh/Downloads/docs/components/homepage/LookingFor.tsx) (`#discover`) | **ADDITIONAL (Shifts #destinations down)** | Existing inserts 4-card `#discover` immediately under Hero, pushing `#destinations` to Position 3. |
| **03** | `section#experiences` | *Occupied by* [RoyalCities.tsx](file:///c:/Users/shekh/Downloads/docs/components/homepage/RoyalCities.tsx) (`#destinations`) | **NEEDS REDESIGN (Position & internal layout)** | `#destinations` sits at Position 3 (should be Position 2 to match ref). Internally, `LocatorMap` sits top-right (hidden `<768px`), filter chips above cards are missing, and inline detail panel below cards is missing. |
| **04** | `section#heritage` | *Occupied by* [TrendingDestinations.tsx](file:///c:/Users/shekh/Downloads/docs/components/homepage/TrendingDestinations.tsx) (`#trending`) | **ADDITIONAL** | Existing places 2D train section here; reference has `#heritage` at Position 4. |
| **05** | `section#food` | *Occupied by* [FeaturedTours.tsx](file:///c:/Users/shekh/Downloads/docs/components/homepage/FeaturedTours.tsx) (`#packages`) | **PARTIALLY MATCHED (Different position)** | Tour packages/itineraries sit at Position 5 in existing vs Position 11 in reference. |
| **06** | `section#festivals` | *Occupied by* [ExperienceShowcase.tsx](file:///c:/Users/shekh/Downloads/docs/components/homepage/ExperienceShowcase.tsx) (`#experiences`) | **PARTIALLY MATCHED (Different position)** | Experiences sit at Position 6 in existing vs Position 3 in reference, and lack the `#exd` detail box below the grid. |
| **07** | `section#planner` | *Occupied by* [Services.tsx](file:///c:/Users/shekh/Downloads/docs/components/homepage/Services.tsx) (`#why-us`) | **ADDITIONAL** | Existing places Services here; reference has `#planner` at Position 7. |
| **08** | `section#mapsec` | *Occupied by* [TravelStories.tsx](file:///c:/Users/shekh/Downloads/docs/components/homepage/TravelStories.tsx) (`#stories`) | **ADDITIONAL** | Existing places Travel Stories here; reference has standalone Map at Position 8. |
| **09** | `section#guide` | *Occupied by* [FinalCta.tsx](file:///c:/Users/shekh/Downloads/docs/components/homepage/FinalCta.tsx) (`#enquire`) | **ADDITIONAL** | Existing places closing CTA + inline enquiry form here; reference puts closing CTA in Footer and Trip Planner at Position 7. |
| **10** | `section#gems` | *Not on homepage* | **MISSING** | Heritage listings & hidden gems section absent from homepage. |
| **11** | `section#itineraries` | *(See Position 5: `FeaturedTours.tsx`)* | **MOVED EARLIER** | Placed at Position 5 (`#packages`) instead of Position 11. |
| **12** | `#fq` (Questions, answered) | *Not on homepage* ([FaqFinal.tsx](file:///c:/Users/shekh/Downloads/docs/components/home/FaqFinal.tsx) unused on `/`) | **MISSING** | FAQ accordion absent from `app/page.tsx`. |
| **—** | `#heritage`, `#food`, `#festivals`, `#planner`, `#guide` | *Not on homepage* | **MISSING** | 5 additional reference sections absent from homepage sequence. |
| **—** | `section#mapsec` (Dedicated Map + `#mi`) | Embedded inside `RoyalCities` header (`LocatorMap`) | **PARTIALLY MATCHED (Misplaced)** | Embedded inside `#destinations` header (`>=768px` only) instead of a dedicated lower section (`#mapsec`) with side-by-side detail card. |
| **Bottom** | `footer#contact` | [Footer.tsx](file:///c:/Users/shekh/Downloads/docs/components/layout/Footer.tsx) | **PARTIALLY MATCHED** | Top closing band + multi-column links + bottom legal row match; **Newsletter column/form is missing** from middle columns. |
| **Floating** | *None in reference* | [FloatingContact.tsx](file:///c:/Users/shekh/Downloads/docs/components/layout/FloatingContact.tsx), [FloatingYoutubePlayer.tsx](file:///c:/Users/shekh/Downloads/docs/components/layout/FloatingYoutubePlayer.tsx) | **ADDITIONAL (Mobile overlap)** | Bottom-right CTA (`>=768px`) / full-width bottom bar (`<768px`) + bottom-left YouTube box (`<768px` overlaps bottom bar region). |

---

## 3. Intra-Section & CTA Position Audit

| Element / CTA | Reference Position | Existing Position | Status | Required Position Change |
|---|---|---|---|---|
| **Navbar Brand** | Far left of `nav#nv` | Far left of [Header.tsx](file:///c:/Users/shekh/Downloads/docs/components/layout/Header.tsx#L86) | **MATCHED** | Keep position. |
| **Navbar Links** | Center-left inline (`8` links, wraps `<1100px`) | Center inline (`7` links, hidden `<1280px` via `xl:block`) | **NEEDS ADJUSTMENT** | Lower collapse breakpoint from `1280px` (`xl:`) to `1024px` (`lg:`); insert links for `#heritage`, `#food`, `#guide`, `#itineraries` in matching order. |
| **Navbar Search (`#sq`)** | Navbar right, left of Language/CTA (hidden `<=1100px`) | *Missing* | **MISSING** | Add Search input in navbar right slot (and inside `MobileMenu` for small screens). |
| **Navbar CTA (`Plan Your Trip`)** | Navbar right, left of hamburger (visible on desktop & mobile) | [Header.tsx](file:///c:/Users/shekh/Downloads/docs/components/layout/Header.tsx#L98-L101) (`hidden sm:block`) + bottom of `MobileMenu` | **PARTIALLY MATCHED** | Hidden `<640px` in top bar; keep visible next to hamburger or keep top-accessible on mobile. |
| **Hero Headline + Subcopy + 2 CTAs** | Bottom-left of `100svh` hero; buttons side by side | Bottom-left of `100svh` hero ([Hero.tsx](file:///c:/Users/shekh/Downloads/docs/components/homepage/Hero.tsx#L33-L52)) | **MATCHED** | Position matches; adjust primary CTA target if moving `#destinations` to Position 2 (`#destinations` vs `#packages`). |
| **Hero Featured Box** | Bottom-right corner (`right: 24px; bottom: 28px`) on all screens | Right column of `.hero-inner` (`>=1024px` only; `display: none` `<1024px`) | **PARTIALLY MATCHED** | Keep visible on `<1024px` (e.g., compact badge at bottom-right/below CTAs). |
| **Hero Scroll Cue** | Bottom-center (`left: 50%; bottom: 14px`) on all screens | Bottom-center (`hidden` `<1024px`, shown `>=1024px`) | **PARTIALLY MATCHED** | Show below `1024px` as well if matching reference placement. |
| **Destination Filter Chips** | Directly above `#dest` card row | *Missing* | **MISSING** | Place filter chip row directly under `RoyalCities` heading/note and above the city cards. |
| **Destination Detail Panel** | Directly below `#dest` card row (`#dp`) | *Missing* (clicks navigate away or open drawer) | **MISSING** | Place detail panel directly beneath the destination cards. |
| **Destination Map (`#mp` + `#mi`)** | Dedicated lower section: left SVG map (`1.2fr`), right info card (`1fr`) | Inside `RoyalCities` header top-right (`230–320px`, `display: none` `<768px`), no info card | **MISPLACED** | Move map into its own section lower on the page (`1.2fr 1fr` grid) and keep visible on mobile (`1-col` stack). |
| **Experience Detail Box (`#exd`)** | Directly below 12-tile `.ex` grid | *Missing* (clicks navigate away or open drawer) | **MISSING** | Place detail readout panel directly under `ExperienceShowcase` grid. |
| **Heritage Selector + Detail** | Split row (`260px` left list + `1fr` right panel) | *Missing* | **MISSING** | Add section with left list + right panel. |
| **Festival Season Chips + Grid** | Chips top, card grid below | *Missing* | **MISSING** | Add section with chips above festival grid. |
| **Planner Form + Route Output** | Mid-page (`Section 7`): `340px` left form + `1fr` right route | Inline form at bottom (`Section 9`, right column of `FinalCta`) + right slide-over `EnquiryDrawer` | **MISPLACED / MISSING** | Place interactive planner mid-page (left form + right live itinerary output) and link/prefill into `EnquiryDrawer` or `#enquire`. |
| **Guide & FAQ Accordions** | Lower sections (`Position 9` 2-col Guide, `Position 12` 1-col FAQ) | *Missing on homepage* | **MISSING** | Position `EssentialGuide` (`2-col`) and `HomeFaq` (`1-col`) in lower half of page. |
| **Footer Closing CTA** | Top of `<footer>`, stacked under `<h2>` | Top of `<footer>` (`.footer-band`: left heading, right buttons) + also duplicated in `FinalCta` above | **PARTIALLY MATCHED** | Keep `.footer-band` at top of `<footer>` (or consolidate with `FinalCta` to avoid back-to-back closing bands). |
| **Footer Columns** | 5 equal columns: `Destinations`, `Travel guides`, `Experiences`, `Contact`, `Newsletter` | Left `Brand`, middle `4` nav cols (`Destinations`, `Tour packages`, `Experiences`, `Travel guides`), right `Contact` | **PARTIALLY MATCHED** | Add `Newsletter` slot into footer column row if needed. |
| **Floating Video vs Mobile Bar** | *Not in reference* | `FloatingYoutubePlayer` (`bottom: 16px, left: 16px, z-45`) + `FloatingContact` (`bottom: 0, inset-x-0, z-40` on `<768px`) | **POSITION CONFLICT** | On `<768px`, `FloatingYoutubePlayer` (`max-width: 360px` at `bottom: 16px`) overlaps `FloatingContact`'s `bottom-0` bar. Offset `FloatingYoutubePlayer` above the bar (`bottom: 76px`) or dock/collapse it on mobile. |

---

## 4. Responsive Position Summary (By Breakpoint)

*(Derived from CSS media queries in `Rajasthan — Where every journey tells a story (1).html`, `styles/v5.css`, `styles/sections.css`, `styles/home.css`, and `Header.tsx`)*

- **Desktop (`>= 1280px`):**
  - Existing `Header` shows inline nav only at `>=1280px` (`xl:block`); Reference keeps inline nav down to `1101px`.
  - Existing `Hero` shows `hero-window` on right and `.hero-cue` at bottom-center (`>=1024px`).
  - Existing `ScrollFx` pins sections `>=1024px`; `TrendingDestinations` pins `>=768px`.
- **Tablet (`768px – 1279px`):**
  - Existing `Header` hides inline nav links across `768px–1279px` (collapses to hamburger) even though desktop-width space exists at `1024–1279px`.
  - `RoyalCities` shows `LocatorMap` top-right (`>=768px`), and `LookingFor` / `FeaturedTours` / `ExperienceShowcase` switch to 2-column grids (`>=640px`) before 3–4 columns (`>=1024px`).
- **Mobile (`< 768px`):**
  - `Header` hides `"Plan Your Trip"` CTA below `640px` (`hidden sm:block`); CTA moves into `MobileMenu` and `FloatingContact` bottom bar (appears after `scrollY > 600`).
  - `Hero` hides `hero-window` (`<1024px`) and `.hero-cue` (`<1024px`).
  - `RoyalCities` hides `LocatorMap` completely (`display: none` `<768px`).
  - `FloatingYoutubePlayer` (`bottom: 16px, left: 16px, z-45`) sits directly over the same bottom area as `FloatingContact`'s fixed bottom bar (`bottom: 0, z-40`).

---

## 5. Recommended Position-Only Action Plan

### P0 — Critical Position Fixes
1. **Reorder homepage sections in `app/page.tsx`** to align flow with the reference (`Hero` → `RoyalCities` (`#destinations`) → `ExperienceShowcase` (`#experiences`) → new sections → `FeaturedTours` (`#packages`) → `HomeFaq` → `FinalCta` / `Footer`), or explicitly confirm which extra sections (`LookingFor`, `TrendingDestinations`, `Services`, `TravelStories`) stay in the sequence.
2. **Reposition Map & Destination Sub-blocks (`RoyalCities.tsx` → `RoyalCities.tsx` + `RajasthanMap.tsx`):**
   - Add filter chip bar above cards and detail panel directly below cards inside `#destinations`.
   - Move `LocatorMap` out of `#destinations`'s header into a dedicated lower `#mapsec` section (`left` map + `right` info card), visible on mobile too.
3. **Position Interactive Trip Planner (`TripPlanner.tsx`) mid-page (`#planner`):** Place form on left + live route output on right, keeping `EnquiryDrawer` / `#enquire` as the submission target.
4. **Resolve mobile bottom overlap (`FloatingYoutubePlayer.tsx` vs `FloatingContact.tsx`):** On `<768px`, raise `FloatingYoutubePlayer`'s `bottom` offset clear of the sticky bottom bar or collapse it to a non-overlapping corner/toggle.

### P1 — High Priority Position Fixes
5. **Insert missing reference sections in their reference order:** `HeritageShowcase` (`#heritage`), `EssentialGuide` (`#guide`), and `HomeFaq` (`#faq`, reusing `FaqList` in [FaqFinal.tsx](file:///c:/Users/shekh/Downloads/docs/components/home/FaqFinal.tsx)).
6. **Fix Header breakpoints & slots (`Header.tsx`):** Lower nav collapse from `xl:` (`1280px`) to `lg:` (`1024px`), keep `"Plan Your Trip"` visible `<640px`, add Search input slot on navbar right, and add `#heritage`/`#food`/`#guide`/`#itineraries` nav links.
7. **Add Experience Detail Panel (`ExperienceShowcase.tsx`):** Place inline detail readout directly below the tiles grid.

### P2 — Medium Priority Position Fixes
8. **Insert remaining missing sections:** `FoodCuisine` (`#food`), `FestivalsCalendar` (`#festivals`), `HeritageGems` (`#gems`), and optional `Newsletter` block in `Footer` middle columns.
9. **Restore Hero mobile featured teaser & scroll cue (`Hero.tsx`):** Keep a compact featured teaser and scroll cue visible `<1024px`.
10. **Avoid double closing CTA bands (`FinalCta.tsx` + `Footer.tsx`):** Review whether both `#enquire` (`FinalCta`) and `.footer-band` (`Footer`) should remain stacked back-to-back at the bottom.

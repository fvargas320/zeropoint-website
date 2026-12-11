# Graphics pass: findings (2026-12-10)

**Frame.** The IDPA email lands on `/idpa` tomorrow, so `/idpa` and home went first. The one action is the store button for the visitor's phone. Every graphic was captured at full size at 390 (iPhone UA, 3x) and 1440 / 2000, plus 1024 and 320 for the reworked sections. The method follows `landing-growth-pass` §3–4: does it say one thing, is it crisp, does it fit the system, is it true.

**Sources.** Before and after pairs are in `pairs/` and on the review page `index.html`. The raw audit for every page except `/` and `/idpa` (per-graphic table, clean list, overflow) is in `audit-rest.md`.

**Status key:** **fixed** · **as is** (with the reason) · **owner** (needs a decision).

## Ranked, worst first

| # | Page | Graphic | Issues | Fix | Effort | Status |
|---|---|---|---|---|---|---|
| 1 | /idpa (02 "stats at a glance") | 4 crops of real captures (`ScreenPiece`) round 106.91, 4 floating chips, 4 rings | Crops rotated −4…+3°, so the text was soft. The Full results crop clipped "Raw 75.67", the Dana crop cut its heading, and Where the time went cut its right edge. The ✓ before "Dana K." broke name alignment. The right column stacked 3 small grey lines ("3 s pen" is jargon). The "19 points down" chip floated on the arcs, away from the You row, and the arcs ran under the cards. | Three straight HTML cards from one data source (`content/idpa.ts` `idpaMatchCard`, `match-cards.tsx`). **Place:** final time large, then one line "19 points down · 3 s penalties", with "19 points down" as an orange mark inside the You row, and "84.91 + 19 + 3 = 106.91 s" under the rows. **Where the time went:** bars. **Head to head:** shared-scale bars, with the 23.24 s gap in orange. Rings sit only behind the number. Three type sizes per card. | M | **fixed** |
| 2 | /idpa (04 steps) | Same crops (results row, where the time went) | Same clipping as #1 | The steps reuse `PlaceCard` and `CostCard` | S | **fixed** |
| 3 | /guides/idpa- and uspsa-target-dimensions | Dimensioned target SVG (`lib/diagrams.ts`) | Labels about 7–9 px on desktop and about 4 px on phone; IDPA top label clipped | New web SVG (`idpaTargetWebSvg` and `uspsaTargetWebSvg`) at full column width, labelling the overall size, head and key zones; the table carries every dimension. Smallest label is 12.7 px at 390 and 18 px at 1440; nothing clipped. Printable SVGs unchanged. | M | **fixed** (about 10 px at 320) |
| 4 | /drills/dot-torture | Dot Torture SVG | The stage captions (the instructions) are about 6 px on desktop and about 3 px on phone | Dots at exact source positions in SVG; the stage instructions are an HTML list beside the grid (under it on phone) | M | **fixed** |
| 5 | /drills/el-presidente | Setup SVG | Targets are slivers and 85% of the canvas is empty; labels about 5 px | Top view, cropped so the shooter, the 10 yd and T1–T3 1 yd apart fill the frame; labels 13 px or more | M | **fixed** |
| 6 | All 27 OG images | `lib/share-card.tsx` template | Title collides with the phone on 5 cards. Side phones are rotated and cut off. Drill, steel and ammo cards show unrelated screens. A second handwriting font is used on "tape" chips that say nothing. | One straight real phone for app pages; the page's own art for guides, drills and tools; title column kept clear; marker font dropped. 29 routes, 1200×630, alt text rewritten. | M | **fixed**; the Bone card replacing the orange band is an **owner** call |
| 7 | /idpa (01 five screens), hero, 03 features, closing | Real screens in the `Phone` frame | Rotated 2–6°, so the UI text and captions were soft | Straight; the fan keeps its vertical stagger | S | **fixed** |
| 8 | Home hero, web app, Pro, rail; /uspsa, /shooting-log-app, /ammo-inventory-app, /get fan, match teaser, feature rows, Pro run, scroll-driven run | Real screens rotated 2–12° | Rotated UI text | All app screens straight. Decorative props (boxes, casings, tape) keep their tilt: no text. | S | **fixed** |
| 9 | Home "What's next" phone run | Text cards rotated ±2° | Rotated text | Straight, with a vertical stagger | S | **fixed** |
| 10 | /uspsa, /ammo, /get, /shooting-log-app | AI prop cut-outs over phones ("$0.31 / rd" scribble, "Low stock · 9mm" notification, receipts) | Cut in half by the phone; the meaning (spend, low stock) is unreadable | Show the real notification and Metrics screens with a chip; keep props behind and clear of screens | M | **owner**: touches the feature-row look on 4 pages; listed for a follow-up |
| 11 | /shooting-log-app, home rail, /get/log | `train.webp` shows a "Lessons · Coming soon" card | May show an unreleased feature | Confirm it is in 1.5, else recapture Train without it | S | **owner** |
| 12 | All pages with phones | `components/media/phone.tsx`, a CSS-drawn titanium frame | The owner rule is Apple's official device frames | Swap in the official iPhone 17 Pro bezel PNG from Apple Design Resources (needs the file downloaded under Apple's licence) | M | **owner** |
| 13 | Home hero | Orange target with 3 chips ("200 rounds", "$25.00 spent", "12 matches") on leader lines to bullet holes | The chips point at holes, not at the data. "200" and "$25.00" repeat the phone; "12 matches" is the laptop's. | Option: drop the leaders and dock the chips to the phone and laptop they describe | S | **owner**: brand hero, not changed the day before the email |
| 14 | 10 guides, 6 calculators | Only an AI hero (guides) or no graphic (tools) | No data graphic where a number is the point; the steel OG promised a "Peak times chart" | One code-drawn graphic per guide (class ladder, plate layout) and a result-breakdown bar per calculator | L | **as is**: new content; tool pages belong to PR #49. Follow-up. |
| 15 | /get rail at 390 | Rail slides | Some showed as blank frames in headless capture (lazy load) | Not reproduced in a real browser: the images are lazy and fill when scrolled to | S | **as is** (capture timing; worth a look on a real phone) |
| 16 | /get | `web-sample.webp` at 390 | Tiny dark thumbnail with unreadable table text | Crop to the chart or hide on phone | S | **as is**: low |
| 17 | Printable PDFs (6) | Generated by `scripts/printables.ts` from `lib/diagrams.ts` | Clean and to scale; IDPA footer about 6 pt | Unchanged by this PR (the printable SVG functions are untouched); the footer bump is for PR #49, which owns the PDFs | S | **as is** |
| 18 | /idpa scoring board | Flip-tile sum 14.21 + 4 + 3 = 21.21 and penalty table | Adds up; one type family; crisp | none | – | **as is**: clean |
| 19 | Home matches | "Where the points went" (175 − 14 − 20 − 4 = 137; 137 / 21.34 = 6.42) and 3-step flow art | Adds up, code-drawn, crisp | none | – | **as is**: clean |
| 20 | /idpa film, home brand film | Video posters | Crisp, on-brand | none | – | **as is**: clean |
| 21 | Guide and drill hero art (16) | AI illustrations, 860–979 px | One subject each, on palette, crisp | none; no new fal art needed | – | **as is**: clean |
| 22 | QR codes, app icon, store badges | – | Crisp | none | – | **as is**: clean |

**fal.ai:** not used. No graphic in the audit needed new illustration. Every problem was rotation, clipping, tiny SVG text or an unrelated screen, and those are fixed in code or with existing art. So the review page has no unpicked variants.

**Overflow:** `scrollWidth − clientWidth` is 0 at 320, 360, 390, 440, 1024, 1280, 1440, 1920 and 2000 on /, /idpa, /uspsa, /get, /shooting-log-app and /ammo-inventory-app, and at 320, 390 and 1440 on the four diagram pages.

## Owner decisions

1. **Apple device frames** (#12): download the official iPhone bezel from Apple Design Resources and swap it into `Phone`? (One component; every page follows.)
2. **Train screen** (#11): is the "Lessons · Coming soon" card in the released 1.5? If not, recapture.
3. **Prop collages** (#10): replace the half-hidden notification and "$/rd" props with real screens plus a chip?
4. **Home hero chips** (#13): dock the three chips to the devices instead of to the bullet holes?
5. **Printables** (#17): the diagram change left the printable SVG functions as they were, so the PDFs don't need a rerun for this PR.
6. **Share images** (#6): keep the new Bone share card, or bring back the orange band with the straight phone?
7. **Ammo share card**: it uses the Firearms tab capture (the only inventory capture). Capture the Ammo tab to match "Low on 9mm?".

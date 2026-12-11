# USPSA facts, checked against official sources (research date 2026-12-10)

How to read this file
- "RB" = USPSA Competition Rules, online edition at https://rules.uspsa.org/uspsa , which states "Edition 2026-09 · effective 2026-09-01". The same text is in the official PDF https://storage.uspsa.org/rules/current/USPSA-Competition-Rules.pdf (title page "USPSA Competition Rules September 2026").
- Every value below was read from the official page named next to it. Quotes are verbatim and under 15 words.
- Anything I worked out myself (arithmetic, pixel reading of a drawing) is marked DERIVED. Anything I could not open on an official page is marked NOT CONFIRMED and repeated in the last section.
- RB 12.5: inches are the governing unit; mm/cm are "only provided as a guide". The Appendix B1 target drawings are published twice, once in inches and once in cm.
- Local copies of every page and figure used: scratchpad/downloads-uspsa/ (html, txt, img, rulespdf, clubs, prodlist).

---

## 1. Rulebook edition

| Fact | Value | Source | Proof |
|---|---|---|---|
| Name | USPSA Competition Rules | https://rules.uspsa.org/uspsa | page title "USPSA Competition Rules" |
| Edition / effective date | Edition 2026-09, effective 2026-09-01 | https://rules.uspsa.org/uspsa | "Edition 2026-09 · effective 2026-09-01" |
| PDF edition | "USPSA Competition Rules September 2026" (title page) | https://storage.uspsa.org/rules/current/USPSA-Competition-Rules.pdf | title page text; uspsa.org/rules lists it as "Updated Sep 2026" |
| Change log | "2026 USPSA Competition Rules Change Log"; entries read are "Approved by BOD 1/26/2026" | https://rules.uspsa.org/uspsa/changelog | heading and entry labels |
| Printed book | Paperback is the "March 2026 Version" (older than the online/PDF edition) | https://uspsa.org/rules | "March 2026 Version" |
| Where rules live | uspsa.org/rules links to the online rules, the PDF and the change log | https://uspsa.org/rules | "Rules Are Now Online" |

Note: uspsa.org blocks automated fetches (HTTP 403); I read https://uspsa.org/rules in a normal browser. rules.uspsa.org and storage.uspsa.org open directly.

---

## 2. Targets (RB Appendix B1, B2, B3; rules 4.1 to 4.3; 9.4; 10.1)

### 2.1 Which cardboard targets are approved
- Two types: "USPSA and IPSC targets" (RB 4.2.1, https://rules.uspsa.org/uspsa/section/4.2). Quote: "There are two types of cardboard targets approved for use in USPSA matches".
- They must not be mixed in one stage (RB 4.2.1: "These types must not be included together in any stage").
- So the octagonal IPSC target (what shooters call the "classic" target) is still allowed. The rulebook calls it the "IPSC Target"; it does not use the words "classic", "metric" or "mini".
- Half-size versions of both exist and are "approved at all match levels" (RB 4.2.1.1). This is the "mini target".
- Only "official, USPSA-licensed cardboard targets may be used" (RB 4.1.1). Scoring area must be "brown or tan cardboard color" (RB 4.1.2.1).
- Max 12 hits before scoring and patching (RB 4.2.3).

### 2.2 USPSA target, full size (Appendix B1 figure "USPSA Target")
Source: https://rules.uspsa.org/uspsa/appendix/B1 (RB pages 86 to 89).
Figures: cm drawing https://storage.uspsa.org/rulebook/assets/image-6f7f3aad.png , inch drawing https://storage.uspsa.org/rulebook/assets/uspsa-target-ipsc-target-a9f7bd3a.png

Every dimension printed on the two drawings:

| Feature | cm drawing | inch drawing |
|---|---|---|
| Overall width | 45.0 | 17.72 |
| Overall height | 75.0 | 29.53 |
| Head width | 15.0 (with 15.0 from the left edge to the head) | 5.91 (and 5.91) |
| Head height | 15.0 | 5.91 |
| Upper A zone width | 10.0 | 3.94 |
| Upper A zone height | 5.0 | 1.97 |
| Upper A zone inset from head side | 2.5 | .98 |
| Upper A zone drop from top edge | 2.5 | .98 |
| Shoulder corner cut, horizontal | 5.0 | 1.97 |
| Shoulder corner cut, vertical (also the gap from shoulder line to top of lower A) | 5.0 | 1.97 |
| Body height from shoulder line to start of bottom taper | 45.0 | 17.72 |
| Lower A zone width | 15.0 | 5.91 |
| Lower A zone height | 28.0 | 11.02 |
| C zone overall width | 30.0 | 11.81 |
| D strip width each side (edge to C line) | 7.5 | 2.95 |
| C line to lower A edge | 7.5 | 2.95 |
| C zone bottom corner inset (from C side line) | 5.0 | 1.97 |
| Non-scoring border | .5 "all the way around target" | .20 |

Coordinates for drawing (cm, origin = top-left of the 45 x 75 bounding box, x right, y down). DERIVED by combining the printed dimensions above; I checked each point against the pixel positions in the cm drawing (scale 12.47 px/cm, all within 0.2 cm).

- Outline: (15,0) (30,0) (30,15) (40,15) (45,20) (45,60) (37.5,75) (7.5,75) (0,60) (0,20) (5,15) (15,15)
  - Shoulder cuts are 5 x 5 cm (45 degrees). Bottom taper is 7.5 cm in over 15 cm of height each side; the bottom edge is 30 cm wide (30 = 45 minus 2 x 7.5; the 15 cm taper height = 75 minus 15 minus 45, DERIVED).
- Upper A zone (head A): rectangle x 17.5 to 27.5, y 2.5 to 7.5
- Lower A zone: rectangle x 15 to 30, y 20 to 48
- C zone boundary: (15,15) (7.5,20) (7.5,48) (12.5,60) (32.5,60) (37.5,48) (37.5,20) (30,15)
  - The side lines at x = 7.5 and 37.5 and the bottom corners at x = 12.5 / 32.5, y = 60 follow from printed dimensions.
  - The short diagonal from the head corner (15,15) to (7.5,20), and the point where the lower diagonal starts (y = 48, level with the bottom of the A zone), have no dimension of their own on the drawing; they are read from the figure (DERIVED).
- Head outside the upper A box (the former B zone): no letter on the current drawing. It scores as C (see 2.4).
- D zone: everything inside the border that is not A or C.
- Border: 0.5 cm / .20 in non-scoring border all round. The drawing's extension lines sit on the outer edge, so I read 45 x 75 as the outside size with the border inside it. The appendix does not say so in words (NOT CONFIRMED in text).

Arithmetic note: the inch figures are the cm figures converted (45 cm = 17.72 in, 75 cm = 29.53 in). The inch drawing is the governing one under RB 12.5.

### 2.3 Half-size USPSA target ("Half USPSA Target")
Figures: cm https://storage.uspsa.org/rulebook/assets/image-4a35d14e.png , inch https://storage.uspsa.org/rulebook/assets/half-size-uspsa-target-half-size-ipsc-ta-9791dbdd.png

| Feature | cm | inch |
|---|---|---|
| Overall | 22.5 x 37.5 | 8.86 x 14.76 |
| Head | 7.5 wide, 7.5 tall | 2.95, 2.95 |
| Upper A | 5.0 x 2.5, inset 1.2, drop 1.2 | 1.97 x .99, inset .49, drop .49 |
| Shoulder cut | 2.5 / 2.5 | .98 / .99 |
| Body to taper | 22.5 | 8.86 |
| Lower A | 7.5 x 14.0 | 2.96 x 5.51 |
| C width | 15.0 | 5.89 |
| D strip / C to A | 3.8 / 3.7 | 1.48 / 1.46 |
| C bottom corner inset | 2.5 | .99 |
| Border | .5 cm (same as full size, not halved) | .20 |

Use: may be used with full-size targets of the same type on a stage (RB 4.2.1.1).

### 2.4 Points per zone, cardboard (Appendix B1 table "Scoring Zones – All Cardboard Targets")
Source: https://rules.uspsa.org/uspsa/appendix/B1

| Zone | Major | Minor |
|---|---|---|
| A | 5 | 5 |
| C | 4 | 3 |
| D | 2 | 1 |

- B zone: "the B zone on all USPSA targets is now scored as a C hit" (Appendix B1 note). So B = 4 major / 3 minor. The note adds that B-zoned targets are on "an indefinite phase out per BOD directive in 2018" and may still be used with A-C-D scoring.
- A hit touching a scoring line gets the higher value (Appendix NOTES, https://rules.uspsa.org/uspsa/appendix/NOTES : "score the higher value").
- Minimum visible A zone under hard cover / no-shoots: full-size USPSA target, "At least 25% of the lower A-zone, or the entire upper A-zone"; half-size, at least 50% of the lower A zone (Appendix B1).

### 2.5 IPSC target as printed in the USPSA rulebook (Appendix B1 figure "IPSC Target")
Figures: cm https://storage.uspsa.org/rulebook/assets/image-560a12d7.png , inch https://storage.uspsa.org/rulebook/assets/uspsa-target-ipsc-target-9c9f084c.png
- Overall 45.0 x 57.0 cm (17.72 x 22.44 in), octagon. Top and bottom flats 15.0 cm (5.91 / 5.90 in) with 15.0 cm either side; upper side slope 19.0 cm tall (7.48 in), lower slope 19.0 cm (7.48 in) (so the vertical side is 19.0 cm, DERIVED).
- Other printed dimensions (cm / in): 2.5 / .98; 5.0 and 5.0 / 1.96 and 1.98 (A zone top); 16.5 / 6.50; 32.5 / 12.80; 8.5 / 3.35; 14.5 / 5.71; 45.0 / 17.72 (height dimension on the right); 10.0 and 10.0 / 3.94 and 3.94; 7.5 / 2.95; 30.0 / 11.82; border .5 cm / .20 in.
- Zones A, C, D only. I did not resolve each of these dimensions to a zone corner; do that from the figure before drawing an IPSC target (NOT CONFIRMED as coordinates).
- Half-size IPSC target also in Appendix B1 (figures half-size-uspsa-target-half-size-ipsc-ta-ed67fb69.png and image-ee4561dd.png), not transcribed.

### 2.6 Poppers (Appendix B2, RB page 90)
Source: https://rules.uspsa.org/uspsa/appendix/B2
- "The calibration zone for each target is indicated by the shaded area." In all three USPSA figures the shaded area is the large circle.
- "Measurement tolerance on Poppers +/- 1/4 inch."
- "All Poppers – Scoring value: 5 points (Minor and Major)".
- Figure numbers carry no unit label; the tolerance line is in inches and the numbers match the usual inch sizes, so I treat them as inches.

| Figure | Printed dimensions |
|---|---|
| USPSA Popper (https://storage.uspsa.org/rulebook/assets/uspsa-mini-popper-uspsa-popper-colt-spee-95bd564b.png) | calibration circle R6.00 (12 in across); top cap R3.00; 11.63 from cap centre to circle centre; 27.38 from circle centre to base; base 6.00 wide (3.00 each side of centre); body 8.00 wide at the top with 1.00 each side over the base. Overall height 3.00 + 11.63 + 27.38 = 42.01 (DERIVED) |
| USPSA Mini Popper (…-9e010ea3.png) | circle R4.00 (8 in across); top cap R2.00; 7.75; 18.25; base 4.00 (2.00 each side); body 5.38 wide with .69 each side. Overall height 2.00 + 7.75 + 18.25 = 28.00 (DERIVED) |
| Colt Speed Steel (…-444b0505.png) | circle R6.00; 22.00 from circle centre to base; body 8.56 wide; base 4.50 wide (2.25 each side), 2.03 each side over the base; straight lower section 4.50 tall |
| IPSC Popper / IPSC Mini-Popper | figures exist in B2 (ipsc-mini-popper-ipsc-popper-1caa2fb0.png, -3b982206.png); not transcribed |

- Poppers must be calibrated per Appendix C1 (RB 4.3.1.1). Calibration ammo: power factor "between 115.0 and 125.0", 9x19 mm recommended (Appendix C1).
- A minimum of 50% of the calibration zone (100% for mini poppers) must be available at some point in the course of fire (RB 4.3.1.5).
- USPSA and IPSC poppers and Colt Speed Steel of all sizes may be mixed in one course of fire (RB 4.3.1.3).

### 2.7 Metal plates (Appendix B3, RB page 91)
Source: https://rules.uspsa.org/uspsa/appendix/B3

| | Round | Square or rectangular |
|---|---|---|
| Minimum | 8" diameter (203.20mm) | 6" each side (152.40mm) |
| Maximum | 12" diameter (304.80mm) | 12" each side (304.80mm) |
| Score, minor and major | 5 points | 5 points |

- Tolerance "+/- 1/4 inch". Even-sided shapes such as hexagons are legal if flat-to-flat is 6 to 12 inches.
- Plates only in Level I and II matches, and never as the only targets in a course of fire (RB 4.3.1.4).
- Plates are not subject to calibration; hit but not fallen = range equipment failure and reshoot (RB 4.3.1.6).

### 2.8 Penalties
Source: https://rules.uspsa.org/uspsa/section/9.4 and https://rules.uspsa.org/uspsa/section/10.1

| Item | Value | Rule | Quote |
|---|---|---|---|
| Miss | minus 10 (twice the 5-point max) | 9.4.4 | "penalized twice the value of the maximum scoring hit available" |
| No-shoot hit, cardboard | minus 10 per hit | 9.4.2 | "twice the point value of a maximum scoring hit" |
| No-shoot hit, metal | minus 10 per hit | 9.4.3 | same wording as 9.4.2 |
| Procedural | minus 10 each | 10.1.2 | "each procedural penalty will be minus 10 points" |
| Extra shot / extra hit (Virginia Count, Fixed Time) | one procedural each | 9.4.5.1, 9.4.5.2 | "will each incur one procedural penalty" |
| Misses on Fixed Time / disappearing targets | no miss penalty | 9.4.4, 9.2.4.4 | "do not incur failure to shoot at or miss penalties" |
| Overtime shot (Fixed Time, static targets) | shot later than set time + 0.30 s; loses the max value of the shot (5) | 9.4.6.2 | "more than 0.30 seconds over the set time" |

"Minus 10" for miss and no-shoot is DERIVED from 2 x 5; rule 10.1.2 states the minus 10 outright for procedurals.

---

## 3. Power factor (RB 5.6, Appendix C2, Appendix D)

| Fact | Value | Rule | Source | Quote |
|---|---|---|---|---|
| Formula | bullet weight (grains) x average velocity (fps) / 1000 | Appendix C2, item 36 | https://rules.uspsa.org/uspsa/appendix/C2 | "Power Factor = bullet weight (grains) x average velocity (feet per second) / 1000" |
| Rounding | decimals are dropped, never rounded up | Appendix C2 | same | "a result of 124.9999 is not 125" |
| Sample | 8 rounds collected; 1 bullet weighed, 3 fired; average of 3 | Appendix C2 | same | "one bullet is weighed ... and three bullets are fired" |
| Retest | if short, more rounds fired, best 3 velocities averaged, up to the 7th round or a second bullet weighed | Appendix C2 | same | "average top three highest velocities" |
| Minor floor | 125, every division | Appendix D1 to D9, row 2 (D8 row 3) | https://rules.uspsa.org/uspsa/appendix/D1 etc. | "Minimum power factor for Minor 125" |
| Major floor | 165, where major exists | Appendix D1, D2, D3, D5, D6, row 1 | same | "Minimum power factor for Major 165" |
| Fails major | scored minor for the whole match, if minor is met | Appendix C2 | https://rules.uspsa.org/uspsa/appendix/C2 | "entire match scores will be recalculated as Minor" |
| Fails minor (sub-minor) | may keep shooting, no score | Appendix C2 | same | "but not for score or match recognition" |
| No chronograph at the match | declared power factor stands | 5.6.1 | https://rules.uspsa.org/uspsa/section/5.6 | "power factor declared by a competitor cannot be challenged" |
| Minimum cartridge, all USPSA | 9x19 mm case, 9 mm (.354") bullet | 5.1.2 | https://rules.uspsa.org/uspsa/section/5.1 | "minimum cartridge case dimension ... is 9x19 mm" |
| Chronograph rules | 5.6.1 to 5.6.1.4; procedure in Appendix C2; certified ammo in 5.8 and Appendix C3 | | | |

Major by division (Appendix D, rows 1, 3, 5):

| Division | Major? | Major floor | Caliber / bullet rule for major |
|---|---|---|---|
| Open (D1) | Yes | 165 | no minimum caliber for major ("No"); min bullet weight "112 grains for major power factor"; min cartridge .38 / 9x19. So 9 mm major is legal in Open |
| Limited (D2) | Yes | 165 | ".40 cal. / 10mm (0.40”) / .357 SIG" |
| Limited-10 (D3) | Yes | 165 | ".40 cal. / 10mm (0.40”) / .357 SIG" |
| Single-Stack (D5) | Yes | 165 | ".40 cal. / 10mm (0.40”) / .357 SIG" |
| Revolver (D6) | Yes | 165 | no minimum caliber for major ("No") |
| Production (D4) | No | "Not Applicable" | minor only |
| Carry Optics (D7) | No | "Not Applicable" | minor only |
| Limited Optics (D9) | No | "Not Applicable" | minor only |
| PCC (D8) | No | "125 (Minor Scoring Only)" | max velocity 1600 FPS |

Production and Carry Optics special condition: entering either one "is declaring minor power factor"; if moved to another division the competitor shoots minor (or sub-minor) for the whole match (Appendix D4 and D7 special conditions).

---

## 4. Divisions (RB Appendix D1 to D9; index at https://rules.uspsa.org/uspsa/divisions)

Current list, in rulebook order: Open, Limited, Limited-10, Production, Single-Stack, Revolver, Carry Optics, Pistol Caliber Carbine, Limited Optics. Each is at https://rules.uspsa.org/uspsa/appendix/D1 … D9.

| | Open D1 | Limited D2 | Limited-10 D3 | Production D4 | Single-Stack D5 | Revolver D6 | Carry Optics D7 | PCC D8 | Limited Optics D9 |
|---|---|---|---|---|---|---|---|---|---|
| Scoring | Major 165 / Minor 125 | 165 / 125 | 165 / 125 | Minor only, 125 | 165 / 125 | 165 / 125 | Minor only, 125 | Minor only, 125 | Minor only, 125 |
| Min caliber | .38 / 9x19 | 9x19 | 9x19 | .38 / 9x19 | .38 / 9x19 | .38 / 9x19 | 9x19 | 9mm, .357 Sig, .40 S&W, 10mm, .45 ACP only | 9x19 |
| Min caliber for major | none (112 gr min bullet) | .40 / 10mm / .357 SIG | .40 / 10mm / .357 SIG | n/a | .40 / 10mm / .357 SIG | none | n/a | n/a | n/a |
| Optics | Yes | No | Yes (see note) | No, "Notch and post type only" | No, "notch and post only" | No | REQUIRED, on the slide | Yes | REQUIRED, on the slide |
| Magazine length | 6.742" (171.25mm) | 5.561" (141.25mm), or 6.742" in single-stack guns | same as Limited | must fit the box | must fit the box | n/a | 141.25 mm (5.561") | no limit stated | 5.561", or 6.742" in single-stack guns |
| Capacity | no limit | no limit | 10 rounds per magazine after the start signal | 15 rounds per magazine after the start signal | 8 major / 10 minor per magazine | max 6 rounds fired before a reload if major, 8 if minor | no limit | no limit | no limit |
| Compensators | Yes | No | No | No | No | No | No | Yes (and muzzle brakes) | No |
| Barrel ports | Yes | No | No | No | No | No | No | n/a | No |
| Slide ports | Yes | Yes | Yes | Yes | No | n/a | Yes | n/a | Yes |
| Max weight | No | No | No | 59 oz with empty magazine inserted | 45 oz with empty magazine | No | 59 oz with optic and empty magazine | not listed | No |
| Box | No | No | No | 8 15/16" x 6" x 1 5/8" (+1/16", -0") | same box as Production | No | No ("Maximum size handgun: No") | n/a | No |
| Max distance from belt | 3 3/8" gun and mags | 3 3/8" | 3 3/8" | 2 1/8" | 2 1/8" | 3 3/8" | 2 1/8" | mags 2 1/8" | 3 3/8" |
| Holster | no restriction | no restriction | no restriction | "Suitable for everyday use", no race holsters, must cover slide to 1/2" below ejection port | same as Production | no restriction | same as Production | none (no holster) | no restriction |
| Approved gun list | No | n/a | n/a | Yes | 1911 pattern only | No | Yes | n/a | n/a |
| Lights / lasers | Yes | lights yes, lasers no | lights yes, lasers no | functional lights yes, lasers no | functional lights yes, lasers no | functional lights yes, lasers no | functional lights yes, lasers no | Yes | lights yes, lasers no |

Common to all handgun divisions: holstered gun's heel of the butt must not be below the top of the belt (RB 5.2.11, https://rules.uspsa.org/uspsa/section/5.2). Every division table has the row "Restriction on position of holster and other equipment: Yes, see 5.2.11". Belt at waist level; women may wear it at hip level (RB 5.2.3, 5.2.3.1).

Note on Limited-10 optics: Appendix D3 row 13 reads "Optical/electronic sights permitted: Yes" in both the online edition and the September 2026 PDF. This differs from older rulebooks. I found no entry for D3 in the 2026 change log, so I cannot say when it changed. Quote it as the rulebook has it.

Detail for the four divisions asked about:

Production (D4, https://rules.uspsa.org/uspsa/appendix/D4, RB pages 104 to 109)
- Action types: "Only Double Action, Double Action/Single Action, and Safe Action/Striker Fired handguns are allowed, and must be on the approved list."
- External hammer guns start hammer down / fully decocked; decocking to half-cock moves the shooter to Open.
- 15 rounds per magazine after the start signal; box 8 15/16" x 6" x 1 5/8" (227.01mm x 152.40mm x 41.28mm) with empty magazine inserted (revolvers exempt from the box); 59 oz max.
- No optics, compensators or barrel ports. Slide ports yes; slide lightening cuts allowed (21.2b). No external magwells (22.4).
- Aftermarket slides and barrels allowed (21.3). Anything not specifically authorised is prohibited.
- A model gets on the list after a manufacturer declares at least 500 made and available to the public and NROI inspects it.

Carry Optics (D7, https://rules.uspsa.org/uspsa/appendix/D7, RB pages 114 to 118)
- Optic "REQUIRED; must be attached directly to slide between rear of slide and ejection port", not to the frame.
- Magazine length max 141.25 mm (5.561"); no capacity limit; no box; 59 oz max with optic and empty magazine.
- Same action types as Production (DA, DA/SA, striker), same hammer-down rule, must be on the approved list (model on the Production list and meeting Carry Optics criteria).
- No compensators, no barrel ports, slide ports yes, no external magwells, slide racking devices prohibited.
- If the optic falls off it is an equipment malfunction, not a move to Open (RB 6.2.5.1.1).

Limited Optics (D9, https://rules.uspsa.org/uspsa/appendix/D9, RB page 121)
- Minor only (125). Optic required, slide mounted, same wording as Carry Optics.
- Magazine 5.561" (141.25mm), or 6.742" (171.25mm) in single-stack guns; no capacity limit, no weight limit, no box, no approved-gun list, no holster restriction.
- No compensators or barrel ports; slide ports yes. Distance from belt 3 3/8". The D9 table has no action-type restriction and no modifications section.

PCC (D8, https://rules.uspsa.org/uspsa/appendix/D8, RB pages 119 to 120)
- Calibers: "9mm, .357 Sig, .40 S&W, 10mm, .45 ACP". Minimum power factor "125 (Minor Scoring Only)". Maximum velocity 1600 FPS.
- No barrel length minimum (SBRs allowed if legal). Must have a stock and be fired from the shoulder; "Sig Brace and any variant thereof is not allowed".
- Optics yes, compensators/muzzle brakes yes, flash hiders yes, suppressors no, slings yes, lights/lasers yes.
- No magazine capacity limit. No side-by-side couplers; end-to-end coupling allowed. Magazines on the belt or in pockets, 2 1/8" from the belt.
- Semi-auto function only; binary triggers not allowed (also forced reset triggers, RB 5.1.12).
- A PCC that fails division requirements shoots for no score, not Open (RB 6.2.5.1).

Wrong division equipment: handgun competitors are moved to Open if available, otherwise no score (RB 6.2.5.1).

Approved gun list (Production and Carry Optics)
- Page: https://uspsa.org/productionlist (footer link "Production List" on uspsa.org).
- PDF download: https://uspsa.org/productionlist/download , titled "USPSA Production Gun List", generated on request ("Generated on 12/10/2026" when I downloaded it). Lists maker, model and weight.
- Manufacturer form: https://form.jotform.com/91419197651161 (linked from uspsa.org/rules as "Production Compliance Form for Manufacturers").

---

## 5. Classification

Source: https://clubs.uspsa.org/classification-and-activity/classification-systems/uspsa-classification-system (USPSA Club Resources site, page "USPSA Classification System"). The same text is in USPSA's public repo https://raw.githubusercontent.com/USPSA-public/Classification/main/README.md . Neither shows a "last updated" date. The classification system is not in the Competition Rules.

Class bands, "Percentage of High Hit Factor":

| Class | Band |
|---|---|
| Grand Master | 95 to 110% |
| Master | 85 to 94.9% |
| A | 75 to 84.9% |
| B | 60 to 74.9% |
| C | 40 to 59.9% |
| D | 2 to 40% |

| Fact | Value | Quote |
|---|---|---|
| Scores needed for a first classification | 4 valid scores from different classifiers | "at least four valid scores from different classifier courses" |
| Scores used, ongoing | best 6 of the most recent 8 valid scores | "best six of the most recent eight valid scores" |
| Score ceiling | 110% of the High Hit Factor, raised from 100% | "Score Ceiling Increase: From 100% to 110% of HHF" |
| When the change took effect | April 2025 system update | "Classification System update implemented in April 2025" |
| Flags retired April 2025 | B (more than 5% below current class), C (more than one class below, other division), D (duplicates), G (under 2% of HHF) | "Removal of B, C, and G flags" (D is in the retired table) |
| Same classifier, same day | attempts averaged (S flag) | "averaged into a single score" |
| Same classifier, different days | only the most recent counts (M flag); before, the best one counted | "only the most recent attempt will count" |
| Score far above class | more than 20% above current class is not used (A flag) | "more than 20% above current class" |
| Other active flags | E (outside the window), F (two lowest of those considered), I, X, Y (used in current average), P, Q, N | |
| High Hit Factor method | Weibull distribution; 97th percentile of scores set to 90% of HHF | "97th percentile of all scores is set to represent 90%" |
| Moving up | automatic when the current average lands in a higher band | "the member is moved to that class" |
| Moving down | never automatic; needs a request via https://uspsa.org/reclassification | "will not automatically be reduced in class" |
| Cross-division floor | no more than one class below the member's highest class in any division | "cannot be more than one class lower" |
| Run schedule | weekly, Tuesday night | "Each Tuesday night" |
| Reshoots | one per classifier stage, per division, per match; first score counts for the match | "limited to one reshoot per classifier stage" |
| Major matches as classifier scores | Level II/III, division needs 3 GMs each at 90% or more and 10 competitors | "at least three Grand Masters" |
| Major match bump | finishing 5% or more above current class ceiling promotes (not to GM); 95% or more at a national championship gives GM | "5% or higher than his or her current class ceiling" |

First-class "best 4 of 6": the official page is inconsistent.
- Body text says that with more than four scores on file "the best six of the most recent eight valid scores will be used" and that scores beyond the most recent eight "are not used for the initial classification".
- The flowchart on the same page says, for a first classification, "Use initial 4 or best 4 of most recent 6", and flag E says "most recent eight (six for initial classifications)".
- The update summary says the window "Remains unchanged (minimum of 4, best 6 out of recent 8)".
- So "best 4 of most recent 6" for the first classification appears only in the diagram and the E flag. Treat it as NOT CONFIRMED in plain rule text; if the site states it, cite the diagram.

Lead, not confirmed: a web search surfaced a July 2026 USPSA Board agenda (https://storage.uspsa.org/agenda/USPSA_Board_of_Directors_Meeting___July_2026_Agenda.pdf) said to propose three concurrent classification percentages per competitor. I did not open it and found nothing on the official classification page about it.

Member lookup: https://uspsa.org/classifier-lookup ("Classification Records" footer link).

---

## 6. Scoring methods (RB 9.2, https://rules.uspsa.org/uspsa/section/9.2 , RB pages 53 to 54)

All three still exist. RB 9.2.1: the Written Stage Briefing "must specify one of the following scoring methods".

| Method | Rule | Definition (quote) | Notes |
|---|---|---|---|
| Comstock | 9.2.2 | "Unlimited time stops on the last shot, unlimited number of shots to be fired" | hit factor scoring |
| Virginia Count | 9.2.3 | "limited number of shots to be fired" | hit factor scoring; cardboard targets only; only for Standard Exercises, Classifiers, Speed Shoots, Medium or Short Courses (9.2.3.2); extra shots and extra hits cost a procedural each (9.4.5) |
| Fixed Time | 9.2.4 | "Limited time, limited number of shots to be fired" | not factored: ranked by net points (9.2.4.1); cardboard only (9.2.4.2); same course types as Virginia Count (9.2.4.3); no miss or failure-to-shoot-at penalties (9.2.4.4) |

Hit factor (9.2.2.1 and 9.2.3.1): points from the highest-value stipulated hits, minus penalties, "divided by the total time (recorded to two decimal places)". So hit factor = (points minus penalties) / time in seconds.

Stage points (9.2.2.1): "awarding the competitor with the highest hit factor the maximum points available for the course of fire, with all other competitors ranked relatively below the stage winner".
- The rulebook does not print the formula. Stage points = (your HF / highest HF in your division) x stage maximum points is the standard reading of "ranked relatively", and matches "within the relevant Division" in 9.2.5. Mark it as DERIVED from 9.2.2.1, not quoted.
- Stage results rank competitors within the Division by stage points "calculated to 4 decimal places" (9.2.5).
- Match results rank by "the combined total of individual stage points" within the Division, 4 decimal places (9.2.6).
- Match percent (your total / division winner's total x 100) is not defined anywhere in the Competition Rules pages I read. NOT CONFIRMED from an official source.
- Divisions are scored "separately and independently" (RB 6.2.1).

---

## 7. IPSC vs USPSA

| Fact | Status | Source | Proof |
|---|---|---|---|
| USPSA is the IPSC region for the United States | Confirmed | https://www.ipsc.org/regions/ | entry "IPSC United States - USA" links to https://uspsa.org/ |
| USPSA's legal name ties it to IPSC | Confirmed | USPSA rules PDF title page | "Copyright 2026 by USPSA/IPSC, Inc." |
| USPSA allows both target shapes; IPSC target is the octagon, USPSA target has the head | Confirmed (USPSA side) | RB 4.2.1 and Appendix B1 | "USPSA and IPSC targets (see Appendix B1)" |
| IPSC target size as printed by USPSA | 45.0 x 57.0 cm (17.72 x 22.44 in) | RB Appendix B1 figure | figure dimensions |
| USPSA target size | 45.0 x 75.0 cm (17.72 x 29.53 in) | RB Appendix B1 figure | figure dimensions |
| IPSC handgun divisions | Open, Standard, Classic, Production, Production Optics, Revolver, Optics | https://www.ipsc.org/ipsc-rules/rules-faqs/ (site menu "Handgun Discipline") | menu entries "Handgun – Open Division" etc. |
| USPSA handgun divisions | Open, Limited, Limited-10, Production, Single-Stack, Revolver, Carry Optics, Limited Optics (plus PCC as a division in the same rulebook) | https://rules.uspsa.org/uspsa/divisions | division list |
| IPSC PCC | a separate discipline with Optics and Iron divisions, not a handgun division | ipsc.org menu | "PCC – Optics Division", "PCC – Iron Division" |
| IPSC Open power factor | Major 160, Minor 125; min bullet 120 grain for major; magazine 170 mm | https://www.ipsc.org/handgun-open-division/ | "Minimum power factor for Major 160" |
| IPSC Standard power factor | Major 170, Minor 125; major needs 10 mm (0.40") (.357 SIG concession to 31 Dec 2029); box 225 x 150 x 45 mm | https://www.ipsc.org/handgun-standard-division/ | "Minimum power factor for Major 170" |
| IPSC Production | Minor only, 125; trigger pull 2.27 kg (5 lbs) first shot or 1.36 kg (3 lbs) every shot; barrel max 127 mm; no optics | https://www.ipsc.org/handgun-production-division/ | "Minimum power factor for Major Not applicable" |
| USPSA power factor | Major 165 (all major divisions, Open included), Minor 125 | RB Appendix D | see section 3 |
| USPSA Open bullet minimum vs IPSC | USPSA 112 grains for major; IPSC 120 grain for major | RB Appendix D1; ipsc.org Open page | rows "Minimum bullet weight" |
| IPSC rulebook edition | Handgun rules "January 2026" edition; Rule Books page "Updated: December 31, 2025" | https://www.ipsc.org/ipsc-rules/rule-books/ | translations are headed "Handgun January 2026" |

Not confirmed on the IPSC side (see list below): major floors for IPSC Classic and Revolver, details of Production Optics and Optics divisions, IPSC zone points, IPSC classification.

ipsc.org blocks automated fetches (HTTP 403); the IPSC pages above were read in a normal browser.

---

## Could not confirm

1. First classification "best 4 of most recent 6": only in a flowchart and the E-flag text on the official classification page; the body text says best 6 of most recent 8 with a minimum of 4. No plain rule statement found.
2. Whether a newer classification change (after April 2025) is in force. A July 2026 Board agenda turned up in search; not opened, not reflected on the official classification page.
3. Stage points formula and match percent: the rulebook says the top hit factor gets the stage's maximum points and others are "ranked relatively"; it prints no formula and does not define match percent.
4. Whether the 45 x 75 cm (17.72 x 29.53 in) target size includes the 0.5 cm (.20 in) non-scoring border. The drawing suggests it is the outside size; the text does not say.
5. Two C-zone details on the USPSA target have no printed dimension and were read from the drawing: the diagonal from the head corner to the C side line, and the height where the lower C diagonal starts (level with the bottom of the lower A zone, y = 48 cm).
6. IPSC target zone coordinates: all printed dimensions are listed in 2.5 but not resolved to corners. Half-size IPSC target and IPSC popper figures not transcribed.
7. Popper figure units: no unit label on the figures; inches assumed from the "+/- 1/4 inch" tolerance line.
8. Limited-10 optics: the current rulebook says "Yes" (online and PDF). I found no change-log entry explaining when this changed, so I could not confirm the history, only the current text.
9. IPSC: English Handgun rulebook PDF (January 2026) not opened, so not checked: IPSC zone points and penalties, IPSC Classic / Revolver / Production Optics / Optics division numbers, exact edition wording. The older combined rulebook PDF I downloaded (Jan 2024) could not be text-extracted on this machine (no PDF tools installed).
10. "Classic target", "metric target", "mini target": these names do not appear in the USPSA rulebook, which says "IPSC Target", "USPSA Target" and "half-sized". Use of the informal names is not confirmed by an official page.
11. uspsa.org classification landing page (https://uspsa.org/classification) was not opened; the classification facts come from clubs.uspsa.org and USPSA's public GitHub README.
12. Rule pages not read in full: 5.2 holster rules beyond 5.2.3, 5.2.5 and 5.2.11; 10.2 list of procedural examples; Appendix A1/A2/C3.

# Fact sources for the guides and tools

Every rule number, dimension, threshold, peak time and class band on the
guides (`/guides/*`), the calculators (`/tools/*`), the printables
(`public/printables/*.pdf`) and `llms-full.txt` comes from the sources below.
Checked 2026-12-10. The full research notes, with a short quote for each fact,
are in `docs/seo/facts/`.

When a rulebook changes: update `content/rules.ts` and `lib/diagrams.ts`, the
guide copy in `content/guides.ts` and `app/guides/*`, re-run
`node scripts/printables.ts`, and bump `updated` on the pages that changed.

## Sources and editions

| Topic | Source | Edition / date | URL |
|---|---|---|---|
| USPSA rules (targets, scoring, power factor, divisions) | USPSA Competition Rules | Edition 2026-09, effective 2026-09-01 | https://rules.uspsa.org/uspsa (PDF: https://storage.uspsa.org/rules/current/USPSA-Competition-Rules.pdf) |
| USPSA target dimensions, zone points | Appendix B1 | 2026-09 | https://rules.uspsa.org/uspsa/appendix/B1 |
| USPSA poppers, plates | Appendix B2, B3 | 2026-09 | https://rules.uspsa.org/uspsa/appendix/B2 , /B3 |
| USPSA power factor | Appendix C2; D1–D9 | 2026-09 | https://rules.uspsa.org/uspsa/appendix/C2 |
| USPSA divisions | Appendix D1–D9 | 2026-09 | https://rules.uspsa.org/uspsa/divisions |
| USPSA scoring, stage points | Section 9.2, 9.4, 10.1 | 2026-09 | https://rules.uspsa.org/uspsa/section/9.2 |
| USPSA approved gun list | USPSA Production Gun List | generated on request | https://uspsa.org/productionlist |
| USPSA classification | USPSA Classification System (Club Resources) | April 2025 update | https://clubs.uspsa.org/classification-and-activity/classification-systems/uspsa-classification-system |
| IPSC division power factors | ipsc.org division pages | Handgun rules January 2026 | https://www.ipsc.org/handgun-open-division/ , /handgun-standard-division/ , /handgun-production-division/ |
| IDPA rules (target, scoring, divisions, holsters, cover) | IDPA Rulebook | 2026.2, amended 2026-01-10 | https://idpa.com/documents/1/download |
| IDPA division equipment (weights, boxes, CO) | Equipment Appendices | 2026.2, 2026-01-14 | https://idpa.com/documents/4/download |
| IDPA classes, promotions, DM | Match Administration Rules | ver 2026, amended 2026-01-01 | https://idpa.com/documents/8/download |
| IDPA 5x5 classifier | 5x5 Classifier sheet | © 2020 | https://idpa.com/documents/6/download |
| IDPA class times | Classifier brackets | 5x5 eff. 2020-01-01; standard eff. 2018-12-01 | https://idpa.com/resources |
| Steel Challenge rules, stages, divisions | SCSA rulebook | Edition 2026-09, effective 2026-09-01 | https://rules.uspsa.org/scsa |
| Steel Challenge peak times, classification method, bands | scsa.org classification page | read 2026-12-10 (table carries no date) | https://scsa.org/classification |
| PractiScore how-to | practiscore.com search index, club tutorials | read 2026-12-10 | see `docs/seo/facts/facts-practiscore-cleaning.md` |
| Cleaning intervals | Glock, SIG Sauer, CZ, S&W, Ruger, Springfield owner's manuals; NRA publications | read 2026-12-10 | see `docs/seo/facts/facts-practiscore-cleaning.md` |
| Competitor apps | App Store / Google Play listings and official sites | read 2026-12-10 | see `docs/seo/facts/facts-competitors.md` |

## Facts per page

| Page | Facts | Source |
|---|---|---|
| /guides/uspsa-target-dimensions | 45 × 75 cm (17.72" × 29.53"); head 15 × 15; head A 10 × 5, inset 2.5; shoulder cut 5 × 5; lower A 15 × 28, 5 below shoulder line; C 30 wide; D strip 7.5; body 45 to taper; border 0.5 cm (.20"); A 5/5, C 4/3, D 2/1; B scores as C; line hits score higher; steel 5; −10 miss/NS/procedural; IPSC target 45 × 57 cm; half-size 22.5 × 37.5 cm; popper 12" circle ≈42" tall, mini 8" / 28"; plates round 8–12", square 6–12" | USPSA rules 2026-09, Appendix B1–B3, 9.4, 10.1.2 |
| /guides/idpa-target-dimensions | 18 1/8" × 30 3/4"; scoring 17 3/8" × 30"; 3/8" border; head 6" × 6"; 4" -0 circle 1" in; 8" body -0; -1 12" wide, 10" sides, 5" bevel, 6" bottom; shoulder bevel 2" × 3"; sides 16"; bottom bevel 5"; -0/-1/-3, miss 5 down, 1 s per point; HNT 5 s; poppers ≥ 24" × 8"; plates ≥ 6"; steel ≥ 10 yd | IDPA Rulebook 2026.2, p. 20, 4.10–4.12, 2.14 |
| /guides/idpa-divisions-and-classes, /tools/power-factor-calculator (IDPA) | 8 divisions; capacities SSP 15, ESP/CCP/CO 10, CDP/BUG-S 8, REV 6, BUG-R 5, PCC 30; weights; boxes; PF floors 125/125/165/105/125/105/155/105/135; CO optic on slide, 45 oz; classes NV–DM; bumps 10/20/30; DM at Tier 5; class doesn't drop; 5x5 = 25 rounds, 4 strings, 10 yd; 18-round string limit; holster positions; AIWB IWB only | IDPA Rulebook 2026.2 (8.1.3, 8.3.4, 8.5, 6.5.11, 3.4, 3.5, 2.6); Equipment Appendices 2026.2; Match Admin M-18; 5x5 sheet; idpa.com/resources |
| /guides/uspsa-divisions, /tools/power-factor-calculator (USPSA) | 9 divisions; minor 125 all; major 165 in Open, Limited, L10, SS, Revolver; .40/10mm/.357 SIG for major in LTD/L10/SS; Open 112 gr; mag lengths 171.25 / 141.25 mm; L10 10 rounds; Production 15 rounds, box 8 15/16" × 6" × 1 5/8", 59 oz; SS 8/10 rounds, 45 oz; Revolver 6/8; CO 59 oz, slide optic, approved list; LO slide optic, no list/weight/box; PCC calibers, 1600 fps; PF truncated; chrono procedure; failing major → minor; under 125 → no score | USPSA rules 2026-09, Appendix C2, D1–D9 |
| /guides/practiscore-results | Hit factor = (points − penalties) ÷ time; top HF gets stage max, others ranked relatively; ranking within division to 4 decimals; match by total stage points; IDPA final time formula | USPSA rules 9.2.2.1, 9.2.5, 9.2.6; IDPA Rulebook 2026.2 ch. 4–5 |
| /guides/steel-challenge, /tools/steel-challenge-calculator, chart PDF | 8 stages SC-101–108, names; 5 strings best 4, Outer Limits 4 best 3; 5 plates, stop last; +3 s miss; 30 s cap; 16 divisions; start positions; no PF; peak times (16 × 8); % = Σ peaks ÷ Σ best times; min 4 stages; GM 95, M 85, A 75, B 60, C 40, D 0; class never drops; range commands | SCSA rulebook 2026-09 (Appendix A4, B, D; 2, 5, 8, 9); scsa.org/classification |
| /tools/uspsa-classification-calculator, USPSA chart PDF | bands; best 6 of 8; min 4; 110% cap; class never drops automatically; first class best 4 of 6 (flowchart and E flag only) | USPSA Classification System page |
| /guides/idpa-vs-uspsa | Both columns above; USPSA is the IPSC US region; IPSC Open major 160, Standard 170, minor 125; IPSC divisions | ipsc.org regions and division pages; sources above |
| /guides/how-often-to-clean-your-gun | Glock after each firing, idle yearly (manual) / monthly (US site); SIG P320 daily or ≥ every 500 rounds; CZ each use, yearly–monthly idle; S&W, Ruger, Springfield triggers; NRA 3,000–5,000 spring cycles; NRA carry-gun advice | Maker manuals and NRA articles (URLs in facts file) |
| /guides/best-shooting-log-apps, /guides/match-results-apps | Platforms, US prices, last-update dates, stated features | Store listings and official sites, 2026-12-10 |

## Left out (could not confirm)

- IDPA target: bottom-edge width and shoulder width at the neckline are drawn but not dimensioned; the diagram draws them as the rulebook figure does and does not label them. Exact position of the body -0 circle is drawn, not numbered.
- USPSA target: the two short C-zone diagonals have no dimension of their own (drawn as in the figure). Whether 45 × 75 cm includes the border is not stated in words.
- USPSA stage-points formula and match percent: the rulebook says only "ranked relatively"; the page states the standard proportional reading and says percent is PractiScore's display.
- USPSA first classification "best 4 of 6": appears only in the official flowchart and E-flag text.
- Steel Challenge peak-time table: no effective date published; shown as "as published on scsa.org, December 10, 2026". No 100% cap or rounding rule is published.
- PractiScore screen labels: practiscore.com blocks automated readers; labels come from search-index copies and club tutorials, so the guide describes views in general terms. A date or distance filter for match search is not claimed.
- Recoil-spring round counts from SIG or Springfield (forum figures only), and any competition round count between cleanings.
- IPSC zone points and the Classic, Revolver and Optics division numbers.

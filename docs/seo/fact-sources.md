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
| Eye dominance | Cleveland Clinic; American Academy of Ophthalmology; NRA Shooting Illustrated; NRA Family | read 2026-12-15 | https://my.clevelandclinic.org/health/articles/dominant-eye , https://www.aao.org/eye-health/anatomy/eye-dominance , https://www.shootingillustrated.com/content/dealing-with-cross-eye-dominance/ , https://www.nrafamily.org/content/shotgun-skills-are-you-cross-dominant/ |
| Trigger actions | Beretta, SIG Sauer, CZ product pages; Glock Safe Action page; NRA Family; American Rifleman | read 2026-12-15 | https://www.beretta.com/en-us/product/92fs-FA0043 , https://www.czfirearms.com/news/safety-or-decocker , https://us.glock.com/en/about/technology/safe-action-system , https://www.nrafamily.org/content/modern-semi-automatic-pistol-triggers-how-they-work/ , https://www.americanrifleman.org/content/rifleman-q-a-double-action-single-action-da-sa-dao-striker-fired/ |
| California FSC | DOJ FSC Study Guide; DOJ FSC Manual; DOJ FSC FAQ; CalMatters on SB 948 | guide 2025 (June 2025 revision), manual June 2025, rest read 2026-12-18 | https://oag.ca.gov/system/files/media/fsc-study-guide.pdf , https://oag.ca.gov/firearms/hscfaqs , https://calmatters.org/justice/2026/09/new-gun-laws-safety-class/ |

## Facts per page

| Page | Facts | Source |
|---|---|---|
| /guides/uspsa-target-dimensions | 45 × 75 cm (17.72" × 29.53"); head 15 × 15; head A 10 × 5, inset 2.5; shoulder cut 5 × 5; lower A 15 × 28, 5 below shoulder line; C 30 wide × 45 tall (shoulder line to its bottom edge, same 45 as the body); D strip 7.5; body 45 to taper; border 0.5 cm (.20"); A 5/5, C 4/3, D 2/1; B scores as C; line hits score higher; steel 5; −10 miss/NS/procedural; IPSC target 45 × 57 cm; half-size 22.5 × 37.5 cm; popper 12" circle ≈42" tall, mini 8" / 28"; plates round 8–12", square 6–12" | USPSA rules 2026-09, Appendix B1–B3, 9.4, 10.1.2 |
| /guides/idpa-target-dimensions | 18 1/8" × 30 3/4"; scoring 17 3/8" × 30"; 3/8" border; head 6" × 6"; 4" -0 circle 1" in; 8" body -0; -1 12" wide, 10" sides, 5" bevel, 6" bottom; shoulder bevel 2" × 3"; sides 16"; bottom bevel 5"; -0/-1/-3, miss 5 down, 1 s per point; HNT 5 s; poppers ≥ 24" × 8"; plates ≥ 6"; steel ≥ 10 yd | IDPA Rulebook 2026.2, p. 20, 4.10–4.12, 2.14 |
| /guides/rifle-zero-target, 25-yard PDF | 25-yd offsets: 50-yd zero 1.2" low, 100 1.6", 200 1.4"; at 100/200 yd: 50 zero +1.6/+1.1, 100 zero 0/−2.1, 200 zero +1.1/0 (5.56, 55 and 62 gr, 16" barrel, sight 2.5–3" over bore). **36-yd row is our own calculation** (point-mass, G1; 55 gr and 62 gr, 2900–3240 fps, sight 2.6"): 0.7" low at 25, 3.2–3.4" high at 100, 3.7–5.1" high at 200; the same model matches the published rows within 0.1" at 25 yd and 0.5" at 200. Clicks = 100 ÷ (1.047 × yards × MOA) | https://www.shootingillustrated.com/content/zero-distance-for-a-home-defense-ar-15/ |
| /guides/silhouette-target, PDFs | Our own outline, 15" × 26", 8" and 4" circles. B-29 sheet 11.5" × 22" from retailers; its ring sizes aren't on the page (sources conflict). Others: each target's own row | https://palmettostatearmory.com/action-target-law-enforcement-11-5-x-22-silhouette-b-29-qualification-target-black-100-box-b-29-100.html ; https://www.pyramydair.com/product/action-target-inc-qualification-silhouette-target?a=27825 |
| /guides/fun-shooting-targets, PDFs | Our own drawings (fal.ai GPT Image 2.5 flare, sources in assets/print/fun) and games. No figures to check | none |
| /guides/b8-target, PDF | X 1.695", 10 3.36", 9 5.54", 8 8.00", 7 11.00", 6 14.80", 5 19.68"; black = 9 and 10 rings; 25 yd; repair center about 10.5" square; 5x5, The Test, Super Test | NRA Precision Pistol Rules 4.7, 4.8 (pistol-book.pdf, read 2026-12-18); https://www.shootingillustrated.com/content/drills-for-the-b-8-target/ |
| /guides/b27-target, PDFs | 24" × 45" sheet, B-27E about 22.5" × 35" (makers). **Ring sizes are not from the NRA**: one forum measurement (55×78, 100×150, 200×300, 300×450, 400×600 mm) repeated by others; the page says "measured". The silhouette outline is a sketch. Measure a real one and correct `b27Rings` if they differ | National Target; https://gogunzee.com/blogs/range-manual/shooting-target-dimensions-chart ; https://www.targettalk.org/viewtopic.php?t=33319 |
| /guides/fbi-q-target, PDFs | Bottle 12" × 26"; head 6" × 6", 6" taper, 14" body; sheet about 23" × 35". Makers differ by up to an inch; a forum measurement gives a 5" neck. No FBI document read | https://alcotarget.com/fbi-qit-03-shooting-target/ ; GunZee chart above |
| Printing, both big targets | Letter sheets with a 0.25" side and 0.5" top margin leave 8" × 10" a sheet, so two across by three down is 16" × 30"; FedEx Office prints 24" × 36". No print-shop price is on the page: none could be confirmed | https://www.office.fedex.com/default/architecture-construction-engineering.html |
| /guides/zero-a-pistol-red-dot, PDF | 1 MOA = 1.047" at 100 yd, so 0.10/0.16/0.26" a click at 10/15/25 yd (our arithmetic); RMR 1 MOA, RMRcc 3 MOA; zero distance test (25, 12, 5 yd) | Trijicon RMR specification sheet; https://www.shootingillustrated.com/content/best-distance-to-zero-a-pistol-mounted-red-dot/ ; https://gundigest.com/gear-ammo/optics/mathsplaining-the-ccw-red-dot |
| /guides/idpa-divisions-and-classes, /tools/power-factor-calculator (IDPA) | 8 divisions; capacities SSP 15, ESP/CCP/CO 10, CDP/BUG-S 8, REV 6, BUG-R 5, PCC 30; weights; boxes; PF floors 125/125/165/105/125/105/155/105/135; CO optic on slide, 45 oz; classes NV–DM; bumps 10/20/30; DM at Tier 5; class doesn't drop; 5x5 = 25 rounds, 4 strings, 10 yd; 18-round string limit; holster positions; AIWB IWB only | IDPA Rulebook 2026.2 (8.1.3, 8.3.4, 8.5, 6.5.11, 3.4, 3.5, 2.6); Equipment Appendices 2026.2; Match Admin M-18; 5x5 sheet; idpa.com/resources |
| /guides/uspsa-divisions, /tools/power-factor-calculator (USPSA) | 9 divisions; minor 125 all; major 165 in Open, Limited, L10, SS, Revolver; .40/10mm/.357 SIG for major in LTD/L10/SS; Open 112 gr; mag lengths 171.25 / 141.25 mm; L10 10 rounds; Production 15 rounds, box 8 15/16" × 6" × 1 5/8", 59 oz; SS 8/10 rounds, 45 oz; Revolver 6/8; CO 59 oz, slide optic, approved list; LO slide optic, no list/weight/box; PCC calibers, 1600 fps; PF truncated; chrono procedure; failing major → minor; under 125 → no score | USPSA rules 2026-09, Appendix C2, D1–D9 |
| /guides/practiscore-results | Hit factor = (points − penalties) ÷ time; top HF gets stage max, others ranked relatively; ranking within division to 4 decimals; match by total stage points; IDPA final time formula | USPSA rules 9.2.2.1, 9.2.5, 9.2.6; IDPA Rulebook 2026.2 ch. 4–5 |
| /guides/steel-challenge, /tools/steel-challenge-calculator, chart PDF | 8 stages SC-101–108, names; 5 strings best 4, Outer Limits 4 best 3; 5 plates, stop last; +3 s miss; 30 s cap; 16 divisions; start positions; no PF; peak times (16 × 8); % = Σ peaks ÷ Σ best times; min 4 stages; GM 95, M 85, A 75, B 60, C 40, D 0; class never drops; range commands | SCSA rulebook 2026-09 (Appendix A4, B, D; 2, 5, 8, 9); scsa.org/classification |
| /tools/uspsa-classification-calculator, USPSA chart PDF | bands; best 6 of 8; min 4; 110% cap; class never drops automatically; first class best 4 of 6 (flowchart and E flag only) | USPSA Classification System page |
| /guides/uspsa-classification | Bands; percent = HF ÷ HHF; 110% cap; first class min 4, best 4 of 6, then best 6 of 8; weekly Tuesday run; one-class rule across divisions; S, M, F, A, N flags; one reshoot, averaged; never drops on its own; major match rules (3 GMs at 90%, 10 shooters, 5% bump, 95% at nationals); 68 standard classifiers, 26-01 to 26-05 official | uspsa.org/classification/about and /classifiers, uspsa.org/announcement/1060 (Oct 14, 2026), all read 2026-12-18. July 2026 board agenda item on major matches: proposal only, vote not confirmed (minutes need a member login). Re-check monthly |
| /guides/idpa-vs-uspsa | Both columns above; USPSA is the IPSC US region; IPSC Open major 160, Standard 170, minor 125; IPSC divisions | ipsc.org regions and division pages; sources above |
| /guides/how-often-to-clean-your-gun | Glock after each firing, idle yearly (manual) / monthly (US site); SIG P320 daily or ≥ every 500 rounds; CZ each use, yearly–monthly idle; S&W, Ruger, Springfield triggers; NRA 3,000–5,000 spring cycles; NRA carry-gun advice | Maker manuals and NRA articles (URLs in facts file) |
| /guides/dominant-eye | About 2 in 3 right-eye dominant (Cleveland Clinic: ~30% left, just under 7% none); cross-dominance; triangle (Miles/Porta) and pointing tests, 2–3 times each; handgun: keep strong hand, bring sights to the dominant eye; rifle/shotgun: dominant-eye shoulder or block the eye (tape on that lens); see an eye doctor if tests differ | Eye dominance sources above |
| /guides/single-action-vs-double-action | SA releases a cocked hammer, short light pull (1911, SA revolvers); DA cocks and releases, long heavier pull; DAO; DA revolvers can be thumb-cocked; DA/SA first shot DA then SA, decocker (Beretta 92, SIG P226, CZ 75); striker-fired (Glock) partly cocked by the slide; no pull weights; USPSA Production/CO action types repeat /guides/uspsa-divisions | Trigger action sources above; USPSA rules 2026-09, Appendix D |
| /tools/fsc-practice-test, /guides/california-firearm-safety-certificate | 30 questions (10 T/F, 20 MC), 23 to pass; $25 for two tries, 24 h between; 18+ to test, 21 to buy in general; 5 years; $5 replacement; 10-day wait; exemptions; each question's guide page is in `content/fsc.ts`. Recheck when DOJ revises the guide, on 2027-01-01 and before 2029 (SB 948 class of 4+ hours; the start year is from CalMatters, not the bill text) | DOJ study guide, manual and FAQ; CalMatters |
| /guides/best-shooting-log-apps, /guides/match-results-apps | Platforms, US prices, last-update dates, stated features | Store listings and official sites, 2026-12-10 |

## Drills (/drills/*), checked 2026-12-10

Raw notes with quotes: `docs/seo/facts/facts-drills.md`. Drills have no
rulebook; each fact is from the originator's own page or published account,
or two reputable sources that agree.

| Page | Facts | Source |
|---|---|---|
| /drills/bill-drill | 6 rounds, 7 yd, from the holster, one IPSC/USPSA target, A zone only; ~2 s most-quoted goal; 3 s reasonable goal; credited to Bill Wilson (some say Bill Jordan or Bill Rogers); start hands at sides or surrender (sources differ) | https://pistol-training.com/drills/bill-drill ; https://www.shootingillustrated.com/content/the-bill-drill-a-history-and-how-to/ ; https://www.outdoorlife.com/guns/how-to-shoot-the-bill-drill/ ; https://ssusa.org/content/why-you-need-to-learn-the-bill-drill |
| /drills/mozambique-drill | 2 body + 1 head; Mike Rousseau, Mozambican War of Independence (1964–74), Lourenço Marques airport; told Jeff Cooper, who named and taught it (Gunsite); "failure drill" from LAPD SWAT c. 1980; 8" body zone, ~4" head triangle; pause and assess before the head shot, not "bam-bam-bam"; no official distance or par | https://www.shootingillustrated.com/content/the-mozambique-drill-a-history-and-how-to ; https://www.americanrifleman.org/articles/2015/9/1/the-failure-drill ; https://www.americanrifleman.org/content/failure-drill-a-proven-strategy-to-stop-an-attacker |
| /drills/el-presidente, setup PDF | Jeff Cooper; 3 targets 1 yd apart at 10 yd; back to targets, hands above shoulders; turn, draw, 2 each, reload, 2 each = 12; par 10 s all A; 12 s revolver; built to test a Latin American president's bodyguards | https://pistol-training.com/drills/el-presidente ; https://www.shootingillustrated.com/articles/2017/3/24/skills-check-el-presidente-drill ; https://www.handgunsmag.com/editorial/the-lengendary-el-presidente-shooting-drill/138137 |
| /drills/dot-torture, target PDF | 50 rounds, ten 2" dots, start 3 yd, no time limit, pass 50/50; stage list (5/5/8/5/16/5/6); David Blinder's drill, Todd Louis Green's target; TDA version by Sean Leffler; geometry: Letter page, 2.00" dots, 1/12" outline, dot centres (4.25, 1.556), rows at 4.00/6.50/9.00, columns 1.30/4.25/7.20 in | https://pistol-training.com/drills/dot-torture ; https://pistol-training.com/drill-of-the-week-dot-torture/ ; target PDF https://pistol-training.com/wp-content/uploads/2008/04/dot-torture-target.pdf (geometry read from its drawing commands) |
| /drills (Blake) | Ben Stoeger, *Skills and Drills*; 3 targets 1 yd apart at 7 yd; draw, 2 each = 6; goal 2.0 s; named for Blake Miguez, not invented by him; don't shoot past ~15 yd | https://www.benstoeger.com/live-fire-drill-blake-drill |
| /drills (5x5) | Gila Hayes, *Personal Defense for Women*; 5 shots, 5" circle, 5 yd, 5 s; Claude Werner's 5-in-a-row (25 rounds) | https://www.shootingillustrated.com/content/defining-competency-the-5x5-drill/ ; https://www.activeresponsetraining.net/the-5-x-5-shooting-drill-and-some-thoughts-on-training |
| /drills (doubles) | No single published standard, so none given | https://athlonoutdoors.com/article/doubles-drill/ (the one account found) |
| App hand-off | ZeroPoint 1.5 ships Dot Torture, 5x5, Bill Drill, El Presidente and Failure to Stop (Mozambique) as built-in drills with personal bests; the shot timer is not released and is not mentioned | rangeai `lib/data/providers/drills_provider.dart` and `personal_bests_section.dart` at release commit 4684b27e |

## Carry tests (/drills/*-shooting-test), checked 2026-12-18

| State | Facts | Source read |
|---|---|---|
| New Jersey | CCARE: 50 rounds, 10 each (two 5-round strings) at 3, 5, 7, 10, 15 yd, drawn from a secured, concealed holster; FBI Q; untimed; 40 inside the silhouette border (80%); safe handling judged too | CCARE Protocol, 2023-09-15 (bellevillenj.org copy; the nj.gov PDF is a 404). One pass covers two permits in a row: State Police permit instructions, 2025 (Morristown and Little Egg Harbor copies). Two-year permit, three training parts: P.L. 2022 c.131 |
| Illinois | Minimum 30 rounds, 10 each at 5, 7, 10 yd; B-27; 70%; 16-hour class; 3-hour renewal with the same live fire; 5-year license | 430 ILCS 66/75 (2023 printout, naarb.org; ilga.gov refused), 20 Ill. Adm. Code 1231.10, .40, .60 (Cornell). Black silhouette and line breaks count: ispfsb.com FAQ, read live |
| Tennessee, enhanced permit | 50 rounds: 20 at 3 yd, 20 at 5, 10 at 7; B-29; 2 points from the 7 ring in, 1 elsewhere on the silhouette; 70 of 100; a second 50 rounds allowed | Rule 1340-02-03-.05, effective 2025-04-03 (Cornell) |
| Missouri | 20 rounds at 7 yd; B-27 or equivalent; 15 in the silhouette | RSMo 571.111 (revisor.mo.gov) |
| Nebraska | 30 rounds: 6 at 3 ft, 12 at 9 ft, 6 at 15 ft, 6 at 21 ft; FBI Q; no time limit; some concealed draws; 70%; three tries | 272 NAC 21-024 (Cornell) |
| Arkansas, enhanced license | 50 rounds: 20 at 3 yd, 20 at 7, 10 at 15; B-27, 7 ring; timed; from the ready; 35 hits; three tries | ASP CHCL rule 13 (Cornell) |
| Others named | Texas 70%, three tries in 12 months (37 TAC 6.14); Michigan 3 range hours and 30 rounds (MCL 28.425j); Minnesota a shooting qualification, course not set (624.714); Ohio 2 hours range time and live fire (ORC 2923.125); Florida live fire seen by the instructor (790.06) | each state's code |

### Carry tests: left out (could not confirm)

- New Jersey: how many tries you get; whether each carried gun needs a score (an older rule, N.J.A.C. 13:54-2.4, suggests it; the page says to ask).
- Illinois: how many tries. Whether HB 3739 (sent to the governor December 2026) changes who can apply; the page doesn't say who can.
- Texas's course of fire: the DPS PDF couldn't be read. Kansas: 18 of 25 hits, distance not in the rule. Louisiana: the January 2026 version is unread.

### Drills: left out (could not confirm)

- Bill Wilson's own par time (2.0 s appears only second-hand); when and why the Bill Drill was made.
- Mozambique: any distance or par time (none is published); the claim that the USMC officially named it "Failure to Stop" (the page lists "failure to stop" only as another name in use).
- El Presidente: original spacing and distance (1 yd/10 yd vs 1 m/10 m; the page gives the modern setup and notes the other); the American Handgunner 1979 first-publication citation; Cooper's 5/2-point scoring with ±5 points per second (one source only); any hit-factor scoring; the claim that the name came from IPSC adopting it.
- Dot Torture: whether dot 1 starts with a draw (sheet: slow fire; drill page: draw); the page follows the sheet and notes the difference. Whether a line-touching hit counts.
- 5x5: the low-ready start and holster variant (one source).
- Blake Drill: who actually devised it.
- Doubles: any distance, round count or par.

## Left out (could not confirm)

- IDPA target: bottom-edge width and shoulder width at the neckline are drawn but not dimensioned; the diagram draws them as the rulebook figure does and does not label them. Exact position of the body -0 circle is drawn, not numbered.
- USPSA target: the two short C-zone diagonals have no dimension of their own (drawn as in the figure). Whether 45 × 75 cm includes the border is not stated in words.
- USPSA stage-points formula and match percent: the rulebook says only "ranked relatively"; the page states the standard proportional reading and says percent is PractiScore's display.
- USPSA first classification "best 4 of 6": appears only in the official flowchart and E-flag text.
- Steel Challenge peak-time table: no effective date published; shown as "as published on scsa.org, December 10, 2026". No 100% cap or rounding rule is published.
- PractiScore screen labels: practiscore.com blocks automated readers; labels come from search-index copies and club tutorials, so the guide describes views in general terms. A date or distance filter for match search is not claimed.
- Recoil-spring round counts from SIG or Springfield (forum figures only), and any competition round count between cleanings.
- IPSC zone points and the Classic, Revolver and Optics division numbers.

Guide figure photos (single-action-vs-double-action): Wikimedia Commons, public domain. "M1911 and M1911A1 pistols.JPG" (Dkamm, released to the public domain; lower pistol cropped, background removed) and "M9-pistolet.jpg" (U.S. Army; background removed). Source layouts: rangeai docs/design/seo-graphics/r5/.

import type { Handoff } from "@/components/sections/handoff-card/handoff-card";
import { drills, drillsHub } from "./drills";
import type { Faq } from "./faq";
import type { ProductPage } from "./site";

// The guides: answer-first reference pages for USPSA, IDPA and Steel
// Challenge shooters. Every rule figure is checked against the official
// source listed in docs/seo/fact-sources.md; the page shows the edition.
// Plain copy, short sentences. Never "official"; not affiliated.

export type Guide = {
  /** "" for a section's hub page (e.g. /drills). */
  slug: string;
  /** Where the page lives; guides by default. Drill pages say "Sources as of". */
  section?: "guides" | "drills";
  /** Key in guideArt and og-cards when the slug can't be (a hub's empty slug). */
  art?: string;
  /** Under 60 characters with the " — ZeroPoint" suffix. */
  title: string;
  /** 155 characters or fewer. */
  description: string;
  eyebrow: string;
  h1: string;
  /** Short name for breadcrumbs, the footer and "more guides". */
  crumb: string;
  /** The answer in one or two short sentences, 25 words at most. */
  answer: string;
  /** Three quick facts shown as bullets under the answer, 15 words at most each. */
  points: string[];
  /** "Rules as of …" ("Sources as of …" for drills): the edition and date the facts were checked against. */
  rules: string;
  /** What the Article is about (schema.org). */
  about: string;
  card: string;
  published: string;
  updated: string;
  tool?: { href: string; label: string };
  download?: { href: string; label: string };
  /** The "get the app" card that closes the page. */
  handoff: Handoff;
  /** The App Store custom product page its store links open (content/site.ts
      appStorePpids); none for the default page. */
  productPage?: ProductPage;
  /** Replaces the match-rules disclaimer on a page that isn't about a sport. */
  disclaimer?: string;
  faq: Faq[];
  related?: string[];
};

export const guidesHub = {
  title: "Shooting guides and free printable targets",
  description: "Plain answers for new and match shooters: printable targets, zeroing, carry tests, USPSA and IDPA divisions, and reading PractiScore results.",
  h1: "Shooting guides.",
  lede: "Free targets, zeroing, carry tests and match rules, answered first.",
};

const IDPA_RULES = "the IDPA Rulebook 2026.2 (amended January 10, 2026)";
const SCSA_RULES = "the SCSA rulebook 2026-09 (effective September 1, 2026) and scsa.org peak times read December 10, 2026";

export const idpaTargetGuide: Guide = {
  slug: "idpa-target-dimensions",
  title: "IDPA target dimensions and scoring zones",
  description: "The IDPA target is 18 1/8\" by 30 3/4\": an 8\" -0 body circle, a 4\" -0 head circle, a 12\" -1 zone. Full dimensions and a free printable PDF.",
  eyebrow: "IDPA target",
  h1: "IDPA target dimensions",
  crumb: "IDPA target dimensions",
  answer: "The IDPA target is 18\u00a01/8\u00a0×\u00a030\u00a03/4 inches. The -0\u00a0zone on the body is an 8-inch circle.",
  points: ["Head -0: a 4\" circle in a 6\" × 6\" head", "Body -1: 12\" wide, around the circle", "Scoring area: 17 3/8\" × 30\", inside a 3/8\" border"],
  rules: IDPA_RULES,
  about: "IDPA target",
  card: "Every printed size on the IDPA target, the zone values, and a to-scale PDF.",
  published: "2026-12-10",
  updated: "2026-12-19",
  tool: { href: "/tools/idpa-score-calculator", label: "IDPA score calculator" },
  download: { href: "/printables/idpa-target-dimensions.pdf", label: "Download the to-scale PDF" },
  handoff: { title: "See where every ", accent: "second went.", line: "Import your IDPA match. Free to start.", screen: "idpaMatch" },
  productPage: "idpa",
  faq: [
    { q: "How big is an IDPA target?", a: "18 1/8 inches wide by 30 3/4 inches tall overall. The perforated scoring area is 17 3/8\" × 30\"." },
    { q: "How big is the IDPA -0 zone?", a: "The body -0 is an 8-inch circle. The head -0 is a 4-inch circle, 1 inch in from the top and sides of the 6-inch head." },
    { q: "Does an IDPA target have an A zone?", a: "No. IDPA scores -0, -1 and -3. The -0 is the closest thing to an A zone: an 8-inch circle on the body and a 4-inch circle on the head." },
    { q: "How many points down is each zone?", a: "-0 is zero down, -1 is one down, -3 is three down, and a miss is five down. Each point down adds 1 second to your time." },
    { q: "Is the border scored?", a: "No. The 3/8-inch border outside the perforation is non-scoring; a hit there is a miss." },
    { q: "Is the head scored -3?", a: "No. The head has only -0 (the 4\" circle) and -1 (the rest of the head)." },
  ],
  related: ["uspsa-target-dimensions", "idpa-divisions-and-classes", "idpa-vs-uspsa"],
};

export const steelChallengeGuide: Guide = {
  slug: "steel-challenge",
  title: "Steel Challenge: stages, divisions and classes",
  description: "Steel Challenge in plain terms: 8 stages of 5 steel plates, best 4 of 5 strings, 16 divisions, and how SCSA classification works. Peak times chart PDF.",
  eyebrow: "Steel Challenge",
  h1: "Steel Challenge explained",
  crumb: "Steel Challenge",
  answer: "Steel Challenge is a speed sport: hit five steel plates as fast as you can. Lowest total time wins.",
  points: ["Eight standard stages, five plates on each", "Five runs per stage (four on Outer Limits), and the slowest is thrown out", "16 divisions, and no power factor"],
  rules: SCSA_RULES,
  about: "Steel Challenge (SCSA)",
  card: "Stages, divisions, scoring and SCSA classification, with a peak times chart.",
  published: "2026-12-10",
  updated: "2026-12-18",
  tool: { href: "/tools/steel-challenge-calculator", label: "Steel Challenge classification calculator" },
  download: { href: "/printables/steel-challenge-classification-chart.pdf", label: "Download the classification chart" },
  handoff: { title: "All your shooting, ", accent: "one app.", line: "Matches, range days, ammo and gear.", screen: "home" },
  productPage: "competition",
  faq: [
    { q: "How many stages are in Steel Challenge?", a: "Eight official stages, SC-101 to SC-108. A Level III match runs all eight; Level I and II matches can run fewer." },
    { q: "How many strings do you shoot per stage?", a: "Five, and the best four count. Outer Limits is four strings with the best three counting." },
    { q: "What is the penalty for a miss?", a: "3 seconds for each standard plate not hit before the stop plate. If you never hit the stop plate, the string scores 30 seconds." },
    { q: "Is there a power factor in Steel Challenge?", a: "No. There is no minimum power factor or velocity. Centerfire handguns need 9×19 or .38 Special or larger; rimfire is .22 LR only." },
    { q: "How does SCSA classification work?", a: "Sum of the peak times for the stages you've shot, divided by the sum of your best times on them, times 100. You need at least 4 stages in a division." },
    { q: "Can my Steel Challenge class go down?", a: "No. Your percent can fall, but your class letter stays." },
  ],
  related: ["uspsa-divisions", "idpa-vs-uspsa", "practiscore-results"],
};

export const idpaDivisionsGuide: Guide = {
  slug: "idpa-divisions-and-classes",
  title: "IDPA divisions and classes, explained",
  description: "IDPA has 8 divisions (SSP, ESP, CDP, CCP, CO, REV, BUG, PCC) and 6 classes from Novice to Distinguished Master. Capacity, weight and power factor.",
  eyebrow: "IDPA",
  h1: "IDPA divisions and classes",
  crumb: "IDPA divisions and classes",
  answer: "IDPA has 8 divisions and 6 classes, and you get a separate class in each division.",
  points: ["Divisions: SSP, ESP, CDP, CCP, CO, REV, BUG and PCC", "Classes: Novice, Marksman, Sharpshooter, Expert, Master and Distinguished Master", "Each division sets its own capacity, weight and power factor"],
  rules: `${IDPA_RULES}, Equipment Appendices 2026.2 and Match Administration Rules 2026`,
  about: "IDPA divisions and classifications",
  card: "All 8 divisions side by side, the classes, and how you move up.",
  published: "2026-12-10",
  updated: "2026-12-18",
  tool: { href: "/tools/idpa-classifier-calculator", label: "IDPA classifier calculator" },
  handoff: { title: "Know the time for ", accent: "next class.", line: "Your 5x5 target, on the Compete tab.", screen: "idpaCompete" },
  productPage: "idpa",
  faq: [
    { q: "How many divisions are in IDPA?", a: "Eight: Stock Service Pistol, Enhanced Service Pistol, Custom Defensive Pistol, Compact Carry Pistol, Carry Optics, Revolver, Back-Up Gun and Pistol Caliber Carbine." },
    { q: "How many rounds can I load in SSP?", a: "15 in the magazine, plus one in the chamber. ESP, CCP and CO are 10, CDP is 8." },
    { q: "Is appendix carry allowed in IDPA?", a: "Yes, inside the waistband only, between 12 and 2 o'clock for a right-handed shooter (10 to 12 left-handed)." },
    { q: "How do I get classified in IDPA?", a: "Shoot a classifier (the 5x5 or the standard classifier), or get promoted by beating enough shooters in your class at a sanctioned match." },
    { q: "Can my IDPA class go down?", a: "No, except in rare cases such as permanent disability." },
    { q: "What is the IDPA round limit?", a: "No string of fire may require more than 18 rounds. A stage can have more than one string." },
  ],
  related: ["idpa-target-dimensions", "idpa-vs-uspsa", "uspsa-divisions"],
};

const USPSA_RULES = "the USPSA Competition Rules, edition 2026-09 (effective September 1, 2026)";

export const uspsaTargetGuide: Guide = {
  slug: "uspsa-target-dimensions",
  title: "USPSA target dimensions: every zone in inches",
  description: "The USPSA target is 17.72 × 29.53 inches and the lower A zone 5.91 × 11.02, with every zone in inches and cm, A/C/D points and a free to-scale PDF.",
  eyebrow: "USPSA target",
  h1: "USPSA target dimensions and A zone size",
  crumb: "USPSA target dimensions",
  answer: "The USPSA target is 17.72\u00a0×\u00a029.53 inches. The A zone on the body is 5.91\u00a0×\u00a011.02 inches.",
  points: ["Head A zone: 3.94\" × 1.97\"", "Body C zone: 11.81\" × 17.72\"", "In cm: target 45 × 75, body A zone 15 × 28"],
  rules: `${USPSA_RULES}, Appendix B`,
  about: "USPSA target",
  card: "Every printed size on the USPSA target, A/C/D points, steel sizes and a to-scale PDF.",
  published: "2026-12-10",
  updated: "2026-12-19",
  tool: { href: "/tools/hit-factor-calculator", label: "Hit factor calculator" },
  download: { href: "/printables/uspsa-target-dimensions.pdf", label: "Download the to-scale PDF" },
  handoff: { title: "Every match, ", accent: "broken down.", line: "Import from PractiScore. Free to start.", screen: "uspsaResults" },
  productPage: "competition",
  faq: [
    { q: "How big is a USPSA target?", a: "45 × 75 cm, or 17.72\" × 29.53\". The rulebook prints both; inches govern." },
    { q: "How big is the USPSA A zone?", a: "The lower A zone is 15 × 28 cm (5.91\" × 11.02\"). The head A zone is 10 × 5 cm (3.94\" × 1.97\"), 2.5 cm in from the top and sides of the head." },
    { q: "How big is the USPSA C zone?", a: "On the body, 11.81\" wide and 17.72\" tall (30 × 45 cm), measured around the A zone. On the head, everything outside the A zone is C." },
    { q: "How many points is an A, C and D?", a: "A is 5 points major or minor. C is 4 major, 3 minor. D is 2 major, 1 minor. Steel is 5." },
    { q: "Is there still a B zone?", a: "Older targets have one, but a B hit now scores as a C." },
    { q: "Does a hit on the line count?", a: "Yes. A hit touching a scoring line gets the higher value." },
    { q: "Can a match use the octagon IPSC target?", a: "Yes. USPSA approves both the USPSA target and the IPSC target, plus half-size versions, but the two types can't be mixed in one stage." },
  ],
  related: ["idpa-target-dimensions", "uspsa-divisions", "uspsa-classification", "practiscore-results"],
};

export const practiscoreGuide: Guide = {
  slug: "practiscore-results",
  title: "PractiScore results: how to find and read them",
  description: "Find matches and your results on PractiScore, then read them: overall vs division, hit factor, stage points, match percent and IDPA final times.",
  eyebrow: "PractiScore",
  h1: "How to find and read your PractiScore results",
  crumb: "PractiScore results",
  answer: "Open Scores at practiscore.com/results and search for your club or match.",
  points: ["Switch from all shooters to your division. That's your real place.", "USPSA: most stage points wins", "IDPA: lowest final time wins"],
  rules: `${USPSA_RULES} (section 9.2) and ${IDPA_RULES}`,
  about: "PractiScore match results",
  card: "Find your match, then read hit factor, stage points, percent and IDPA final times.",
  published: "2026-12-10",
  updated: "2026-12-18",
  tool: { href: "/tools/hit-factor-calculator", label: "Hit factor calculator" },
  handoff: { title: "You vs ", accent: "the winner.", line: "Every stage compared, free in the app.", screen: "idpaCompare" },
  productPage: "competition",
  faq: [
    { q: "How do I find my match on PractiScore?", a: "Open the Scores (results) page on practiscore.com and search for the club or match name. Recent matches show first." },
    { q: "Why isn't my match on my PractiScore dashboard?", a: "A match links to your account by the email you registered with. If you signed up at the range or the scoring tablet had a different email, it won't link. Search for it under Scores instead." },
    { q: "Why is my percent different in Overall and in my division?", a: "Each view scores you against the best hit factor in that group. Your official USPSA result is the division view." },
    { q: "How are stage points worked out?", a: "The best hit factor in your division gets the stage's maximum points. Everyone else gets points in proportion: your hit factor ÷ the best, times the stage maximum." },
    { q: "What is match percent?", a: "Your total stage points as a percent of the division winner's total. It's how PractiScore shows it; the rulebook ranks by total stage points." },
    { q: "How are IDPA results ranked?", a: "By final time: raw time plus 1 second per point down plus penalties. Lowest wins." },
  ],
  related: ["uspsa-classification", "idpa-vs-uspsa", "match-results-apps", "uspsa-target-dimensions"],
};

export const idpaVsUspsaGuide: Guide = {
  slug: "idpa-vs-uspsa",
  title: "IDPA vs USPSA: scoring, divisions, classes",
  description: "IDPA vs USPSA side by side: time-plus vs hit factor scoring, divisions, classes, targets and match style. Plus how USPSA relates to IPSC.",
  eyebrow: "IDPA vs USPSA",
  h1: "IDPA vs USPSA",
  crumb: "IDPA vs USPSA",
  answer: "In IDPA the lowest time wins. In USPSA the most points for your time wins.",
  points: ["IDPA: carry gear, cover and capped magazines", "USPSA: you plan your own way through each stage", "Plenty of people shoot both"],
  rules: `${IDPA_RULES} and ${USPSA_RULES}`,
  about: "IDPA and USPSA",
  card: "Scoring, divisions, classes, targets and match style, side by side.",
  published: "2026-12-10",
  updated: "2026-12-18",
  tool: { href: "/tools/hit-factor-calculator", label: "Hit factor calculator" },
  handoff: { title: "Shoot both? ", accent: "One app.", line: "Each sport's results and class, in one place.", screen: "uspsaCompete" },
  productPage: "competition",
  faq: [
    { q: "Which is better for a beginner, IDPA or USPSA?", a: "Both welcome new shooters. IDPA fits if you want to shoot your carry gun and gear. USPSA fits if you want speed and freestyle stages. Many people shoot both." },
    { q: "Can I use the same gun in IDPA and USPSA?", a: "Often, yes. A stock 9mm can fit IDPA SSP or CO and USPSA Production or Carry Optics, but each sport has its own weight, capacity and box limits." },
    { q: "Is USPSA the same as IPSC?", a: "USPSA is the IPSC region for the United States. It writes its own rulebook, with its own target and divisions." },
    { q: "What does IPSC vs USPSA change for major?", a: "USPSA major is 165 in every major division. IPSC Open major is 160 and IPSC Standard is 170. Minor is 125 in both." },
    { q: "Do I need a cover garment in USPSA?", a: "No. IDPA requires one unless the stage says otherwise; USPSA doesn't." },
  ],
  related: ["idpa-divisions-and-classes", "uspsa-divisions", "uspsa-classification", "practiscore-results"],
};

export const uspsaDivisionsGuide: Guide = {
  slug: "uspsa-divisions",
  title: "USPSA divisions: Carry Optics, Production, PCC",
  description: "All 9 USPSA divisions side by side: optics, magazines, capacity, weight and power factor. Carry Optics, Limited Optics, Production and PCC rules.",
  eyebrow: "USPSA",
  h1: "USPSA divisions explained",
  crumb: "USPSA divisions",
  answer: "USPSA has 9 divisions, sorted by the gun, the sights and the magazines.",
  points: ["Minor only: Production, Carry Optics, Limited Optics and PCC", "Major allowed: Open, Limited, Limited-10, Single-Stack and Revolver", "Major needs a power factor of 165. Minor needs 125."],
  rules: `${USPSA_RULES}, Appendix D`,
  about: "USPSA divisions",
  card: "All 9 divisions in one table, with Carry Optics, Limited Optics, Production and PCC in detail.",
  published: "2026-12-10",
  updated: "2026-12-18",
  tool: { href: "/tools/power-factor-calculator", label: "Power factor calculator" },
  handoff: { title: "Find yourself in ", accent: "any field.", line: "Your row pinned on top of the results.", screen: "uspsaResults" },
  productPage: "competition",
  faq: [
    { q: "How many divisions are in USPSA?", a: "Nine: Open, Limited, Limited-10, Production, Single-Stack, Revolver, Carry Optics, Pistol Caliber Carbine and Limited Optics." },
    { q: "What is the difference between Carry Optics and Limited Optics?", a: "Both need a slide-mounted dot and are minor only. Carry Optics needs an approved-list gun, has a 59 oz limit and Production-style holsters. Limited Optics has no gun list, weight limit or holster limit." },
    { q: "How many rounds in Production?", a: "15 rounds per magazine after the start signal, and the gun must fit the Production box." },
    { q: "Where is the USPSA approved gun list?", a: "On uspsa.org/productionlist. It covers Production and Carry Optics." },
    { q: "Can I shoot 9mm major?", a: "Only in Open (bullet at least 112 grains) or Revolver. Limited, Limited-10 and Single-Stack need .40, 10mm or .357 SIG for major." },
    { q: "What happens if my ammo fails the chronograph?", a: "Under major but at least 125, you're scored minor for the whole match. Under 125, you can keep shooting but not for score." },
  ],
  related: ["uspsa-classification", "idpa-vs-uspsa", "uspsa-target-dimensions", "steel-challenge", "single-action-vs-double-action"],
};

export const uspsaClassificationGuide: Guide = {
  slug: "uspsa-classification",
  title: "USPSA classification: classes and percentages",
  description: "USPSA classes from D to Grandmaster, the percentage for each, how classifiers are scored, and what it takes to move up. With a worked example.",
  eyebrow: "USPSA",
  h1: "USPSA classification explained",
  crumb: "USPSA classification",
  answer: "USPSA has six classes, from D up to Grandmaster, based on your classifier scores.",
  points: ["Grandmaster 95%, Master 85%, A 75%, B 60%, C 40%, D under 40%", "Your best 6 of your last 8 scores are averaged", "You need 4 classifiers to get your first class"],
  rules: "USPSA's classification page, read December 18, 2026",
  about: "USPSA classification",
  card: "Every class and percentage, how classifiers are scored, and how to move up.",
  published: "2026-12-18",
  updated: "2026-12-18",
  tool: { href: "/tools/uspsa-classification-calculator", label: "USPSA classifier calculator" },
  download: { href: "/printables/uspsa-classification-chart.pdf", label: "Printable chart (PDF)" },
  handoff: { title: "Run a classifier, ", accent: "see your class.", line: "Start one from the Compete tab.", screen: "uspsaCompete" },
  productPage: "competition",
  faq: [
    { q: "What percentage is each USPSA class?", a: "Grandmaster is 95% and up, Master 85%, A 75%, B 60%, C 40% and D under 40%." },
    { q: "How many classifiers do I need to get a USPSA class?", a: "At least 4 different classifiers in the same division. Your first class uses the best 4 of your most recent 6." },
    { q: "What is C class in USPSA?", a: "An average of 40% to 59.9% of the high hit factor. It sits above D and below B." },
    { q: "Can your USPSA class go down?", a: "Not on its own. If your average falls, you keep your class. You can ask USPSA for a lower one, and it reviews your last 1 to 2 years of results." },
    { q: "How often does USPSA update classifications?", a: "Once a week, usually Tuesday night, for scores clubs have uploaded and paid for." },
    { q: "Is my class the same in every division?", a: "No, you earn one per division. But none can be more than one class below your highest." },
  ],
  related: ["uspsa-divisions", "uspsa-target-dimensions", "practiscore-results", "idpa-vs-uspsa"],
};

export const cleaningGuide: Guide = {
  slug: "how-often-to-clean-your-gun",
  title: "How often should you clean your gun?",
  description: "Gun makers say clean after every time you shoot, plus after rain, dust or a drop. What Glock, SIG, CZ, S&W and Ruger manuals say, and the one round count.",
  eyebrow: "Maintenance",
  h1: "How often should you clean your gun?",
  crumb: "How often to clean your gun",
  answer: "Clean your gun every time you shoot it. That's what most gun makers' manuals say.",
  points: ["Also clean it after rain, dust or a drop", "Sitting in the safe: at least once a year", "The only round count we found: SIG's 500 rounds for the P320"],
  rules: "manufacturer owner's manuals and NRA publications, checked December 10, 2026",
  about: "Firearm cleaning interval",
  card: "What the gun makers' own manuals say, and the one round count they give.",
  published: "2026-12-10",
  updated: "2026-12-18",
  handoff: { title: "Never miss a ", accent: "cleaning.", line: "ZeroPoint counts every round for you.", screen: "inventory" },
  faq: [
    { q: "Do I need to clean my gun after every range trip?", a: "That's what most makers say: Glock “after each time it is fired”, CZ each time you use it, SIG every day it's fired." },
    { q: "How many rounds before cleaning?", a: "Only SIG Sauer gives a number we could find: for the P320, at least every 500 rounds, or every day it's fired." },
    { q: "How often should I clean a gun I don't shoot?", a: "Glock's US site says at least monthly if unused; its printed manual says at least yearly. CZ says yearly in a mild climate, up to monthly in harsh ones." },
    { q: "When should I replace a recoil spring?", a: "None of the manuals we checked gives a general round count. NRA publications give 3,000 to 5,000 cycles as a rule of thumb, and say failures to feed or odd ejection are the better sign." },
    { q: "Should I clean a new gun?", a: "Yes. Glock and Smith & Wesson both say to clean it before you first fire it." },
  ],
  related: ["best-shooting-log-apps", "uspsa-divisions", "idpa-divisions-and-classes"],
};

const STORE_DATE = "store listings read December 10, 2026";

export const logAppsGuide: Guide = {
  slug: "best-shooting-log-apps",
  title: "Best shooting log apps compared (2026)",
  description: "Eight shooting log apps side by side: range sessions, ammo inventory, round counts, maintenance, drills and match results. From store listings, Dec 2026.",
  eyebrow: "App comparison",
  h1: "The best shooting log apps, compared",
  crumb: "Best shooting log apps",
  answer: "Most shooting log apps cover range trips, round counts and ammo. The extras are what set them apart.",
  points: ["Check for cleaning reminders, drills and target photos", "Check that it runs on your phone, and works with no signal", "Check that you can export your data"],
  rules: STORE_DATE,
  about: "Shooting log apps",
  card: "Eight range log apps side by side, from their own store listings.",
  published: "2026-12-10",
  updated: "2026-12-18",
  tool: { href: "/guides/match-results-apps", label: "Apps for USPSA and IDPA match results" },
  handoff: { title: "Your range log, ", accent: "counted for you.", line: "Rounds, ammo and gear, logged in seconds.", screen: "home" },
  faq: [
    { q: "What should a shooting log app track?", a: "At least the date, range, firearm, ammo and rounds fired. Better ones take the rounds off your ammo stock, add them to the gun's round count, and remind you when maintenance is due." },
    { q: "Which shooting log apps work on Android?", a: "Of the apps compared here, ZeroPoint, RoundKeep, Zeroed Log, Range Pocket, GUNTRACK and Range Buddy list Android versions. Range Stats and myArmsCache list Apple devices only." },
    { q: "Do I need an account?", a: "It varies. Range Stats, RoundKeep and myArmsCache say none is needed. GUNTRACK's mobile and web editions use an account. ZeroPoint has limited features without one." },
    { q: "How was this comparison made?", a: "From each app's App Store and Google Play listing and official site, read on December 10, 2026. “Not stated” means the listing doesn't say; it may still have the feature. We make ZeroPoint." },
  ],
  related: ["match-results-apps", "how-often-to-clean-your-gun", "practiscore-results"],
};

export const resultsAppsGuide: Guide = {
  slug: "match-results-apps",
  title: "Apps for USPSA and IDPA match results (2026)",
  description: "Seven apps for USPSA and IDPA match results compared: which sports each reads, stage breakdowns, classification and price. From store listings, Dec 2026.",
  eyebrow: "App comparison",
  h1: "Apps for USPSA and IDPA match results",
  crumb: "Match results apps",
  answer: "The best app depends on what you want to see.",
  points: ["Look up any match: PractiScore Competitor", "Your official USPSA class: the USPSA app", "Stage-by-stage breakdowns: Alpha Charlie, GM Path, Reshoot, PewScore or ZeroPoint"],
  rules: STORE_DATE,
  about: "USPSA and IDPA match results apps",
  card: "Seven results apps compared: sports, stage breakdowns, classification and price.",
  published: "2026-12-10",
  updated: "2026-12-18",
  tool: { href: "/guides/practiscore-results", label: "How to read your PractiScore results" },
  handoff: { title: "Matches and range days, ", accent: "one app.", line: "Import results free and keep your whole log.", screen: "uspsaResults" },
  productPage: "competition",
  faq: [
    { q: "Which apps show IDPA match results?", a: "PractiScore Competitor, Alpha Charlie, PewScore (per its site) and ZeroPoint state IDPA. GM Path adds IDPA place, percent and stage times. The USPSA app and Reshoot don't state IDPA." },
    { q: "Where do I see my official USPSA classification?", a: "The USPSA app shows your current classifications. Other apps, ZeroPoint included, show an estimate or projection from your classifier scores." },
    { q: "Is there an app for Steel Challenge results?", a: "PractiScore Competitor, the USPSA app and ZeroPoint state Steel Challenge. Steel Challenge Score Tracker is a Steel Challenge-only option." },
    { q: "How was this comparison made?", a: "From each app's App Store and Google Play listing and official site, read on December 10, 2026. “Not stated” means the listing doesn't say; it may still have the feature. We make ZeroPoint." },
  ],
  related: ["best-shooting-log-apps", "practiscore-results", "idpa-vs-uspsa"],
};

const BASICS_DATE = "checked December 15, 2026";

export const dominantEyeGuide: Guide = {
  slug: "dominant-eye",
  title: "How to find your dominant eye: 2 quick tests",
  description: "How to find your dominant eye with two quick tests, what cross-dominant means, and how to aim a handgun, rifle or shotgun when your eye and hand differ.",
  eyebrow: "Shooting basics",
  h1: "How to find your dominant eye",
  crumb: "Dominant eye",
  answer: "Look at something far away through a small triangle made with your hands, then close one eye.",
  points: ["It stays centered: your open eye is dominant", "It jumps out: your closed eye is dominant", "Do it 2 to 3 times to be sure"],
  rules: `Cleveland Clinic, American Academy of Ophthalmology and NRA publications, ${BASICS_DATE}`,
  about: "Eye dominance in shooting",
  card: "Two quick tests, what cross-dominant means, and how to aim with it.",
  published: "2026-12-15",
  updated: "2026-12-18",
  handoff: { title: "All your shooting, ", accent: "one app.", line: "Matches, range days, ammo and gear.", screen: "home" },
  faq: [
    { q: "How do I know which eye is dominant?", a: "Center a distant object in a small triangle made with your hands, both eyes open, then close one eye. The eye that keeps the object centered is dominant." },
    { q: "How common is right-eye dominance?", a: "About two in three people are right-eye dominant. Most of the rest are left-eye dominant, and a few have no clear dominant eye." },
    { q: "What does cross-dominant mean?", a: "Your dominant eye is on the other side from your dominant hand, such as a right-handed shooter with a dominant left eye." },
    { q: "Should a cross-dominant shooter switch hands with a pistol?", a: "Usually not. Most keep their strong hand and bring the sights to the dominant eye, by moving the gun a little toward it." },
    { q: "How do I shoot a rifle or shotgun if I'm cross-dominant?", a: "Shoulder the gun on your dominant eye's side, or block the dominant eye with a small piece of tape on that lens of your shooting glasses." },
    { q: "Why do the tests give me different answers?", a: "Do each test 2 to 3 times. If the answer keeps changing or one eye is weak, see an eye doctor." },
  ],
  related: ["single-action-vs-double-action", "drills-hub", "best-shooting-log-apps"],
};

export const triggerActionGuide: Guide = {
  slug: "single-action-vs-double-action",
  title: "Single action vs double action triggers (DA/SA)",
  description: "Single action vs double action triggers explained: what each trigger does, how the pull differs, DA/SA and double action only, with examples.",
  eyebrow: "Triggers",
  h1: "Single action vs double action",
  crumb: "Single vs double action",
  answer: "A single action trigger only drops a hammer that's already cocked. A double action trigger cocks it first.",
  points: ["Single action: short, light pull", "Double action: longer, heavier pull", "DA/SA: the first shot is double action, the rest are single"],
  rules: `maker product pages (Beretta, SIG Sauer, CZ, Glock) and NRA publications, ${BASICS_DATE}`,
  about: "Single-action and double-action triggers",
  card: "What each trigger does, side by side, with DA/SA and double action only.",
  published: "2026-12-15",
  updated: "2026-12-18",
  handoff: { title: "Your range log, ", accent: "counted for you.", line: "Rounds, ammo and gear, logged in seconds.", screen: "home" },
  faq: [
    { q: "What is the difference between single action and double action?", a: "In single action, the trigger only releases a hammer that is already cocked, so the pull is short and light. In double action, the trigger cocks the hammer and then releases it, so the pull is longer and heavier." },
    { q: "What does DA/SA mean?", a: "Double action/single action, also called traditional double action. The first shot is double action, then the slide cocks the hammer so later shots are single action." },
    { q: "What is double action only (DAO)?", a: "A DAO gun fires every shot double action: each pull cocks the hammer and releases it. There is no short single-action pull." },
    { q: "Is a Glock single action or double action?", a: "Neither: it's striker-fired, with no hammer. The slide partly cocks the striker, and the trigger finishes cocking it and releases it. The pull is usually between single and double action in length and weight." },
    { q: "What is a decocker?", a: "A control on most DA/SA pistols that lowers the cocked hammer safely. With the hammer down, the next pull is double action." },
    { q: "Can a double-action revolver fire single action?", a: "Most can. Cock the hammer with your thumb and the trigger only releases it, with a short, light single-action pull." },
  ],
  related: ["dominant-eye", "uspsa-divisions", "how-often-to-clean-your-gun"],
};

// The hub's order: biggest searches first.
export const fscGuide: Guide = {
  slug: "california-firearm-safety-certificate",
  title: "Firearm Safety Certificate (FSC) in California",
  description: "How to get a California Firearm Safety Certificate: $25, 30 questions, 23 to pass, valid 5 years. What to bring, who is exempt and what's changing.",
  eyebrow: "New gun owners",
  h1: "How to get your California FSC",
  crumb: "California FSC",
  answer: "You need a Firearm Safety Certificate (FSC) to buy a gun in California, unless you're exempt.",
  points: ["30 questions, and 23 right to pass", "$25, which covers two tries", "Good for five years"],
  rules: "the California DOJ's FSC study guide, manual and questions page, checked December 18, 2026",
  about: "California Firearm Safety Certificate",
  card: "Cost, age, what's on the test, who's exempt, and what happens after you pass.",
  published: "2026-12-18",
  updated: "2026-12-18",
  tool: { href: "/tools/fsc-practice-test", label: "Take the free practice test" },
  handoff: { title: "New to shooting? ", accent: "Start a log.", line: "Every trip, round and dollar. Free to start.", screen: "home" },
  disclaimer: "Not affiliated with the California Department of Justice. This is general information, not legal advice. Laws change, so check with the DOJ or your dealer.",
  faq: [
    { q: "How much does an FSC cost?", a: "$25. That covers the certificate and a second try if you fail the first time." },
    { q: "How long is an FSC good for?", a: "Five years from the day it's issued." },
    { q: "Can I get an FSC online?", a: "No. A DOJ Certified Instructor gives the test in person, usually at a gun shop." },
    { q: "Can I get an FSC at 18?", a: "Yes. You can take the test at 18, but you generally have to be 21 to buy a gun in California." },
    { q: "Do I need an FSC if I move to California with my guns?", a: "Not under the rules today, the DOJ says. You do have to report your guns to the DOJ. A 2026 law (SB 948) changes the rules for new residents, so check the current deadline with the DOJ." },
    { q: "Does a hunting license replace an FSC?", a: "Only for rifles and shotguns. You still need an FSC to buy a handgun." },
    { q: "I lost my FSC. How do I replace it?", a: "Go back to the instructor who issued it. A replacement costs $5 and keeps the same expiration date." },
  ],
  related: ["carry-permit-shooting-test", "dominant-eye", "single-action-vs-double-action", "how-often-to-clean-your-gun"],
};

const LOG_HANDOFF: Handoff = { title: "Practice, then ", accent: "log it.", line: "Every range trip, gun and round. Free to start.", screen: "session" };

export const b27Guide: Guide = {
  slug: "b27-target",
  title: "B-27 target: size, rings and free PDF",
  description: "The B-27 target is 24 by 45 inches with X, 10, 9, 8 and 7 rings. See the ring sizes, which states use it, and print one free at full size.",
  eyebrow: "B-27 target",
  h1: "B-27 target size and rings",
  crumb: "B-27 target",
  answer: "The B-27 is the black police silhouette, on a 24 by 45 inch sheet.",
  points: ["Five oval rings: X, 10, 9, 8 and 7", "10 ring: about 4\" × 6\"", "Illinois, Missouri and Arkansas use it for carry tests"],
  rules: "National Target and other makers, ring sizes measured from printed targets, checked December 18, 2026",
  about: "B-27 silhouette target",
  card: "Sheet and ring sizes, who uses it, and how to print one at full size.",
  published: "2026-12-18",
  updated: "2026-12-18",
  download: { href: "/printables/b27-target-six-sheets.pdf", label: "Download the full-size PDF" },
  tool: { href: "#print", label: "All print sizes" },
  handoff: LOG_HANDOFF,
  disclaimer: "Not affiliated with the NRA or any state. Bring the target your instructor asks for to a real test.",
  faq: [
    { q: "How big is a B-27 target?", a: "The sheet is 24 by 45 inches. The B-27E is a shorter one, about 22.5 by 35 inches, with the same rings." },
    { q: "What is the difference between a B-27 and a B-27E?", a: "The E cuts off the bottom of the silhouette. The scoring rings are the same." },
    { q: "What counts as a hit on a B-27?", a: "It depends on the test. Illinois counts any hit on the black silhouette. Arkansas counts the 7 ring and in." },
    { q: "Can I print a B-27 at home?", a: "Yes. The rings fit on six normal sheets of paper, taped together at full size." },
  ],
  related: ["printable-shooting-targets", "fbi-q-target", "illinois-concealed-carry-shooting-test", "carry-permit-shooting-test"],
};

export const fbiQGuide: Guide = {
  slug: "fbi-q-target",
  title: "FBI Q target: size and free PDF",
  description: "The FBI Q target is a bottle shape about 26 inches tall and 12 wide. See how it's scored, which carry tests use it, and print one free at full size.",
  eyebrow: "FBI Q target",
  h1: "FBI Q target size and scoring",
  crumb: "FBI Q target",
  answer: "The FBI Q is a plain bottle shape, about 26 inches tall and 12 inches wide.",
  points: ["No rings: you're in or you're out", "Sheet: about 23\" × 35\"", "New Jersey and Nebraska use it for carry tests"],
  rules: "Alco Target, GunZee and other makers, New Jersey's CCARE protocol and Nebraska 272 NAC 21-024, checked December 18, 2026",
  about: "FBI Q target",
  card: "How big the bottle is, how it's scored, and how to print one at full size.",
  published: "2026-12-18",
  updated: "2026-12-18",
  download: { href: "/printables/fbi-q-target-six-sheets.pdf", label: "Download the full-size PDF" },
  tool: { href: "#print", label: "All print sizes" },
  handoff: LOG_HANDOFF,
  disclaimer: "Not affiliated with the FBI or any state. Bring the target your instructor asks for to a real test.",
  faq: [
    { q: "How big is an FBI Q target?", a: "The bottle is about 26 inches tall and 12 wide, on a sheet of about 23 by 35 inches. Makers differ by up to an inch." },
    { q: "How is the FBI Q target scored?", a: "A hit inside the bottle counts and anything outside doesn't. There are no rings." },
    { q: "What is the difference between the Q and the QIT?", a: "They share the bottle shape. Some QIT versions add smaller boxes inside it, for the head and chest." },
    { q: "Can I print an FBI Q target at home?", a: "Yes. It fits on six normal sheets of paper, taped together at full size." },
  ],
  related: ["printable-shooting-targets", "b27-target", "new-jersey-ccw-shooting-test", "carry-permit-shooting-test"],
};

export const b8Guide: Guide = {
  slug: "b8-target",
  title: "B-8 target: ring sizes and free PDF",
  description: "Print a free B-8 target at full size on one sheet of Letter paper. Ring sizes from the NRA rulebook, how to score it, and three drills to shoot on it.",
  eyebrow: "B-8 target",
  h1: "B-8 target sizes and free printable",
  crumb: "B-8 target",
  answer: "The middle of a B-8 fits on one sheet of Letter paper at full size.",
  points: ["10 ring: 3.36\" across", "Black: 5.54\", the 9 ring and in", "Made for 25 yards, good from 5"],
  rules: "the NRA Precision Pistol Rules 4.7 and 4.8, and Shooting Illustrated, checked December 18, 2026",
  about: "NRA B-8 target",
  card: "Every ring size, a full-size printable on one sheet, and drills to shoot on it.",
  published: "2026-12-18",
  updated: "2026-12-18",
  download: { href: "/printables/b8-target.pdf", label: "Download the B-8 PDF" },
  handoff: LOG_HANDOFF,
  disclaimer: "Not affiliated with the NRA. For practice, not for NRA matches. Follow your range's rules.",
  faq: [
    { q: "How big is a B-8 target?", a: "The 10 ring is 3.36 inches across and the black is 5.54 inches. The 5 ring, the widest, is 19.68 inches." },
    { q: "What is a B-8 repair center?", a: "Just the middle of the target, on a sheet about 10.5 inches square. You paste it over a shot-up B-8." },
    { q: "Can I print a B-8 on normal paper?", a: "Yes, out to the 8 ring, which is 8 inches across. Print at 100%, not “fit to page”." },
    { q: "What's a good score on a B-8?", a: "Ten shots make 100. At 10 yards, 90 or more in 10 seconds passes “The Test”." },
  ],
  related: ["printable-shooting-targets", "zero-a-pistol-red-dot", "fun-shooting-targets", "dot-torture"],
};

export const redDotGuide: Guide = {
  slug: "zero-a-pistol-red-dot",
  title: "How to zero a pistol red dot, with free target",
  description: "How to zero a pistol red dot in six steps: which distance to pick, how many clicks to turn at 10, 15 and 25 yards, and a free target with a 1-inch grid.",
  eyebrow: "Red dot",
  h1: "How to zero a pistol red dot",
  crumb: "Zero a pistol red dot",
  answer: "Shoot five from a rest, see how far off the group is, and turn the sight that many clicks.",
  points: ["Pick 25 yards if you can shoot a tight group there", "10 yards is easier, and fine to start", "At 10 yards, 10 clicks moves your hits about 1\""],
  rules: "Shooting Illustrated's zero distance test, Trijicon's RMR specifications and Gun Digest, checked December 18, 2026",
  about: "Zeroing a pistol red dot sight",
  card: "Six steps, the clicks to turn at each distance, and a free grid target.",
  published: "2026-12-18",
  updated: "2026-12-18",
  download: { href: "/printables/red-dot-zero-target.pdf", label: "Download the zeroing target" },
  handoff: LOG_HANDOFF,
  disclaimer: "Not affiliated with any sight or gun maker. Your sight's manual comes first. Follow your range's rules.",
  faq: [
    { q: "What distance should I zero a pistol red dot at?", a: "25 yards if you can shoot a tight group there. If not, start at 10 yards and check it at 25 later." },
    { q: "How many clicks is an inch?", a: "With a 1 MOA sight: about 10 clicks at 10 yards, 6 at 15 yards and 4 at 25 yards." },
    { q: "My shots are low and left. Which way do I turn?", a: "Move the hits up and right. The markings differ by brand, so check the manual for which way each screw turns." },
    { q: "Do I need to zero again after I take the sight off?", a: "Check it every time. Shoot five after you remount the sight, change its battery or switch ammo." },
  ],
  related: ["rifle-zero-target", "printable-shooting-targets", "b8-target", "dominant-eye"],
};

export const targetsGuide: Guide = {
  slug: "printable-shooting-targets",
  title: "Free printable shooting targets (PDF)",
  description: "26 free printable shooting targets: bullseye, zero and sight-in grids, silhouettes, B-8, dots and fun ones. Tap, print, shoot. No sign-up.",
  eyebrow: "Free targets",
  h1: "Free printable shooting targets",
  crumb: "Printable targets",
  answer: "Pick one, download the PDF, and print it on normal paper.",
  points: ["26 targets, no sign-up", "Print at 100%, not “fit to page”", "Tape it to cardboard so it doesn't tear"],
  rules: "each target's own page, checked December 19, 2026",
  about: "Printable shooting targets",
  card: "26 free PDFs: bullseyes, zero grids, silhouettes and fun ones.",
  published: "2026-12-19",
  updated: "2026-12-19",
  tool: { href: "/guides/fun-shooting-targets", label: "Just the fun ones" },
  handoff: LOG_HANDOFF,
  disclaimer: "Not affiliated with any target maker. Follow your range's rules; some ranges only allow their own targets.",
  faq: [
    { q: "Can I print shooting targets on normal paper?", a: "Yes. Normal printer paper works. Tape or staple it to cardboard so it stays flat and doesn't tear." },
    { q: "How do I print a target at the right size?", a: "Pick 100% or “actual size” in the print window, not “fit to page”." },
    { q: "Can I bring my own targets to the range?", a: "Most outdoor ranges allow it. Some indoor ranges only allow theirs, so call first." },
    { q: "What target should a beginner use?", a: "The bullseye at 5 yards. It's big, easy to see, and shows whether you're improving." },
  ],
  related: ["fun-shooting-targets", "rifle-zero-target", "silhouette-target", "zero-a-pistol-red-dot"],
};

export const funTargetsGuide: Guide = {
  slug: "fun-shooting-targets",
  title: "Fun printable shooting targets: 16 free PDFs",
  description: "16 fun printable shooting targets: zombie, wild boar, royal flush, saloon bottles, steel plates and games for two. Free PDFs on normal paper.",
  eyebrow: "Free targets",
  h1: "Fun shooting targets to print",
  crumb: "Fun targets",
  answer: "Sixteen free targets, each with its own game on the sheet.",
  points: ["One normal sheet of paper each", "Good from 5 to 10 yards", "Two of them are games for two people"],
  rules: "our own drawings and games, made December 19, 2026",
  about: "Printable shooting games",
  card: "Zombie, wild boar, royal flush, bottles and more. One sheet each.",
  published: "2026-12-19",
  updated: "2026-12-19",
  download: { href: "/printables/fun-targets-pack.pdf", label: "Download all 16" },
  tool: { href: "/guides/printable-shooting-targets", label: "All free targets" },
  handoff: LOG_HANDOFF,
  disclaimer: "Our own drawings. Follow your range's rules; some ranges don't allow picture targets, so ask first.",
  faq: [
    { q: "How far away should I put them?", a: "Start at 5 yards with a pistol. Move back to 7 or 10 when you hit every spot." },
    { q: "Can I print them in black and white?", a: "Yes. They're mostly black ink already, and the aim spots print gray." },
    { q: "Do they work for airguns and dry practice?", a: "Yes. For dry practice, use an empty gun with no ammo in the room." },
    { q: "What can two people play on one lane?", a: "Tic-tac-toe: take one shot each, in turns. First to hit three circles in a row wins." },
  ],
  related: ["printable-shooting-targets", "rifle-zero-target", "silhouette-target", "dot-torture"],
};

export const rifleZeroGuide: Guide = {
  slug: "rifle-zero-target",
  title: "Rifle zero target: 25, 36, 50 and 100 yards",
  description: "Free rifle zero targets to print. Zero an AR-15 at 25 yards for a 36, 50, 100 or 200 yard zero, see how many clicks to turn, and use a 1-inch grid.",
  eyebrow: "Rifle zero",
  h1: "Rifle zero target for 25 to 100 yards",
  crumb: "Rifle zero target",
  answer: "Only have 25 yards? Aim at the square and move your group into the circle below it.",
  points: ["50-yard zero: hit 1.2\" low at 25 yards", "100-yard zero: hit 1.6\" low at 25 yards", "Then confirm at the real distance"],
  rules: "Shooting Illustrated's AR-15 zero table and our own calculation for the 36-yard zero, checked December 19, 2026",
  about: "Zeroing a rifle",
  card: "Zero at 25 yards for 36, 50, 100 or 200, with the clicks to turn.",
  published: "2026-12-19",
  updated: "2026-12-19",
  download: { href: "/printables/rifle-25-yard-zero-target.pdf", label: "Download the 25-yard target" },
  tool: { href: "/printables/rifle-sight-in-target.pdf", label: "100-yard grid" },
  handoff: LOG_HANDOFF,
  disclaimer: "Not affiliated with any sight or gun maker. Your sight's manual comes first. Follow your range's rules.",
  faq: [
    { q: "Can I zero for 100 yards at 25 yards?", a: "You can get close. Aim at the square and put the group 1.6 inches low, then confirm at 100 yards." },
    { q: "Why do I hit low up close?", a: "Your sight sits about 2.5 inches above the barrel. Up close, the bullet hasn't risen to your line of sight yet." },
    { q: "Does this work for other rifles?", a: "The 1-inch grid works for any rifle. The 25-yard target is only for .223 and 5.56 rifles with a sight 2.5 to 3 inches over the bore." },
    { q: "How many shots should I take?", a: "Three to five before you touch the sight. Adjust from the middle of the group, not from one shot." },
  ],
  related: ["zero-a-pistol-red-dot", "printable-shooting-targets", "b8-target", "how-often-to-clean-your-gun"],
};

export const silhouetteGuide: Guide = {
  slug: "silhouette-target",
  title: "Silhouette target: sizes and free printable PDF",
  description: "Print a free human silhouette target at full size on six sheets, or small on one. Plus the sizes of the B-27, B-29, FBI Q, USPSA and IDPA targets.",
  eyebrow: "Silhouette",
  h1: "Silhouette target sizes and free PDF",
  crumb: "Silhouette target",
  answer: "Most full-size silhouette targets are 12 to 24 inches wide. Ours is 15 by 26 inches.",
  points: ["Full size on six normal sheets", "An 8\" chest circle with a 4\" center", "Light gray, to save ink"],
  rules: "maker and retailer listings, USPSA and IDPA rulebooks, checked December 19, 2026",
  about: "Silhouette target",
  card: "Print one at full size, and see how the common ones compare.",
  published: "2026-12-19",
  updated: "2026-12-19",
  download: { href: "/printables/silhouette-target-six-sheets.pdf", label: "Download the full-size PDF" },
  tool: { href: "#print", label: "All print sizes" },
  handoff: LOG_HANDOFF,
  disclaimer: "Our own drawing, not any maker's target. Bring the target your instructor asks for to a real test.",
  faq: [
    { q: "What size is a B-29 target?", a: "The sheet is about 11.5 by 22 inches. It's a smaller B-27, made for indoor ranges at 50 feet." },
    { q: "What size is a B-27 target?", a: "The sheet is 24 by 45 inches. The B-27E is cut shorter, at about 22.5 by 35." },
    { q: "Can I use this for a carry permit test?", a: "Use it to practice. For the real test, bring the target your instructor names, often a B-27 or FBI Q." },
    { q: "Do ranges allow silhouette targets?", a: "Many do, but some don't allow human shapes. Ask before you go." },
  ],
  related: ["b27-target", "fbi-q-target", "printable-shooting-targets", "carry-permit-shooting-test"],
};

export const guides: Guide[] = [
  targetsGuide,
  funTargetsGuide,
  rifleZeroGuide,
  silhouetteGuide,
  uspsaTargetGuide,
  idpaTargetGuide,
  b27Guide,
  fbiQGuide,
  b8Guide,
  redDotGuide,
  practiscoreGuide,
  idpaVsUspsaGuide,
  uspsaDivisionsGuide,
  uspsaClassificationGuide,
  steelChallengeGuide,
  idpaDivisionsGuide,
  cleaningGuide,
  logAppsGuide,
  resultsAppsGuide,
  dominantEyeGuide,
  triggerActionGuide,
 fscGuide];

/** A guide's URL path: /guides/<slug>, /drills/<slug>, or /drills for a hub. */
export const guidePath = (g: Guide) => `/${g.section ?? "guides"}${g.slug ? `/${g.slug}` : ""}`;

/** Every page built on GuidePage: the guides, the drills hub and the drills. */
export const allGuides: Guide[] = [...guides, drillsHub, ...drills];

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
  /** The answer: the number or definition in the first two sentences. */
  answer: string;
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
  title: "USPSA, IDPA and Steel Challenge guides",
  description: "Plain answers for match shooters: target dimensions, divisions, classes, power factor and how to read your PractiScore results. Free printables.",
  h1: "Guides for match shooters.",
  lede: "Target sizes, divisions, classes and results, answered first. Free printables.",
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
  answer: "The official IDPA cardboard target is 18 1/8 inches wide and 30 3/4 inches tall, with a 17 3/8\" × 30\" scoring area inside a 3/8\" border. The -0 zones are an 8\" circle on the body and a 4\" circle in the 6\" × 6\" head.",
  rules: IDPA_RULES,
  about: "IDPA target",
  card: "Every printed size on the IDPA target, the zone values, and a to-scale PDF.",
  published: "2026-12-10",
  updated: "2026-12-10",
  tool: { href: "/tools/idpa-score-calculator", label: "IDPA score calculator" },
  download: { href: "/printables/idpa-target-dimensions.pdf", label: "Download the to-scale PDF" },
  handoff: { title: "See where every ", accent: "second went.", line: "Import your IDPA match. Free to start.", screen: "idpaMatch" },
  productPage: "idpa",
  faq: [
    { q: "How big is an IDPA target?", a: "18 1/8 inches wide by 30 3/4 inches tall overall. The perforated scoring area is 17 3/8\" × 30\"." },
    { q: "How big is the IDPA -0 zone?", a: "The body -0 is an 8-inch circle. The head -0 is a 4-inch circle, 1 inch in from the top and sides of the 6-inch head." },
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
  answer: "Steel Challenge is a speed shooting sport: eight standard stages, each with five steel plates, shot five times (four on Outer Limits) with the worst run thrown out. Your time is your score and the lowest total wins.",
  rules: SCSA_RULES,
  about: "Steel Challenge (SCSA)",
  card: "Stages, divisions, scoring and SCSA classification, with a peak times chart.",
  published: "2026-12-10",
  updated: "2026-12-10",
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
  answer: "IDPA has 8 divisions: SSP, ESP, CDP, CCP, CO, REV, BUG and PCC, each with its own capacity, weight and power factor limits. In each division you are classed Novice, Marksman, Sharpshooter, Expert, Master or Distinguished Master.",
  rules: `${IDPA_RULES}, Equipment Appendices 2026.2 and Match Administration Rules 2026`,
  about: "IDPA divisions and classifications",
  card: "All 8 divisions side by side, the classes, and how you move up.",
  published: "2026-12-10",
  updated: "2026-12-10",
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
  h1: "USPSA target dimensions",
  crumb: "USPSA target dimensions",
  answer: "The USPSA cardboard target is 45 × 75 cm (17.72\" × 29.53\"). The lower A zone is 15 × 28 cm (5.91\" × 11.02\"), and the head A zone is 10 × 5 cm (3.94\" × 1.97\").",
  rules: `${USPSA_RULES}, Appendix B`,
  about: "USPSA target",
  card: "Every printed size on the USPSA target, A/C/D points, steel sizes and a to-scale PDF.",
  published: "2026-12-10",
  updated: "2026-12-10",
  tool: { href: "/tools/hit-factor-calculator", label: "Hit factor calculator" },
  download: { href: "/printables/uspsa-target-dimensions.pdf", label: "Download the to-scale PDF" },
  handoff: { title: "Every match, ", accent: "broken down.", line: "Import from PractiScore. Free to start.", screen: "uspsaResults" },
  productPage: "competition",
  faq: [
    { q: "How big is a USPSA target?", a: "45 × 75 cm, or 17.72\" × 29.53\". The rulebook prints both; inches govern." },
    { q: "How big is the USPSA A zone?", a: "The lower A zone is 15 × 28 cm (5.91\" × 11.02\"). The head A zone is 10 × 5 cm (3.94\" × 1.97\"), 2.5 cm in from the top and sides of the head." },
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
  answer: "Posted results live under Scores at practiscore.com/results: search for the club or match and open it. Switch the view from all shooters to your division, because USPSA ranks you within your division by stage points, and your percent depends on who you're compared with.",
  rules: `${USPSA_RULES} (section 9.2) and ${IDPA_RULES}`,
  about: "PractiScore match results",
  card: "Find your match, then read hit factor, stage points, percent and IDPA final times.",
  published: "2026-12-10",
  updated: "2026-12-10",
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
  answer: "IDPA scores time plus penalties, and the lowest time wins. USPSA scores points divided by time (hit factor), and the highest wins. IDPA is built around concealed carry, cover and capped magazines; USPSA is open freestyle shooting with major and minor power factor.",
  rules: `${IDPA_RULES} and ${USPSA_RULES}`,
  about: "IDPA and USPSA",
  card: "Scoring, divisions, classes, targets and match style, side by side.",
  published: "2026-12-10",
  updated: "2026-12-10",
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
  answer: "USPSA has 9 divisions: Open, Limited, Limited-10, Production, Single-Stack, Revolver, Carry Optics, Limited Optics and PCC. Production, Carry Optics, Limited Optics and PCC are scored minor only; the rest allow major at a power factor of 165.",
  rules: `${USPSA_RULES}, Appendix D`,
  about: "USPSA divisions",
  card: "All 9 divisions in one table, with Carry Optics, Limited Optics, Production and PCC in detail.",
  published: "2026-12-10",
  updated: "2026-12-10",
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
  answer: "USPSA has six classes: Grandmaster (95% and up), Master (85%), A (75%), B (60%), C (40%) and D (under 40%). Your class is the average of your best 6 of your last 8 classifier scores, each a percent of that stage's high hit factor.",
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
  answer: "Clean your gun after every time you shoot it, and after it gets wet, dusty or dropped: that's what Glock, SIG Sauer, CZ and Smith & Wesson manuals say. There is no universal round count; SIG's \"at least every 500 rounds\" for the P320 is the only maker number we found.",
  rules: "manufacturer owner's manuals and NRA publications, checked December 10, 2026",
  about: "Firearm cleaning interval",
  card: "What the gun makers' own manuals say, and the one round count they give.",
  published: "2026-12-10",
  updated: "2026-12-12",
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
  answer: "Most shooting log apps cover the basics: range sessions, round counts per gun and an ammo count that drops as you log. They differ on maintenance reminders, drills, target photos, platforms and whether they read match results.",
  rules: STORE_DATE,
  about: "Shooting log apps",
  card: "Eight range log apps side by side, from their own store listings.",
  published: "2026-12-10",
  updated: "2026-12-10",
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
  answer: "To look up any posted match, PractiScore Competitor covers the most sports; for your official USPSA classification, the USPSA app. For stage-by-stage analysis of your own results, Alpha Charlie, GM Path, Reshoot, PewScore and ZeroPoint each take a different angle.",
  rules: STORE_DATE,
  about: "USPSA and IDPA match results apps",
  card: "Seven results apps compared: sports, stage breakdowns, classification and price.",
  published: "2026-12-10",
  updated: "2026-12-10",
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
  answer: "Make a small triangle with your hands at arm's length, center a distant object in it with both eyes open, then close one eye. If the object stays centered, the open eye is your dominant eye; if it jumps out, the closed eye is.",
  rules: `Cleveland Clinic, American Academy of Ophthalmology and NRA publications, ${BASICS_DATE}`,
  about: "Eye dominance in shooting",
  card: "Two quick tests, what cross-dominant means, and how to aim with it.",
  published: "2026-12-15",
  updated: "2026-12-15",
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
  answer: "A single action (SA) trigger only releases a hammer that is already cocked, so the pull is short and light. A double action (DA) trigger cocks the hammer and then releases it, so the pull is longer and heavier; DA/SA pistols fire the first shot double action and the rest single action.",
  rules: `maker product pages (Beretta, SIG Sauer, CZ, Glock) and NRA publications, ${BASICS_DATE}`,
  about: "Single-action and double-action triggers",
  card: "What each trigger does, side by side, with DA/SA and double action only.",
  published: "2026-12-15",
  updated: "2026-12-15",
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
  answer: "You need a Firearm Safety Certificate (FSC) to buy or receive a gun in California, unless you're exempt. You get it by passing a 30-question test with a DOJ Certified Instructor, usually at a gun shop. It costs $25 and lasts five years.",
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
  related: ["dominant-eye", "single-action-vs-double-action", "how-often-to-clean-your-gun"],
};

export const guides: Guide[] = [
  uspsaTargetGuide,
  idpaTargetGuide,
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

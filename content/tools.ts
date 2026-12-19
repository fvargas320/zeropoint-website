import type { Handoff } from "@/components/sections/handoff-card/handoff-card";
import type { Faq } from "./faq";

// The free calculators: search pages for what IDPA and USPSA shooters look
// up. Every figure comes from content/rules.ts (the app's own rules data).
// Say "for IDPA/USPSA shooters"; never "official".

export type Tool = {
  slug: string;
  /** Under 60 characters with the " — ZeroPoint" suffix. */
  title: string;
  /** About 150 characters. */
  description: string;
  eyebrow: string;
  h1: string;
  lede: string;
  /** The hub card and the menu note. */
  card: string;
  /** "safety" is for new gun owners, not match shooters. */
  sport: "uspsa" | "idpa" | "scsa" | "all" | "safety";
  /** Short explainer under the tool: each heading is a question people ask. */
  explain: { q: string; a: string }[];
  faq: Faq[];
  /** The one line that hands off to the app. */
  /** The "get the app" card that closes the page. */
  handoff: Handoff;
  /** One worked example in plain sentences, so a reader (or an AI answer)
      can follow the sum without running the calculator. */
  example?: { title: string; steps: string[]; result: string };
  /** The guide that explains this tool's topic, linked at the foot of the page. */
  guide?: { href: string; label: string };
  /** Sitemap lastmod when the page changed after launch. */
  updated?: string;
};

export const hitFactor: Tool = {
  slug: "hit-factor-calculator",
  title: "USPSA hit factor calculator",
  description:
    "Work out a USPSA stage's hit factor: enter A, C, D, steel, misses, no-shoots, procedurals and time, major or minor. Free, no sign-up.",
  eyebrow: "USPSA tool",
  h1: "Hit factor calculator",
  lede: "Enter your hits and time. Points and hit factor update as you type.",
  card: "Points and hit factor for one USPSA stage, major or minor.",
  sport: "uspsa",
  explain: [
    { q: "How is hit factor calculated?", a: "Hit factor is stage points divided by time in seconds. Points are your hits, less 10 for every miss, no-shoot and procedural. A stage can't score below zero." },
    { q: "What is an A, C and D worth?", a: "An A is 5 points either way. Minor scores 3 for a C and 1 for a D; major scores 4 and 2. Steel is 5." },
    { q: "Major or minor?", a: "Major needs a power factor of 165 or more, minor 125. Production, Carry Optics, Limited Optics and PCC are always scored minor." },
  ],
  faq: [
    { q: "Is hit factor rounded?", a: "USPSA ranks hit factors to four decimal places, so that's what this shows." },
    { q: "Does it work for Virginia Count or Fixed Time?", a: "This is Comstock, the method most stages use. Fixed Time stages are scored on points alone." },
    { q: "Is this an official USPSA tool?", a: "No. It's a free calculator from ZeroPoint, a match log for USPSA and IDPA shooters, using the 2026 USPSA scoring values." },
  ],
  example: {
    title: "Worked example: hit factor for one stage",
    steps: [
      "You shoot 12 A, 3 C and 1 D with no misses, no-shoots or procedurals, in 10.00 seconds.",
      "Scored minor: 12 A × 5 = 60, 3 C × 3 = 9, 1 D × 1 = 1, so 70 points.",
      "Hit factor is points ÷ time: 70 ÷ 10.00 = 7.0000.",
      "Scored major, the C and D are worth more: 60 + 12 + 2 = 74 points, a 7.4000 hit factor.",
      "Add one no-shoot to the minor run and it costs 10 points: 60 ÷ 10.00 = 6.0000.",
    ],
    result: "Minor 7.0000, major 7.4000. One penalty takes a full point off the hit factor at this time.",
  },
  handoff: { title: "See how you ", accent: "stack up.", line: "Your row on top of the full results.", screen: "uspsaResults" },
  updated: "2026-12-11",
};

export const idpaScore: Tool = {
  slug: "idpa-score-calculator",
  title: "IDPA score calculator: final time, points down",
  description:
    "Work out an IDPA stage's final time: raw time plus points down, misses, PEs, hits on non-threats, flagrants and FTDRs. 2026 rulebook. Free.",
  eyebrow: "IDPA tool",
  h1: "IDPA score calculator",
  lede: "Raw time, points down and penalties in. Final time out.",
  card: "Final time for one IDPA stage, with points down and penalties.",
  sport: "idpa",
  explain: [
    { q: "How is an IDPA stage scored?", a: "IDPA is time plus. Your final time is your raw time plus 1 second for every point down, plus penalties. Lowest final time wins." },
    { q: "What do points down cost?", a: "A -1 hit is 1 point down, a -3 is 3, and a miss is 5. Each point down adds 1 second." },
    { q: "What do penalties cost?", a: "A procedural error (PE) adds 3 seconds, a hit on a non-threat (HNT) 5, a flagrant penalty (FP) 10, and failure to do right (FTDR) 20." },
  ],
  faq: [
    { q: "Which rulebook is this?", a: `The IDPA rulebook 2026.2, the same figures the ZeroPoint app scores with.` },
    { q: "Is a miss counted twice?", a: "No. Enter misses on their own line; they add 5 points down each. Don't also add them to points down." },
    { q: "Is this an official IDPA tool?", a: "No. It's a free calculator from ZeroPoint, a match log for IDPA and USPSA shooters." },
  ],
  example: {
    title: "Worked example: an IDPA final time",
    steps: [
      "Your raw time on the stage is 18.42 seconds.",
      "You have two -1 hits and one -3 hit: 5 points down, so add 5.00 seconds.",
      "You also took one procedural error (PE): add 3.00 seconds.",
      "Final time is 18.42 + 5.00 + 3.00 = 26.42 seconds.",
    ],
    result: "26.42 seconds. Here the hits and penalty cost 8 seconds, more than a third of the raw time.",
  },
  handoff: { title: "You vs ", accent: "the winner.", line: "Every stage compared, free in the app.", screen: "idpaCompare" },
  updated: "2026-12-11",
};

export const idpaClassifier: Tool = {
  slug: "idpa-classifier-calculator",
  title: "IDPA classifier calculator: 5x5 class times",
  description:
    "Which IDPA classification does your time earn? 5x5 class times and three-stage classifier times for every division, with a calculator.",
  eyebrow: "IDPA classifications",
  h1: "IDPA classifier calculator",
  lede: "Pick the classifier and your division, enter your final time, see your IDPA classification.",
  card: "Your class from a 5x5 or three-stage classifier time, every division.",
  sport: "idpa",
  explain: [
    { q: "What are the IDPA classifications?", a: "From slowest to fastest: Novice, Marksman, Sharpshooter, Expert and Master, in each division. Distinguished Master sits above Master." },
    { q: "What is the IDPA 5x5 classifier?", a: "A short classifier shot on one target at 10 yards: 25 rounds in 4 strings (freestyle, strong hand only, a reload string and a body-and-head string). Your final time, points down included, sets your class." },
    { q: "How do class times work?", a: "Each division has a time for Master, Expert, Sharpshooter and Marksman. A final time at or under the figure earns that class; slower than Marksman is Novice." },
    { q: "Is Distinguished Master in here?", a: "No. Distinguished Master isn't earned from a classifier time." },
  ],
  faq: [
    { q: "Which class times are these?", a: "The 5x5 times effective January 1, 2020 and the three-stage classifier times effective December 1, 2018, as published by IDPA and used in the ZeroPoint app." },
    { q: "Does this classify me?", a: "No. Only a sanctioned classifier sets your IDPA class. This shows where a time would land." },
    { q: "Is this an official IDPA tool?", a: "No. It's a free calculator from ZeroPoint, a match log for IDPA and USPSA shooters." },
  ],
  example: {
    title: "Worked example: a 5x5 time in Carry Optics",
    steps: [
      "You shoot the 5x5 in Carry Optics (CO) with a raw time of 21.60 seconds and 4 points down.",
      "Your final time is 21.60 + 4.00 = 25.60 seconds.",
      "The CO class times are Master 18.47, Expert 22.93, Sharpshooter 28.39 and Marksman 36.18.",
      "25.60 is slower than Expert's 22.93 but at or under Sharpshooter's 28.39.",
    ],
    result: "Sharpshooter. Expert is 2.67 seconds away: about three points down cleaned up.",
  },
  handoff: { title: "Know the time for ", accent: "next class.", line: "Your 5x5 target, on the Compete tab.", screen: "idpaCompete" },
  updated: "2026-12-11",
};

export const uspsaClassification: Tool = {
  slug: "uspsa-classification-calculator",
  title: "USPSA classifier calculator: best 6 of 8",
  description:
    "USPSA classifier calculator: your classification from your classifier percentages, best 6 of your last 8. With the USPSA classes and percentages table.",
  eyebrow: "USPSA classification calculator",
  h1: "USPSA classifier calculator",
  lede: "Enter your classifier percentages, newest first. See the class they add up to.",
  card: "Your USPSA class from your last 8 classifier percentages.",
  sport: "uspsa",
  explain: [
    { q: "How is USPSA classification calculated?", a: "Your class comes from the average of your best 6 classifier percentages out of your most recent 8. Your first class uses the best 4 of your most recent 6." },
    { q: "What percentage is each USPSA class?", a: "Grandmaster is 95% and up, Master 85%, A 75%, B 60%, C 40% and D under 40%." },
    { q: "How many classifiers do I need?", a: "At least 4 different classifiers before you get a class. Only the latest day's run of each classifier counts; repeats on that day are averaged." },
  ],
  faq: [
    { q: "Is a score over 100% allowed?", a: "Yes, up to 110%. Anything higher is counted as 110%." },
    { q: "Can my class go down?", a: "No. If your average works out lower than your current class, you keep your current class." },
    { q: "Why is a score held for review?", a: "A score more than 20 points above the top of your current class is held for review (flag A) and doesn't count until USPSA clears it." },
    { q: "Is this an official USPSA tool?", a: "No. It's a free calculator from ZeroPoint, a match log for USPSA and IDPA shooters, using the 2025 USPSA classification system." },
  ],
  example: {
    title: "Worked example: best 6 of your last 8",
    steps: [
      "Your last 8 classifier percentages, newest first: 72.5, 68.1, 80.2, 65.0, 74.3, 59.8, 70.0 and 77.6.",
      "Drop the two lowest, 65.0 and 59.8, and keep the best 6.",
      "Add them: 80.2 + 77.6 + 74.3 + 72.5 + 70.0 + 68.1 = 442.7.",
      "Divide by 6: 442.7 ÷ 6 = 73.78%.",
    ],
    result: "73.78% is B class (60% to under 75%). A is 75%, so 1.22 points away.",
  },
  handoff: { title: "Run a classifier, ", accent: "see your class.", line: "Start one from the Compete tab.", screen: "uspsaCompete" },
  guide: { href: "/guides/uspsa-classification", label: "USPSA classification explained" },
  updated: "2026-12-18",
};

export const steelChallenge: Tool = {
  slug: "steel-challenge-calculator",
  title: "SCSA Steel Challenge classification calculator",
  description:
    "SCSA classification calculator: enter your best Steel Challenge stage times and see your classification percent and class against current peak times.",
  eyebrow: "Steel Challenge tool",
  h1: "Steel Challenge classification calculator",
  lede: "Pick your division, enter your best time on each stage you've shot, see your SCSA class.",
  card: "Your SCSA class from your best stage times, every division.",
  sport: "scsa",
  explain: [
    { q: "How is Steel Challenge classification calculated?", a: "Add up the peak times for the stages you've shot, divide by the sum of your best times on those stages, and multiply by 100. It's a ratio of totals, not an average of stage percents." },
    { q: "How many stages do I need?", a: "At least 4 of the 8 official stages (SC-101 to SC-108) in a division. Your best time on each stage counts." },
    { q: "What are the SCSA classes?", a: "Grandmaster 95% and up, Master 85%, A 75%, B 60%, C 40%, and D under 40%." },
  ],
  faq: [
    { q: "What is a stage time?", a: "Your total for the stage at one match: the best 4 of 5 strings, or the best 3 of 4 on Outer Limits. Each string is capped at 30 seconds." },
    { q: "Can my class go down?", a: "No. Your percent can drop, but once you earn a class it stays." },
    { q: "Which peak times are these?", a: "The peak stage times published on scsa.org, read on December 10, 2026. SCSA reviews them each year." },
    { q: "Is this an official SCSA tool?", a: "No. It's a free calculator from ZeroPoint, a match log for Steel Challenge, USPSA and IDPA shooters. Only SCSA sets your class." },
  ],
  handoff: { title: "All your shooting, ", accent: "one app.", line: "Matches, range days, ammo and gear.", screen: "home" },
  updated: "2026-12-10",
};

export const powerFactorTool: Tool = {
  slug: "power-factor-calculator",
  title: "USPSA power factor calculator: major and minor",
  description:
    "Power factor = bullet weight (gr) × velocity (fps) ÷ 1000. Check your load against USPSA major and minor and every IDPA division's floor. Free.",
  eyebrow: "USPSA and IDPA tool",
  h1: "Power factor calculator",
  lede: "Bullet weight and chrono velocity in. Power factor out, checked against your division.",
  card: "Bullet weight × velocity ÷ 1000, checked against USPSA major/minor and IDPA floors.",
  sport: "all",
  explain: [
    { q: "What is power factor?", a: "Power factor is bullet weight in grains times velocity in feet per second, divided by 1,000. It measures how hard a load hits, and the matches use it to set major, minor and each division's minimum." },
    { q: "What is USPSA major and minor power factor?", a: "Minor is 125 in every division. Major is 165, in Open, Limited, Limited-10, Single-Stack and Revolver. Production, Carry Optics, Limited Optics and PCC are minor only." },
    { q: "What is the IDPA power factor?", a: "IDPA sets a floor per division: 125 for SSP, ESP and CO, 165 for CDP, 105 for CCP, stock revolver and BUG, 155 for enhanced revolver, and 135 for PCC." },
  ],
  faq: [
    { q: "Is power factor rounded?", a: "No. USPSA and IDPA both drop the decimals: 164.99 is not 165." },
    { q: "How is it tested at a match?", a: "USPSA weighs one bullet and chronographs three rounds, then averages the velocity. If you fall short, more rounds can be fired and the best three averaged." },
    { q: "What if I miss major at the chrono?", a: "In USPSA, you're scored minor for the whole match if you still make 125. Under 125, you can shoot but not for score." },
    { q: "Can 9mm make major?", a: "In USPSA, only in Open (bullet at least 112 grains) and Revolver. Limited, Limited-10 and Single-Stack need .40, 10mm or .357 SIG for major." },
    { q: "Is this an official tool?", a: "No. It's a free calculator from ZeroPoint, a match log for USPSA and IDPA shooters, using USPSA rules 2026-09 and the IDPA rulebook 2026.2." },
  ],
  handoff: { title: "Know every gun's ", accent: "round count.", line: "Updated each time you log a session.", screen: "session" },
  updated: "2026-12-10",
};

/** The California FSC practice test. Questions in content/fsc.ts. */
export const fscPractice: Tool = {
  slug: "fsc-practice-test",
  title: "FSC practice test: California, 30 questions",
  description:
    "Free California FSC practice test: 30 questions in the real format, with the answer and why after each one. You need 23 to pass. No sign-up.",
  eyebrow: "California gun safety test",
  h1: "California FSC practice test",
  lede: "30 questions, like the real one. Free, no sign-up.",
  card: "30 questions in the real format, with the answer and why after each one.",
  sport: "safety",
  explain: [
    { q: "How many questions are on the FSC test?", a: "30: 10 true or false and 20 multiple choice. You need 23 right to pass, which is at least 75%." },
    { q: "What is on the FSC test?", a: "Safe handling, children and guns, storage, how guns and ammunition work, and California law on buying, carrying, self-defense and who can own a gun." },
    { q: "What if you fail the FSC test?", a: "Your $25 covers two tries. After 24 hours you can take a different version with the same instructor." },
  ],
  faq: [
    { q: "Are these the real FSC test questions?", a: "No. The real tests are confidential. We wrote these from the California DOJ study guide (2025), and every answer names the page it comes from." },
    { q: "Can I take the real FSC test online?", a: "No. A DOJ Certified Instructor gives it in person, usually at a gun shop." },
    { q: "What languages is the FSC test in?", a: "English, Spanish, Traditional and Simplified Chinese, Tagalog, Vietnamese, Korean, Dari and Armenian. This practice test is in English only." },
    { q: "How old do I have to be?", a: "18 to take the test. You generally have to be 21 to buy a gun in California, with some exceptions." },
    { q: "Is this an official test?", a: "No. It's a free study aid from ZeroPoint, a shooting log app. It isn't affiliated with the California DOJ, and it isn't legal advice." },
  ],
  handoff: { title: "New to shooting? ", accent: "Start a log.", line: "Every trip, round and dollar. Free to start.", screen: "home" },
  guide: { href: "/guides/california-firearm-safety-certificate", label: "How to get your FSC" },
  updated: "2026-12-18",
};

export const tools: Tool[] = [hitFactor, uspsaClassification, powerFactorTool, idpaScore, idpaClassifier, steelChallenge, fscPractice];

export const toolsHub = {
  title: "Free IDPA and USPSA calculators",
  description: "Free calculators for USPSA, IDPA and Steel Challenge shooters: hit factor, power factor, classification and final time. Plus a California FSC practice test.",
  h1: "Free tools for shooters.",
  lede: "Match calculators and a California FSC practice test. No sign-up.",
};

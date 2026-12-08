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
  sport: "uspsa" | "idpa";
  /** Short explainer under the tool: each heading is a question people ask. */
  explain: { q: string; a: string }[];
  faq: Faq[];
  /** The one line that hands off to the app. */
  handoff: string;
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
  handoff: "ZeroPoint does this for every stage of your match: share your results from PractiScore and see where you lost points.",
};

export const idpaScore: Tool = {
  slug: "idpa-score-calculator",
  title: "IDPA score calculator: final time with points down",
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
  handoff: "ZeroPoint does this for every stage of your match: import your PractiScore results and see where every second went.",
};

export const idpaClassifier: Tool = {
  slug: "idpa-classifier-calculator",
  title: "IDPA classifier calculator: 5x5 and class times",
  description:
    "Which IDPA class does your classifier time earn? Class times for the 5x5 and the three-stage classifier in every division, with a calculator.",
  eyebrow: "IDPA tool",
  h1: "IDPA classifier calculator",
  lede: "Pick the classifier and your division, enter your final time, see your class.",
  card: "Your class from a 5x5 or three-stage classifier time, every division.",
  sport: "idpa",
  explain: [
    { q: "What is the IDPA 5x5 classifier?", a: "A short classifier: five strings of five rounds at 10 yards. Your final time, points down included, sets your class." },
    { q: "How do class times work?", a: "Each division has a time for Master, Expert, Sharpshooter and Marksman. A final time at or under the figure earns that class; slower than Marksman is Novice." },
    { q: "Is Distinguished Master in here?", a: "No. Distinguished Master isn't earned from a classifier time." },
  ],
  faq: [
    { q: "Which class times are these?", a: "The 5x5 times effective January 1, 2020 and the three-stage classifier times effective December 1, 2018, as published by IDPA and used in the ZeroPoint app." },
    { q: "Does this classify me?", a: "No. Only a sanctioned classifier sets your IDPA class. This shows where a time would land." },
    { q: "Is this an official IDPA tool?", a: "No. It's a free calculator from ZeroPoint, a match log for IDPA and USPSA shooters." },
  ],
  handoff: "Log your classifier runs in ZeroPoint and it tracks your projected class as you practise.",
};

export const uspsaClassification: Tool = {
  slug: "uspsa-classification-calculator",
  title: "USPSA classification calculator: best 6 of 8",
  description:
    "Work out your USPSA class from your classifier percentages: best 6 of your last 8, or best 4 of 6 for a first class. Class bands included. Free.",
  eyebrow: "USPSA tool",
  h1: "USPSA classification calculator",
  lede: "Enter your classifier percentages, newest first. See the class they add up to.",
  card: "Your class from your last 8 classifier percentages.",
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
  handoff: "Log your classifier runs in ZeroPoint and it tracks your projected class in every division as you shoot.",
  updated: "2026-12-08",
};

export const tools: Tool[] = [hitFactor, uspsaClassification, idpaScore, idpaClassifier];

export const toolsHub = {
  title: "Free IDPA and USPSA calculators",
  description: "Free calculators for IDPA and USPSA shooters: hit factor, USPSA classification, IDPA final time with points down, and IDPA classifier class times.",
  h1: "Free tools for match shooters.",
  lede: "Quick answers for IDPA and USPSA. No sign-up.",
};

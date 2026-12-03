import type { Step } from "@/components/sections/steps";
import type { Faq } from "./faq";
import type { ScreenName } from "./images";
import { money, pricing } from "./site";

// The /idpa landing page: the target of the idpa.com ad (IDPA journey step 1,
// option C). Every claim was checked against the app code on 2026-11-03
// (rangeai master: IDPA batches 1–7 and the teaching layer). Say "for IDPA
// shooters", never "official"; PractiScore is only where results come from.
// Rules figures (seconds per penalty, 5x5 class times, divisions) are the
// app's own data, assets/competition/rules/idpa.json, edition 2026.2. Every
// match number is from the app's demo match (Tri-County IDPA, 106.91 s).
// The Your season view is on rangeai master but not in a released build yet
// (checked 2026-11-27 against 1.5.0+18), so this page does not show it.
// 2026-12-03: copy follows the IDPA email's order (stage breakdown, head to
// head, stage clips, range log, armory and ammo alerts), checked against the
// 1.5 release (rangeai 96fc401d): stage-by-stage and head to head are free;
// each stage against its winner, What if and stage clips are Pro. The shot
// timer isn't released, so it isn't on this page.

export const idpa = {
  campaign: "idpa",
  deepLink: "zeropoint://sport/idpa",
  /** The <title>, before the site's " — ZeroPoint". */
  title: "IDPA match analysis app for iPhone and Android",
  /** Open Graph and X card title. */
  shareTitle: "IDPA match analysis: see what each stage cost you",
  description:
    "Import your IDPA results from PractiScore and see what each stage cost you: time, points down, penalties. Head to head with anyone, plus a range log. Free.",
  /** Kept for the /get/idpa ad page; /idpa itself opens on the h1. */
  eyebrow: "IDPA app for iPhone and Android",
  h1: "See what each IDPA stage cost you.",
  lede: "Import from PractiScore. Free on iPhone and Android.",
  closing: "Your next match, in seconds.",
};

type Crop = [number, number, number, number];

/** The hero: the app first, the timer over its screen, then the flip board
    under it. Every figure is the demo match's. */
export const idpaHero = {
  timer: { label: "Match time", match: "Tri-County · CO", value: "106.91" },
  /** What the app does, one row each, with the demo match's figure as the example. */
  boardTitle: "What ZeroPoint does with your IDPA match.",
  board: [
    { label: "Stage breakdown", note: "Your costliest stage, on top.", value: "STG 2", accent: true },
    { label: "Head to head", note: "You vs anyone, stage by stage.", value: "3/6" },
    { label: "Stage clips (Pro)", note: "Rewatch every stage.", value: "PRO" },
  ],
};

/** 01: five real screens, like a store listing. The middle one leads. */
export const idpaApp: { title: string; screens: { screen: ScreenName; caption: string }[] } = {
  title: "IDPA match analysis in one app.",
  screens: [
    { screen: "idpaFullResults", caption: "Full results" },
    { screen: "idpaStage", caption: "Stage detail" },
    { screen: "idpaMatch", caption: "Your match" },
    { screen: "idpaH2h", caption: "Head to head" },
    { screen: "idpaCompete", caption: "Your class" },
  ],
};

/** 02: the match page in pieces around one number. A crop is x0, y0, x1, y1
    on the 750-wide capture. */
export const idpaMetrics: {
  title: string;
  total: { value: string; unit: string; label: string };
  pieces: { screen: ScreenName; crop: Crop; label: string }[];
  chips: { value: string; label: string; accent?: boolean }[];
} = {
  title: "Your IDPA match at a glance.",
  total: { value: "106.91", unit: "s", label: "Your match time" },
  pieces: [
    { screen: "idpaMatch", crop: [40, 560, 710, 1100], label: "Where the time went: 13th, 3rd with no points down, and the time each stage cost" },
    { screen: "idpaCompare", crop: [40, 580, 710, 910], label: "You against the winner: 106.91 s against 83.67 s" },
    { screen: "idpaFullResults", crop: [40, 804, 710, 1150], label: "Full results with your row on top: 13th, 106.91, 19 down, 3 s of penalties" },
    { screen: "idpaCompare", crop: [40, 990, 710, 1620], label: "Dana was 23.2 s faster, and by how much on each stage" },
  ],
  chips: [
    { value: "13th of 30", label: "in your division" },
    { value: "+11.0 s", label: "on Stage 2", accent: true },
    { value: "19", label: "points down" },
  ],
};

/** 03: three features, each a number, a phone and a claim. */
export const idpaChapters: {
  title: string;
  items: { tag: string; stat: string; unit: string; title: string; screen: ScreenName; notes: { title: string; body: string }[] }[];
} = {
  title: "Stage breakdown, head to head and stage clips.",
  items: [
    {
      tag: "Stage breakdown", stat: "+11.0", unit: "s", title: "What each stage cost you.", screen: "idpaMatch",
      notes: [
        { title: "Every stage", body: "Time, points down, penalties." },
        { title: "Costliest stage", body: "Your worst stage, on top." },
      ],
    },
    {
      tag: "Head to head", stat: "3", unit: "of 6", title: "Who you beat, stage by stage.", screen: "idpaH2h",
      notes: [
        { title: "Anyone", body: "The winner or a rival." },
        { title: "Free", body: "With every match." },
      ],
    },
    {
      tag: "Stage detail", stat: "10.99", unit: "s", title: "Each stage against its winner.", screen: "idpaStage",
      notes: [
        { title: "Stage clips (Pro)", body: "Rewatch each stage." },
        { title: "What if (Pro)", body: "See your new place." },
      ],
    },
  ],
};

/** 04: from posted results to the match page. */
export const idpaStepsHead = { title: "Import IDPA results in three steps." };
export const idpaSteps: Step[] = [
  { title: "Open your results", body: "Find your match in PractiScore." },
  { title: "Share to ZeroPoint", body: "Tap Share, then ZeroPoint." },
  { title: "See what each stage cost", body: "Time, points down, penalties." },
];

/** How a stage score adds up. The sum is the app's own example
    (term_examples.dart, idpaFinal): 14.21 + 4 + 3 = 21.21. */
export const idpaScoring = {
  title: "How IDPA scoring works.",
  lede: "Time + points down + penalties. Lowest wins.",
  sum: [
    { value: "14.21 s", label: "on the timer" },
    { value: "4 s", label: "4 points down" },
    { value: "3 s", label: "1 procedural" },
  ],
  total: { value: "21.21 s", label: "stage score" },
  costs: [
    { name: "Point down", cost: "1 s", note: "-1 zone: 1. -3 zone: 3. Miss: 5." },
    { name: "Procedural error (PE)", cost: "3 s", note: "Broke a stage rule." },
    { name: "Hit on a non-threat (HNT)", cost: "5 s", note: "Shot a no-shoot." },
    { name: "Flagrant penalty (FP)", cost: "10 s", note: "Gained over 3 seconds." },
    { name: "Failure to do right (FTDR)", cost: "20 s", note: "Unsportsmanlike conduct." },
  ],
};

/** 5x5 classifier times by division: the time, with points down added, at or
    under which you make each class. From the app's rules data (in effect
    since Jan 1, 2020). */
export const idpaClassTimes = {
  title: "IDPA 5x5 classifier times by division.",
  lede: "25 rounds. 10 yards. Beat the time, make the class.",
  classes: [
    { code: "MA", name: "Master" },
    { code: "EX", name: "Expert" },
    { code: "SS", name: "Sharpshooter" },
    { code: "MM", name: "Marksman" },
  ],
  rows: [
    { code: "SSP", name: "Stock Service Pistol", times: [19.07, 23.49, 29.36, 36.97] },
    { code: "ESP", name: "Enhanced Service Pistol", times: [18.75, 23.28, 28.8, 36.27] },
    { code: "CO", name: "Carry Optics", times: [18.47, 22.93, 28.39, 36.18] },
    { code: "CDP", name: "Custom Defensive Pistol", times: [19.18, 24.09, 29.92, 37.63] },
    { code: "CCP", name: "Compact Carry Pistol", times: [19.6, 24.98, 31.07, 39.26] },
    { code: "REV", name: "Revolver", times: [20.15, 26.78, 33.34, 41.91] },
    { code: "BUG", name: "Back-Up Gun", times: [23.25, 28.12, 35.43, 44.65] },
    { code: "PCC", name: "Pistol Caliber Carbine", times: [10.63, 12.98, 15.82, 18.33] },
  ],
  note: "Seconds, points down included. Slower than Marksman is Novice.",
};

/** Free against Pro for an IDPA shooter. Free and Pro lines follow
    uspsaFaq's "Is it free?" and pro.ts; keep the three in step. */
export const idpaPlans = {
  title: "Free to start. Pro when you want more.",
  free: [
    "Import your results",
    "Every stage: time, points down, penalties",
    "Head to head with any shooter",
    "Range log, guns and ammo alerts",
  ],
  pro: [
    "Each stage against its winner",
    "Stage clips next to each score",
    "What if: replay a stage, see your new place",
    "Backup, computer sync, no ads",
  ],
};

/** After the match: the rest of the app, each with a real screen. The
    screens are the site's Oct 9 captures (session, inventory, alerts). */
export const idpaRangeBag: { title: string; items: { screen: ScreenName; title: string; body: string }[] } = {
  title: "Your range log, armory and ammo, too.",
  items: [
    { screen: "session", title: "Range log", body: "Rounds, gun, range, cost." },
    { screen: "inventory", title: "Armory", body: "Every gun and round on hand." },
    { screen: "lowstock", title: "Ammo and cleaning alerts", body: "Low ammo. Cleaning due." },
  ],
};

/** The app's featureList in the page's JSON-LD, in the email's order. */
export const idpaFeatureList = [
  "Import IDPA match results",
  "Stage breakdown: time, points down and penalties",
  "Head to head with any shooter",
  "Stage video clips (Pro)",
  "Range log",
  "Armory and ammo inventory",
  "Low-ammo and cleaning alerts",
];

/** The questions a new IDPA shooter searches for; also the page's FAQPage data. */
export function idpaFaq(matchesLive: boolean): Faq[] {
  return [
    {
      q: "How is IDPA scored?",
      a: "Time + 1 s per point down + penalties, per stage. Lowest total wins.",
    },
    {
      q: "What is a point down?",
      a: "A hit outside the centre zone costs 1 or 3, a miss 5. Each adds 1 second.",
    },
    {
      q: "What do PE, HNT, FP and FTDR mean?",
      a: "Seconds added: PE 3, HNT 5, FP 10, FTDR 20.",
    },
    {
      q: "What are the IDPA classes?",
      a: "Novice, Marksman, Sharpshooter, Expert, Master, Distinguished Master. One per division.",
    },
    {
      q: "What are the IDPA divisions?",
      a: "Eight: SSP, ESP, CO, CDP, CCP, REV, BUG and PCC.",
    },
    {
      q: "How does the 5x5 classifier work?",
      a: "25 rounds at 10 yards. Your time, points down included, sets your class.",
    },
    {
      q: "Can I import from PractiScore?",
      a: `${matchesLive ? "Yes." : "Yes, in the next update."} In PractiScore, tap Share, then ZeroPoint.`,
    },
    {
      q: "Can I add video of my stages?",
      a: "Yes, with Pro.",
    },
    {
      q: "Does ZeroPoint track my guns and ammo too?",
      a: "Yes. Range log, armory, and low-ammo and cleaning alerts.",
    },
    {
      q: "Is there an IDPA app for Android?",
      a: "Yes. iPhone and Android, same log on both.",
    },
    {
      q: "Is ZeroPoint free?",
      a: `Yes. Pro is ${money(pricing.monthly)} a month or ${money(pricing.yearly)} a year, with a ${pricing.trialDays}-day free trial.`,
    },
  ];
}

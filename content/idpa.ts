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

export const idpa = {
  campaign: "idpa",
  deepLink: "zeropoint://sport/idpa",
  /** Under 60 characters with the " — ZeroPoint" suffix; leads with the
      search people make ("IDPA app") and the match words they add to it. */
  title: "IDPA app: match results, points down and class",
  /** About 150 characters, so search results show all of it. */
  description:
    "Import your IDPA results from PractiScore and see your place, time, points down and penalties on every stage, and your class. Free on iPhone and Android.",
  /** The title on a shared link (Open Graph and X). */
  shareTitle: "ZeroPoint for IDPA: your match, explained",
  /** Kept for the /get/idpa ad page; /idpa itself opens on the h1. */
  eyebrow: "IDPA app for iPhone and Android",
  h1: "Your IDPA match, explained.",
  lede: "An IDPA app for iPhone and Android. Import your PractiScore results and see where every second went.",
  closing: "Your next match, in seconds.",
};

type Crop = [number, number, number, number];

/** The hero: the app first, the timer over its screen, then the flip board
    under it. Every figure is the demo match's. */
export const idpaHero = {
  timer: { label: "Match time", match: "Tri-County · CO", value: "106.91" },
  /** What the app does, one row each, with the demo match's figure as the example. */
  boardTitle: "What ZeroPoint does with IDPA results.",
  board: [
    { label: "Imports your match from PractiScore", note: "Share or paste the results. Your place shows first.", value: "13/30" },
    { label: "Shows where your time went", note: "Shooting time, points down and penalties for every stage.", value: "STG 2", accent: true },
    { label: "Compares you with anyone", note: "You against the winner or any shooter, stage by stage.", value: "23.20" },
  ],
};

/** 01: five real screens, like a store listing. The middle one leads. */
export const idpaApp: { title: string; screens: { screen: ScreenName; caption: string }[] } = {
  title: "IDPA scores, stages and class in one app.",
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
  title: "Your IDPA stats at a glance.",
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
  title: "Your IDPA score, place and gap.",
  items: [
    {
      tag: "Your time", stat: "106.91", unit: "s", title: "Your score is your time.", screen: "idpaMatch",
      notes: [
        { title: "Stage by stage", body: "Time on the timer, plus 1 s per point down, plus penalties." },
        { title: "Costliest stage", body: "The stage that cost you most, on top." },
      ],
    },
    {
      tag: "Your place", stat: "13th", unit: "of 30", title: "Your place in your division.", screen: "idpaFullResults",
      notes: [
        { title: "Full results", body: "Your row on top of the PractiScore results." },
        { title: "Division or overall", body: "Switch with one tap." },
      ],
    },
    {
      tag: "Head to head", stat: "23.2", unit: "s", title: "The gap to the winner.", screen: "idpaCompare",
      notes: [
        { title: "Anyone in the results", body: "Every stage lined up: who was faster, and by how much." },
        { title: "What if (Pro)", body: "Replay a stage and see your new place." },
      ],
    },
  ],
};

/** 04: from posted results to the match page. */
export const idpaStepsHead = { title: "Import IDPA results in three steps." };
export const idpaSteps: Step[] = [
  { title: "Open your results", body: "Find your match in PractiScore once scores post." },
  { title: "Share to ZeroPoint", body: "Tap Share, then ZeroPoint. Or paste the results table." },
  { title: "See where the time went", body: "Every stage split into time, points down and penalties." },
];

/** How a stage score adds up. The sum is the app's own example
    (term_examples.dart, idpaFinal): 14.21 + 4 + 3 = 21.21. */
export const idpaScoring = {
  title: "How IDPA scoring works.",
  lede: "Lowest time wins. Each stage is your time, plus 1 second per point down, plus penalties.",
  sum: [
    { value: "14.21 s", label: "on the timer" },
    { value: "4 s", label: "4 points down" },
    { value: "3 s", label: "1 procedural" },
  ],
  total: { value: "21.21 s", label: "stage score" },
  costs: [
    { name: "Point down", cost: "1 s", note: "The -1 zone is 1, the -3 zone is 3, a miss is 5." },
    { name: "Procedural error (PE)", cost: "3 s", note: "Breaking a stage procedure or cover rule." },
    { name: "Hit on a non-threat (HNT)", cost: "5 s", note: "Hitting a target you shouldn’t shoot." },
    { name: "Flagrant penalty (FP)", cost: "10 s", note: "An infraction that gained over 3 seconds." },
    { name: "Failure to do right (FTDR)", cost: "20 s", note: "Gross unsportsmanlike conduct." },
  ],
};

/** 5x5 classifier times by division: the time, with points down added, at or
    under which you make each class. From the app's rules data (in effect
    since Jan 1, 2020). */
export const idpaClassTimes = {
  title: "IDPA 5x5 classifier times by division.",
  lede: "25 rounds at 10 yards in four strings. Shoot at or under a time, points down included, to make that class.",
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
  note: "Seconds, in effect since January 1, 2020. Slower than Marksman is Novice. ZeroPoint shows your class and the time for the next one.",
};

/** Free against Pro for an IDPA shooter. Free and Pro lines follow
    uspsaFaq's "Is it free?" and pro.ts; keep the three in step. */
export const idpaPlans = {
  title: "Free to start. Pro when you want more.",
  free: [
    "Import from PractiScore",
    "Every stage: time, points down, penalties",
    "Head to head with any shooter",
  ],
  pro: [
    "What if: replay a stage, see your new place",
    "Each stage against its winner",
    "Backup, computer sync, no ads",
  ],
};

/** The questions a new IDPA shooter searches for; also the page's FAQPage data. */
export function idpaFaq(matchesLive: boolean): Faq[] {
  return [
    {
      q: "How is IDPA scored?",
      a: "Your score is your time. Each stage is your shooting time, plus 1 second for every point down, plus any penalties. Add up the stages and the lowest time wins.",
    },
    {
      q: "What is a point down?",
      a: "A hit outside the centre zone of the target costs 1 or 3 points, and a miss costs 5. Each point down adds 1 second to your stage time.",
    },
    {
      q: "What do PE, HNT, FP and FTDR mean?",
      a: "Penalties in seconds: procedural error (PE) 3, hit on a non-threat (HNT) 5, flagrant penalty (FP) 10, failure to do right (FTDR) 20.",
    },
    {
      q: "What are the IDPA classes?",
      a: "Novice, Marksman, Sharpshooter, Expert, Master and Distinguished Master. You hold a class in each division and move up with a faster classifier or a match promotion.",
    },
    {
      q: "What are the IDPA divisions?",
      a: "There are eight: Stock Service Pistol (SSP), Enhanced Service Pistol (ESP), Carry Optics (CO), Custom Defensive Pistol (CDP), Compact Carry Pistol (CCP), Revolver (REV), Back-Up Gun (BUG) and Pistol Caliber Carbine (PCC). ZeroPoint tracks your class in each.",
    },
    {
      q: "How does the 5x5 classifier work?",
      a: "25 rounds at 10 yards in four strings. Your time with points down added sets your class. Log a run in ZeroPoint to see yours.",
    },
    {
      q: "How do I find my IDPA classification?",
      a: "Shoot the 5x5 classifier and compare your time, points down included, with the class times for your division. ZeroPoint shows your class in each division and the time you need for the next one.",
    },
    {
      q: "Can I import my IDPA results from PractiScore?",
      a: `${matchesLive ? "Yes." : "Yes, in the next update."} Open your match results in PractiScore, tap Share and choose ZeroPoint. No file? Copy your place and times from the posted sheet.`,
    },
    {
      q: "Is there an IDPA app for Android?",
      a: "Yes. ZeroPoint is on iPhone and Android, with the same log on both.",
    },
    {
      q: "Is ZeroPoint free?",
      a: `Yes. Importing matches, your match page and head to head are free. Pro (${money(pricing.monthly)} a month or ${money(pricing.yearly)} a year in the US, with a ${pricing.trialDays}-day free trial) adds what-ifs, your stages against the stage winner, cloud backup and no ads.`,
    },
  ];
}

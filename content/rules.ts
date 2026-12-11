// Scoring rules the tool pages use. Copied from the app's own rules data
// (rangeai assets/competition/rules/idpa.json and uspsa.json, version
// 2026-10.1: IDPA rulebook 2026.2, USPSA 2026), so the site and the app give
// the same answer. Update both together.

export type ClassRow = [code: string, maxSeconds: number];

export const idpaRules = {
  edition: "2026.2",
  divisions: [
    { code: "SSP", name: "Stock Service Pistol" },
    { code: "ESP", name: "Enhanced Service Pistol" },
    { code: "CDP", name: "Custom Defensive Pistol" },
    { code: "CCP", name: "Compact Carry Pistol" },
    { code: "CO", name: "Carry Optics" },
    { code: "REV", name: "Revolver" },
    { code: "BUG", name: "Back-Up Gun" },
    { code: "PCC", name: "Pistol Caliber Carbine" },
  ],
  classNames: { MA: "Master", EX: "Expert", SS: "Sharpshooter", MM: "Marksman", NV: "Novice" } as Record<string, string>,
  secondsPerPointDown: 1,
  missPointsDown: 5,
  penaltySeconds: { procedural: 3, nonThreat: 5, flagrant: 10, ftdr: 20 },
  /** Fastest class first; a time at or under the figure earns that class. */
  classifiers: {
    fiveByFive: {
      label: "5x5 classifier",
      effective: "January 1, 2020",
      thresholds: {
        CDP: [["MA", 19.18], ["EX", 24.09], ["SS", 29.92], ["MM", 37.63]],
        ESP: [["MA", 18.75], ["EX", 23.28], ["SS", 28.8], ["MM", 36.27]],
        CO: [["MA", 18.47], ["EX", 22.93], ["SS", 28.39], ["MM", 36.18]],
        SSP: [["MA", 19.07], ["EX", 23.49], ["SS", 29.36], ["MM", 36.97]],
        CCP: [["MA", 19.6], ["EX", 24.98], ["SS", 31.07], ["MM", 39.26]],
        REV: [["MA", 20.15], ["EX", 26.78], ["SS", 33.34], ["MM", 41.91]],
        BUG: [["MA", 23.25], ["EX", 28.12], ["SS", 35.43], ["MM", 44.65]],
        PCC: [["MA", 10.63], ["EX", 12.98], ["SS", 15.82], ["MM", 18.33]],
      } as Record<string, ClassRow[]>,
    },
    standard: {
      label: "Standard classifier (three stages)",
      effective: "December 1, 2018",
      thresholds: {
        CDP: [["MA", 75], ["EX", 100], ["SS", 150], ["MM", 240]],
        ESP: [["MA", 72], ["EX", 95], ["SS", 140], ["MM", 225]],
        CO: [["MA", 72], ["EX", 95], ["SS", 140], ["MM", 225]],
        SSP: [["MA", 73], ["EX", 96], ["SS", 142], ["MM", 232]],
        CCP: [["MA", 78], ["EX", 103], ["SS", 155], ["MM", 248]],
        REV: [["MA", 83], ["EX", 110], ["SS", 165], ["MM", 263]],
        BUG: [["MA", 89], ["EX", 118], ["SS", 177], ["MM", 283]],
        PCC: [["MA", 45], ["EX", 56.25], ["SS", 67.5], ["MM", 78.75]],
      } as Record<string, ClassRow[]>,
    },
  },
};

export type IdpaClassifierKey = keyof typeof idpaRules.classifiers;

export const uspsaRules = {
  edition: "2026",
  /** Points per hit by power factor. Steel is 5 either way. */
  targetPoints: { major: { A: 5, C: 4, D: 2 }, minor: { A: 5, C: 3, D: 1 } },
  penalty: 10,
  /** Divisions that are scored minor only. */
  minorOnly: ["PROD", "CO", "LO", "PCC"],
  powerFactor: { major: 165, minor: 125 },
  /** Lowest classifier percent for each class. */
  classBands: [["GM", 95], ["M", 85], ["A", 75], ["B", 60], ["C", 40], ["D", 2]] as [string, number][],
  classNames: { GM: "Grandmaster", M: "Master", A: "A", B: "B", C: "C", D: "D" } as Record<string, string>,
  /** The 2025 classification system (USPSA Club Resources): at least 4
      different classifiers; a first class from the best 4 of the most
      recent 6, every later one from the best 6 of the most recent 8; each
      score capped at 110 %; a score more than 20 points above the top of
      your current class is held for review; a class never drops. */
  classification: { minValid: 4, bestOf: 6, mostRecent: 8, initialBestOf: 4, initialMostRecent: 6, ceiling: 110, flagMargin: 20 },
  classificationSource: { edition: "USPSA Classification System (April 2025 update)", url: "clubs.uspsa.org/classification-and-activity/classification-systems/uspsa-classification-system" },
};

/** Steel Challenge (SCSA). Rulebook edition 2026-09 (effective 2026-09-01,
    rules.uspsa.org/scsa); peak times and the classification method from
    scsa.org/classification, read 2026-12-10. Sources: docs/seo/fact-sources.md. */
export const scsaRules = {
  edition: "2026-09",
  effective: "September 1, 2026",
  source: "https://scsa.org/classification",
  rulebookUrl: "https://rules.uspsa.org/scsa",
  /** The peak table carries no date; this is the day it was read. */
  peaksEffective: "as published on scsa.org, December 10, 2026",
  divisions: [
    { code: "RFPO", name: "Rimfire Pistol Optics" },
    { code: "RFPI", name: "Rimfire Pistol Iron" },
    { code: "RFRO", name: "Rimfire Rifle Optics" },
    { code: "RFRI", name: "Rimfire Rifle Iron" },
    { code: "PCCO", name: "PCC Optics" },
    { code: "PCCI", name: "PCC Iron" },
    { code: "OPN", name: "Open" },
    { code: "LTD", name: "Limited" },
    { code: "LO", name: "Limited Optics" },
    { code: "CO", name: "Carry Optics" },
    { code: "PROD", name: "Production" },
    { code: "SS", name: "Single Stack" },
    { code: "OSR", name: "Optical Sight Revolver" },
    { code: "ISR", name: "Iron Sight Revolver" },
    { code: "RRO", name: "Rimfire Revolver Optics" },
    { code: "RRI", name: "Rimfire Revolver Irons" },
  ],
  stages: [
    { code: "SC-101", name: "5 to Go", strings: 5, counted: 4 },
    { code: "SC-102", name: "Showdown", strings: 5, counted: 4 },
    { code: "SC-103", name: "Smoke & Hope", strings: 5, counted: 4 },
    { code: "SC-104", name: "Outer Limits", strings: 4, counted: 3 },
    { code: "SC-105", name: "Accelerator", strings: 5, counted: 4 },
    { code: "SC-106", name: "The Pendulum", strings: 5, counted: 4 },
    { code: "SC-107", name: "Speed Option", strings: 5, counted: 4 },
    { code: "SC-108", name: "Roundabout", strings: 5, counted: 4 },
  ],
  /** Peak stage times in seconds, by division and stage. */
  peaks: {
    RFPO: { "SC-101": 8.75, "SC-102": 7.5, "SC-103": 7, "SC-104": 11.5, "SC-105": 8.5, "SC-106": 9.5, "SC-107": 10, "SC-108": 7.5 },
    RFPI: { "SC-101": 10.5, "SC-102": 9, "SC-103": 8, "SC-104": 13, "SC-105": 9.25, "SC-106": 11, "SC-107": 11, "SC-108": 8.25 },
    RFRO: { "SC-101": 9.5, "SC-102": 7, "SC-103": 7, "SC-104": 10.75, "SC-105": 8.5, "SC-106": 9, "SC-107": 9, "SC-108": 7 },
    RFRI: { "SC-101": 9.75, "SC-102": 7.5, "SC-103": 7.5, "SC-104": 12, "SC-105": 9, "SC-106": 9.75, "SC-107": 10, "SC-108": 7.5 },
    PCCO: { "SC-101": 9.5, "SC-102": 7, "SC-103": 7, "SC-104": 11.25, "SC-105": 8.75, "SC-106": 9, "SC-107": 9.5, "SC-108": 7.5 },
    PCCI: { "SC-101": 10.75, "SC-102": 8.5, "SC-103": 7.75, "SC-104": 12.25, "SC-105": 9.5, "SC-106": 10.5, "SC-107": 11, "SC-108": 8 },
    OPN: { "SC-101": 11.25, "SC-102": 9.5, "SC-103": 8.5, "SC-104": 12.5, "SC-105": 10.5, "SC-106": 11.25, "SC-107": 11.5, "SC-108": 8.5 },
    LTD: { "SC-101": 12.5, "SC-102": 9.5, "SC-103": 9.5, "SC-104": 13.5, "SC-105": 10.5, "SC-106": 12.5, "SC-107": 12.5, "SC-108": 9.5 },
    LO: { "SC-101": 12.25, "SC-102": 9.5, "SC-103": 9.5, "SC-104": 13.5, "SC-105": 10.75, "SC-106": 12.25, "SC-107": 12.25, "SC-108": 9.5 },
    CO: { "SC-101": 12.5, "SC-102": 9.75, "SC-103": 10, "SC-104": 13.75, "SC-105": 11, "SC-106": 12.75, "SC-107": 13, "SC-108": 9.75 },
    PROD: { "SC-101": 13, "SC-102": 10, "SC-103": 10, "SC-104": 14, "SC-105": 11.5, "SC-106": 13, "SC-107": 13, "SC-108": 10 },
    SS: { "SC-101": 13.25, "SC-102": 10.5, "SC-103": 10.25, "SC-104": 14.75, "SC-105": 11.75, "SC-106": 13.5, "SC-107": 13.5, "SC-108": 10.5 },
    OSR: { "SC-101": 12.25, "SC-102": 10.5, "SC-103": 10, "SC-104": 14.25, "SC-105": 12.75, "SC-106": 13.5, "SC-107": 12.75, "SC-108": 10.5 },
    ISR: { "SC-101": 13.5, "SC-102": 12, "SC-103": 10.5, "SC-104": 15.75, "SC-105": 13, "SC-106": 14.25, "SC-107": 14, "SC-108": 11 },
    RRO: { "SC-101": 9.75, "SC-102": 8.25, "SC-103": 7.75, "SC-104": 12.75, "SC-105": 9.5, "SC-106": 10.5, "SC-107": 11, "SC-108": 8.25 },
    RRI: { "SC-101": 11.5, "SC-102": 10, "SC-103": 9, "SC-104": 14.25, "SC-105": 10.25, "SC-106": 12, "SC-107": 12, "SC-108": 9 },
  } as Record<string, Record<string, number>>,
  classBands: [["GM", 95], ["M", 85], ["A", 75], ["B", 60], ["C", 40], ["D", 0]] as [string, number][],
  classNames: { GM: "Grandmaster", M: "Master", A: "A", B: "B", C: "C", D: "D" } as Record<string, string>,
  classification: {
    minStages: 4,
    summary: "You need at least 4 of the 8 stages in a division. Your best time on each stage counts. Stages scored at the 30-second default are left out. Your class never goes down, though your percent can.",
  },
  penalties: { miss: 3, maxString: 30 },
};

/** Power factor floors. USPSA Competition Rules 2026-09, Appendix C2 and
    D1–D9; IDPA Rulebook 2026.2, 8.3.4. Bullet weight (gr) × velocity (fps)
    ÷ 1000, decimals dropped in both. Sources: docs/seo/fact-sources.md. */
export const powerFactorRules = {
  uspsa: {
    divisions: [
      { code: "OPN", name: "Open", minor: 125, major: 165, majorNote: "no caliber minimum; bullet at least 112 gr" },
      { code: "LTD", name: "Limited", minor: 125, major: 165, majorNote: ".40, 10mm or .357 SIG" },
      { code: "L10", name: "Limited-10", minor: 125, major: 165, majorNote: ".40, 10mm or .357 SIG" },
      { code: "PROD", name: "Production", minor: 125, major: null },
      { code: "SS", name: "Single-Stack", minor: 125, major: 165, majorNote: ".40, 10mm or .357 SIG" },
      { code: "REV", name: "Revolver", minor: 125, major: 165, majorNote: "no caliber minimum" },
      { code: "CO", name: "Carry Optics", minor: 125, major: null },
      { code: "LO", name: "Limited Optics", minor: 125, major: null },
      { code: "PCC", name: "PCC", minor: 125, major: null, maxFps: 1600 },
    ] as { code: string; name: string; minor: number; major: number | null; majorNote?: string; maxFps?: number }[],
  },
  idpa: {
    divisions: [
      { code: "SSP", name: "Stock Service Pistol (SSP)", floor: 125 },
      { code: "ESP", name: "Enhanced Service Pistol (ESP)", floor: 125 },
      { code: "CDP", name: "Custom Defensive Pistol (CDP)", floor: 165 },
      { code: "CCP", name: "Compact Carry Pistol (CCP)", floor: 105 },
      { code: "CO", name: "Carry Optics (CO)", floor: 125 },
      { code: "REV-S", name: "Stock Revolver (REV)", floor: 105 },
      { code: "REV-E", name: "Enhanced Revolver (REV)", floor: 155 },
      { code: "BUG", name: "Back-Up Gun (BUG)", floor: 105 },
      { code: "PCC", name: "Pistol Caliber Carbine (PCC)", floor: 135 },
    ] as { code: string; name: string; floor: number }[],
  },
};

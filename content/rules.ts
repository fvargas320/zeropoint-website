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
};

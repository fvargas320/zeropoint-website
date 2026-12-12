// Matches section. Wording follows rangeai docs/marketing/neutral-import-copy.md:
// describe adding match results, not a named scoring service.

export const matchesCopy = {
  eyebrow: "Matches",
  title: "See exactly where the points went.",
  lede: "Import a match and see what each stage cost you.",
  sports: [
    { label: "USPSA", href: "/uspsa" },
    { label: "IDPA", href: "/idpa" },
    { label: "Steel Challenge", href: "/guides/steel-challenge" },
  ] as { label: string; href?: string }[],
};

// An illustrative stage (labelled "Example" on the page). The numbers agree:
// 175 − 14 − 20 − 4 = 137 points; 137 / 21.34 s = 6.42 hit factor.
export const exampleStage = {
  name: "Stage 4",
  rows: [
    { label: "Possible points", value: 175, kind: "total" as const },
    { label: "C and D hits", value: -14, kind: "loss" as const },
    { label: "Misses", value: -20, kind: "loss" as const },
    { label: "Procedural", value: -4, kind: "loss" as const },
    { label: "Stage points", value: 137, kind: "result" as const },
  ],
};

export const exampleStats = [
  { label: "Hit factor", value: 6.42, decimals: 2 },
  { label: "Points down", value: -38, decimals: 0 },
  { label: "vs stage winner", value: 82.4, decimals: 1, suffix: "%" },
];

// How results get in (checked against origin/master, competition import):
// the share extension, .psc / results-page files and pasted tables are free;
// PDF and photo import are Pro.
export const importSteps = [
  {
    title: "Share from your scoring app",
    body: "Open your match results and tap Share, then ZeroPoint. Or add a .psc match file or a saved results page.",
  },
  {
    title: "Every stage, read for you",
    body: "Hits, time, penalties and hit factor for each stage, filed with the rest of your range log.",
  },
  {
    title: "See where the points went",
    body: "What cost you the most, how you stack up against the field, and the drills to fix it.",
  },
];

// What you see for an imported match. Free and Pro split as the app does it.


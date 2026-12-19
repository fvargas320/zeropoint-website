// The live-fire test for a state carry permit, as numbers: the page table,
// the score calculator and the printable (scripts/printables.ts) all read
// these, so they can't disagree. The state picker's short facts are at the
// end. No imports: the PDF script runs this file
// directly with Node. Sources: docs/seo/fact-sources.md ("Carry tests").

export type CarryStage = { yards: number; rounds: number };
export type CarryTest = {
  state: string;
  /** Short key for analytics and the printable's file name. */
  key: string;
  /** The page's slug under /drills. */
  page: string;
  target: string;
  /** Passing score, as a percent of the rounds fired. */
  passPercent: number;
  stages: CarryStage[];
};

export const newJersey: CarryTest = {
  state: "New Jersey",
  key: "new-jersey",
  page: "new-jersey-ccw-shooting-test",
  target: "FBI Q target",
  passPercent: 80,
  stages: [
    { yards: 3, rounds: 10 },
    { yards: 5, rounds: 10 },
    { yards: 7, rounds: 10 },
    { yards: 10, rounds: 10 },
    { yards: 15, rounds: 10 },
  ],
};

export const illinois: CarryTest = {
  state: "Illinois",
  key: "illinois",
  page: "illinois-concealed-carry-shooting-test",
  target: "B-27 silhouette target",
  passPercent: 70,
  stages: [
    { yards: 5, rounds: 10 },
    { yards: 7, rounds: 10 },
    { yards: 10, rounds: 10 },
  ],
};

export const totalRounds = (t: CarryTest) => t.stages.reduce((n, s) => n + s.rounds, 0);
/** Hits needed to pass. */
export const hitsToPass = (t: CarryTest) => Math.ceil((totalRounds(t) * t.passPercent) / 100);

/** One state in the picker on /drills/carry-permit-shooting-test. Only states
    whose own law or rule we have read (docs/seo/fact-sources.md). */
export type CarryState = {
  key: string;
  name: string;
  /** The big line: the score, or who decides. */
  headline: string;
  facts: [string, string][];
  links?: { href: string; label: string }[];
};

export const carryStates: CarryState[] = [
  {
    key: "arkansas",
    name: "Arkansas",
    headline: "35 of 50 hits",
    facts: [["License", "Enhanced concealed handgun license"], ["Distance", "20 at 3 yd, 20 at 7 yd, 10 at 15 yd"], ["Target", "B-27"], ["Time limit", "Yes"], ["Holster", "No, from the ready position"]],
    links: [{ href: "/guides/b27-target", label: "B-27 target and printable" }],
  },
  {
    key: "california",
    name: "California",
    headline: "23 of 30 questions",
    facts: [["To buy a gun", "A written safety test, the FSC"], ["Cost", "$25 for two tries"], ["To carry", "A separate license. Ask your sheriff or police chief"]],
    links: [{ href: "/tools/fsc-practice-test", label: "Take the free practice test" }, { href: "/guides/california-firearm-safety-certificate", label: "How to get your FSC" }],
  },
  {
    key: "florida",
    name: "Florida",
    headline: "No set score",
    facts: [["Test", "An instructor has to see you handle and fire a gun safely"]],
  },
  {
    key: "illinois",
    name: "Illinois",
    headline: "21 of 30 hits",
    facts: [["Distance", "10 each at 5, 7 and 10 yd"], ["Target", "B-27"], ["Time limit", "None in state law"], ["Holster", "Not in state law"]],
    links: [{ href: "/drills/illinois-concealed-carry-shooting-test", label: "Illinois test and score calculator" }, { href: "/guides/b27-target", label: "B-27 target and printable" }],
  },
  {
    key: "michigan",
    name: "Michigan",
    headline: "No set score",
    facts: [["Rounds", "At least 30"], ["Range time", "At least 3 hours"]],
  },
  {
    key: "minnesota",
    name: "Minnesota",
    headline: "Your instructor decides",
    facts: [["Test", "A shooting test is required, but the law doesn't set it"]],
  },
  {
    key: "missouri",
    name: "Missouri",
    headline: "15 of 20 hits",
    facts: [["Distance", "All at 7 yd"], ["Target", "B-27 or similar"]],
    links: [{ href: "/guides/b27-target", label: "B-27 target and printable" }],
  },
  {
    key: "nebraska",
    name: "Nebraska",
    headline: "70% of 30 rounds",
    facts: [["Distance", "6 at 3 ft, 12 at 9 ft, 6 at 15 ft, 6 at 21 ft"], ["Target", "FBI Q"], ["Time limit", "No"], ["Holster", "For some shots"]],
    links: [{ href: "/guides/fbi-q-target", label: "FBI Q target and printable" }],
  },
  {
    key: "new-jersey",
    name: "New Jersey",
    headline: "40 of 50 hits",
    facts: [["Distance", "10 each at 3, 5, 7, 10 and 15 yd"], ["Target", "FBI Q"], ["Time limit", "No"], ["Holster", "Yes, concealed, every string"]],
    links: [{ href: "/drills/new-jersey-ccw-shooting-test", label: "New Jersey test and score calculator" }, { href: "/guides/fbi-q-target", label: "FBI Q target and printable" }],
  },
  {
    key: "ohio",
    name: "Ohio",
    headline: "No set score",
    facts: [["Range time", "At least 2 hours, with live fire"]],
  },
  {
    key: "tennessee",
    name: "Tennessee",
    headline: "70 of 100 points",
    facts: [["Permit", "Enhanced handgun carry permit"], ["Distance", "20 at 3 yd, 20 at 5 yd, 10 at 7 yd"], ["Target", "B-29"], ["Scoring", "2 points from the 7 ring in, 1 elsewhere on the silhouette"]],
  },
  {
    key: "texas",
    name: "Texas",
    headline: "70% to pass",
    facts: [["Tries", "Three in 12 months"], ["Course", "Set by the state. Ask your instructor for the current one"]],
  },
];

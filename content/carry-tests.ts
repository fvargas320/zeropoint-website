// The live-fire test for a state carry permit, as numbers: the page table,
// the score calculator and the printable (scripts/printables.ts) all read
// these, so they can't disagree. No imports: the PDF script runs this file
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

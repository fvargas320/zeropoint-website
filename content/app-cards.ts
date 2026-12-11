import type { AppCardContent } from "@/components/sections/app-card/app-card";

// The app hand-off card for each calculator and guide: a real 1.5 screen
// that does the same job automatically, and one short line. Only released
// features (no shot timer). Guides also say which body section the card
// follows (0 = after the first section).

export const toolCards: Record<string, AppCardContent> = {
  "hit-factor-calculator": { screen: "uspsaMatch", line: "This is one stage. Import your match and ZeroPoint scores all of them, and shows where the points went." },
  "idpa-score-calculator": { screen: "idpaMatch", line: "This is one stage. Import your match and ZeroPoint shows the time every stage cost you." },
  "uspsa-classification-calculator": { screen: "uspsaClass", line: "Log your classifiers and ZeroPoint keeps your projected class up to date, with the runs that get you to the next one." },
  "idpa-classifier-calculator": { screen: "idpaClass", line: "Log your 5x5 runs and ZeroPoint projects your class and the time you need for the next one." },
  "steel-challenge-calculator": { screen: "uspsaImport", line: "Import your Steel Challenge results from PractiScore and keep every stage time, match after match." },
  "power-factor-calculator": { screen: "inventory", line: "Keep your ammo and guns in ZeroPoint. Rounds come off your stock as you log, with an alert before you run low." },
};

export const guideCards: Record<string, AppCardContent & { after: number }> = {
  "uspsa-target-dimensions": { screen: "uspsaMatch", line: "Import your match and ZeroPoint shows where every C, D and miss cost you, stage by stage.", after: 2 },
  "idpa-target-dimensions": { screen: "idpaStage", line: "Import your match and ZeroPoint shows the points down and seconds each stage cost you.", after: 2 },
  "practiscore-results": { screen: "uspsaImport", line: "Share your results from PractiScore to ZeroPoint in three taps and get the stage-by-stage breakdown.", after: 1 },
  "idpa-vs-uspsa": { screen: "idpaMatch", line: "Shoot both? ZeroPoint imports USPSA and IDPA results and keeps each sport's class and history.", after: 1 },
  "uspsa-divisions": { screen: "uspsaClass", line: "ZeroPoint projects your USPSA class in every division you shoot, from your classifier runs.", after: 0 },
  "steel-challenge": { screen: "uspsaImport", line: "Import your Steel Challenge results from PractiScore and keep every stage time in one place.", after: 2 },
  "idpa-divisions-and-classes": { screen: "idpaClass", line: "Log your 5x5 runs and ZeroPoint projects your IDPA class and the time you need for the next one.", after: 3 },
  "how-often-to-clean-your-gun": { screen: "lowstock", line: "Log your range days and ZeroPoint counts the rounds per gun and reminds you when maintenance is due.", after: 0 },
  "best-shooting-log-apps": { screen: "session", line: "A session in ZeroPoint: rounds, cost, firearm and target photos, logged in seconds, even with no signal.", after: 0 },
  "match-results-apps": { screen: "uspsaMatch", line: "Import a match and ZeroPoint shows your biggest costs: time, penalties and hits, stage by stage.", after: 0 },
};

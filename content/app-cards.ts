import type { AppCardContent } from "@/components/sections/app-card/app-card";

// The app hand-off card for each calculator and guide: a real 1.5 screen
// that does the same job automatically, a headline (10 words at most) and
// one short line. Only released features (no shot timer). Guides also say
// which body section the card follows (0 = after the first section).

const everyStage = { title: "Every stage, scored for you.", line: "Import your match and see where the points went." };
const stageTimes = { title: "Every stage time, in one place.", line: "Import your Steel Challenge results from PractiScore." };

export const toolCards: Record<string, AppCardContent> = {
  "hit-factor-calculator": { screen: "uspsaMatch", ...everyStage },
  "idpa-score-calculator": { screen: "idpaMatch", title: "Every stage, scored for you.", line: "Import your match and see the time each stage cost." },
  "uspsa-classification-calculator": { screen: "uspsaClass", title: "Your class, kept up to date.", line: "Log classifiers and see the runs that get you to the next class." },
  "idpa-classifier-calculator": { screen: "idpaClass", title: "Your IDPA class, kept up to date.", line: "Log your 5x5 runs and see the time you need next." },
  "steel-challenge-calculator": { screen: "uspsaImport", ...stageTimes },
  "power-factor-calculator": { screen: "inventory", title: "Never run out of ammo.", line: "Rounds come off your stock as you log, with a low-stock alert." },
};

// Under the FSC practice test's result: someone about to buy a first gun.
export const quizCard: AppCardContent = { screen: "session", title: "Log your first range trip.", line: "Rounds, cost and your gun, saved in seconds. Free to start." };

// Drill pages are keyed "drills/<slug>" ("drills/hub" for /drills).
export const guideCards: Record<string, AppCardContent & { after: number }> = {
  "drills/hub": { screen: "train", title: "Your drill times, tracked.", line: "Log Bill Drill, El Presidente and Dot Torture runs and keep your personal bests.", after: 1 },
  "drills/bill-drill": { screen: "train", title: "Beat your Bill Drill time.", line: "Log every run in ZeroPoint and keep your personal best.", after: 2 },
  "drills/mozambique-drill": { screen: "train", title: "Track every run.", line: "Log your drills in ZeroPoint and keep your personal bests.", after: 1 },
  "drills/el-presidente": { screen: "train", title: "Beat your El Presidente time.", line: "Log every run in ZeroPoint and keep your personal best.", after: 2 },
  "drills/dot-torture": { screen: "train", title: "Track your Dot Torture score.", line: "Log every run in ZeroPoint and keep your personal best.", after: 2 },
  "drills/carry-permit-shooting-test": { screen: "session", title: "Log your practice trips.", line: "Rounds, cost, gun and target photos, saved in seconds.", after: 0 },
  "drills/new-jersey-ccw-shooting-test": { screen: "session", title: "Log your practice trips.", line: "Rounds, cost, gun and target photos, saved in seconds.", after: 1 },
  "drills/illinois-concealed-carry-shooting-test": { screen: "session", title: "Log your practice trips.", line: "Rounds, cost, gun and target photos, saved in seconds.", after: 1 },
  "uspsa-target-dimensions": { screen: "uspsaMatch", title: "Shot a match? See where the points went.", line: "Import it from PractiScore, stage by stage. Free to start.", after: 0 },
  "idpa-target-dimensions": { screen: "idpaStage", title: "Shot a match? See every point down.", line: "Import it from PractiScore, stage by stage. Free to start.", after: 0 },
  "practiscore-results": { screen: "uspsaImport", title: "Your results, in three taps.", line: "Share from PractiScore to ZeroPoint for the full breakdown.", after: 1 },
  "idpa-vs-uspsa": { screen: "idpaMatch", title: "Shoot both? Keep both.", line: "USPSA and IDPA results, classes and history in one app.", after: 1 },
  "uspsa-divisions": { screen: "uspsaClass", title: "Your class in every division.", line: "Projected from your classifier runs.", after: 0 },
  "uspsa-classification": { screen: "uspsaClass", title: "Your class, kept up to date.", line: "Log classifiers and see the runs that get you to the next class.", after: 2 },
  "steel-challenge": { screen: "uspsaImport", ...stageTimes, after: 2 },
  "idpa-divisions-and-classes": { screen: "idpaClass", title: "Your IDPA class, projected.", line: "Log your 5x5 runs and see the time you need next.", after: 3 },
  "how-often-to-clean-your-gun": { screen: "lowstock", title: "Cleaning reminders by round count.", line: "Log range days and ZeroPoint counts the rounds per gun.", after: 0 },
  "best-shooting-log-apps": { screen: "session", title: "Log a session in seconds.", line: "Rounds, cost, firearm and target photos, even with no signal.", after: 0 },
  "match-results-apps": { screen: "uspsaMatch", ...everyStage, after: 0 },
  "dominant-eye": { screen: "train", title: "Track every run.", line: "Log your drills in ZeroPoint and keep your personal bests.", after: 1 },
  "printable-shooting-targets": { screen: "session", title: "Keep every target.", line: "Save a photo with your rounds, gun and cost.", after: 1 },
  "fun-shooting-targets": { screen: "session", title: "Keep every target.", line: "Save a photo with your rounds, gun and cost.", after: 0 },
  "rifle-zero-target": { screen: "session", title: "Keep every target.", line: "Save a photo with your rounds, gun and cost.", after: 1 },
  "silhouette-target": { screen: "session", title: "Keep every target.", line: "Save a photo with your rounds, gun and cost.", after: 1 },
  "b27-target": { screen: "session", title: "Keep every target.", line: "Save a photo with your rounds, gun and cost.", after: 1 },
  "fbi-q-target": { screen: "session", title: "Keep every target.", line: "Save a photo with your rounds, gun and cost.", after: 1 },
  "b8-target": { screen: "session", title: "Keep every target.", line: "Save a photo with your rounds, gun and cost.", after: 1 },
  "zero-a-pistol-red-dot": { screen: "session", title: "Keep every target.", line: "Save a photo with your rounds, gun and cost.", after: 2 },
  "california-firearm-safety-certificate": { screen: "session", title: "Log your first range trip.", line: "Rounds, cost and your gun, saved in seconds. Free to start.", after: 3 },
  "single-action-vs-double-action": { screen: "session", title: "Log a session in seconds.", line: "Rounds, cost, firearm and target photos, even with no signal.", after: 1 },
};

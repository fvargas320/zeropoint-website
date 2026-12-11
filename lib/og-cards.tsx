import { allGuides } from "@/content/guides";
import { tools } from "@/content/tools";
import { shareCard } from "./share-card";

// Share cards for the guides and tools. A page that sets its own
// metadata.openGraph loses the image it would inherit, so each guide and
// tool route has an opengraph-image file that calls one of these.

type Lines = [string, string];
type Screens = [string, string, string];
const uspsa: Screens = ["uspsa-match.jpg", "uspsa-live.jpg", "uspsa-class.jpg"];
const idpa: Screens = ["idpa-match.jpg", "idpa-live.jpg", "idpa-class.jpg"];
const log: Screens = ["session.jpg", "home.jpg", "inventory.jpg"];

const guideCards: Record<string, { lines: Lines; screens: Screens; tape: string; size?: number }> = {
  "uspsa-target-dimensions": { lines: ["USPSA target", "dimensions."], screens: uspsa, tape: "Free to-scale PDF" },
  "idpa-target-dimensions": { lines: ["IDPA target", "dimensions."], screens: idpa, tape: "Free to-scale PDF" },
  "practiscore-results": { lines: ["Read your", "match results."], screens: uspsa, tape: "Hit factor · stage points" },
  "idpa-vs-uspsa": { lines: ["IDPA vs", "USPSA."], screens: ["idpa-match.jpg", "uspsa-match.jpg", "idpa-class.jpg"], tape: "Side by side" },
  "uspsa-divisions": { lines: ["USPSA divisions,", "explained."], screens: uspsa, tape: "CO · LO · Production · PCC", size: 76 },
  "steel-challenge": { lines: ["Steel Challenge,", "explained."], screens: uspsa, tape: "Peak times chart", size: 76 },
  "idpa-divisions-and-classes": { lines: ["IDPA divisions", "and classes."], screens: idpa, tape: "5x5 class times" },
  "how-often-to-clean-your-gun": { lines: ["How often to", "clean your gun."], screens: log, tape: "What the makers say", size: 76 },
  "best-shooting-log-apps": { lines: ["Shooting log apps,", "compared."], screens: log, tape: "Dec 2026", size: 72 },
  "match-results-apps": { lines: ["Match results", "apps, compared."], screens: uspsa, tape: "Dec 2026", size: 76 },
  "drills-hub": { lines: ["Pistol drills,", "with par times."], screens: log, tape: "5x5 · Bill Drill · El Prez", size: 76 },
  "bill-drill": { lines: ["The Bill", "Drill."], screens: log, tape: "6 shots · 7 yards" },
  "mozambique-drill": { lines: ["The Mozambique", "drill."], screens: log, tape: "Two body, one head", size: 76 },
  "el-presidente": { lines: ["El", "Presidente."], screens: log, tape: "Free setup sheet" },
  "dot-torture": { lines: ["Dot", "Torture."], screens: log, tape: "Free printable target" },
};

const toolCards: Record<string, { lines: Lines; screens: Screens; tape: string; size?: number }> = {
  "hit-factor-calculator": { lines: ["Hit factor", "calculator."], screens: uspsa, tape: "Free · no sign-up" },
  "uspsa-classification-calculator": { lines: ["USPSA classifier", "calculator."], screens: ["uspsa-class.jpg", "uspsa-match.jpg", "uspsa-live.jpg"], tape: "Best 6 of 8", size: 76 },
  "power-factor-calculator": { lines: ["Power factor", "calculator."], screens: uspsa, tape: "Major · minor · IDPA" },
  "idpa-score-calculator": { lines: ["IDPA score", "calculator."], screens: idpa, tape: "Final time, points down" },
  "idpa-classifier-calculator": { lines: ["IDPA classifier", "calculator."], screens: ["idpa-class.jpg", "idpa-match.jpg", "idpa-live.jpg"], tape: "5x5 class times" },
  "steel-challenge-calculator": { lines: ["Steel Challenge", "classification."], screens: uspsa, tape: "SCSA peak times", size: 76 },
};

export function guideOg(slug: string) {
  const g = byKey(slug);
  const c = guideCards[slug];
  return shareCard({ eyebrow: g.eyebrow, lines: c.lines, titleSize: c.size ?? 84, screens: c.screens, tape: c.tape });
}

export function toolOg(slug: string) {
  const t = tools.find((x) => x.slug === slug)!;
  const c = toolCards[slug];
  return shareCard({ eyebrow: t.eyebrow, lines: c.lines, titleSize: c.size ?? 84, screens: c.screens, tape: c.tape });
}

/** A guide or drill by its art key (its slug, or "drills-hub" for /drills). */
const byKey = (key: string) => allGuides.find((x) => (x.art ?? x.slug) === key)!;

export const guideOgAlt = (slug: string) => {
  const g = byKey(slug);
  return `${g.h1}: a ZeroPoint ${g.section === "drills" ? "drill guide" : "guide for match shooters"}.`;
};
export const toolOgAlt = (slug: string) => `${tools.find((x) => x.slug === slug)!.h1}: a free tool from ZeroPoint.`;

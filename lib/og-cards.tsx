import artAlt from "@/assets/images/guides/alt.json";
import { allGuides } from "@/content/guides";
import { tools } from "@/content/tools";
import { shareCard, type Art } from "./share-card";

// Share cards for the guides, drills and tools. A page that sets its own
// metadata.openGraph loses the image it would inherit, so each route has an
// opengraph-image file that calls one of these. Guides and drills show their
// own hero art (JPEG copies in assets/og/art); tools show a worked example
// whose figures follow content/rules.ts.

/** Headline lines for each guide or drill, by art key. */
const guideLines: Record<string, string[]> = {
  "uspsa-target-dimensions": ["USPSA target", "dimensions."],
  "idpa-target-dimensions": ["IDPA target", "dimensions."],
  "printable-shooting-targets": ["Free printable", "targets."],
  "fun-shooting-targets": ["Fun targets,", "free to print."],
  "rifle-zero-target": ["Rifle zero", "target, free."],
  "silhouette-target": ["Silhouette", "target, free."],
  "b27-target": ["B-27 target,", "free to print."],
  "fbi-q-target": ["FBI Q target,", "free to print."],
  "b8-target": ["B-8 target,", "free to print."],
  "zero-a-pistol-red-dot": ["Zero your", "pistol red dot."],
  "practiscore-results": ["Read your", "match results."],
  "idpa-vs-uspsa": ["IDPA vs", "USPSA."],
  "uspsa-divisions": ["USPSA divisions,", "explained."],
  "uspsa-classification": ["USPSA classes,", "explained."],
  "steel-challenge": ["Steel Challenge,", "explained."],
  "idpa-divisions-and-classes": ["IDPA divisions", "and classes."],
  "how-often-to-clean-your-gun": ["How often to", "clean your gun."],
  "best-shooting-log-apps": ["Shooting log", "apps, compared."],
  "match-results-apps": ["Match results", "apps, compared."],
  "dominant-eye": ["Find your", "dominant eye."],
  "single-action-vs-double-action": ["Single vs", "double action."],
  "california-firearm-safety-certificate": ["Get your", "California FSC."],
  "drills-hub": ["Pistol drills,", "with par times."],
  "bill-drill": ["The Bill", "Drill."],
  "mozambique-drill": ["The Mozambique", "drill."],
  "el-presidente": ["El", "Presidente."],
  "dot-torture": ["Dot", "Torture."],
  "carry-permit-shooting-test": ["Carry permit", "shooting tests."],
  "new-jersey-ccw-shooting-test": ["New Jersey CCW", "shooting test."],
  "illinois-concealed-carry-shooting-test": ["Illinois carry", "shooting test."],
};

/** Guides with no hero art (their graphic is a tall infographic in the body)
    show a short list on a white card instead. */
const guideLists: Record<string, string[]> = {
  "uspsa-classification": ["Classes and percentages", "How classifiers are scored", "Best 6 of your last 8", "How to move up"],
  "uspsa-target-dimensions": ["17.72 × 29.53 inches", "A zone: 5.91 × 11.02", "C zone: 11.81 × 17.72", "Free to-scale PDF"],
  "idpa-target-dimensions": ["18 1/8 × 30 3/4 inches", "Body -0: 8 inch circle", "Head -0: 4 inch circle", "Free to-scale PDF"],
  "rifle-zero-target": ["25, 36, 50 and 100 yards", "Where to hit at 25", "Clicks per inch", "1 inch grid"],
  "silhouette-target": ["Full size at home", "Sizes compared", "B-27, B-29, FBI Q", "USPSA and IDPA"],
  "b27-target": ["24 × 45 inch sheet", "Every ring size", "Full size at home", "States that use it"],
  "fbi-q-target": ["26 × 12 inch bottle", "In or out, no rings", "Full size at home", "States that use it"],
  "b8-target": ["Full size on one sheet", "10 ring: 3.36 inches", "Three drills"],
  "zero-a-pistol-red-dot": ["Six steps", "Clicks per inch", "Which distance", "Free grid target"],
  "dominant-eye": ["Triangle test", "Pointing test", "Cross-dominant shooting"],
  "california-firearm-safety-certificate": ["30 questions, 23 to pass", "$25 for two tries", "Valid for 5 years", "Free practice test"],
  "carry-permit-shooting-test": ["Rounds and distances", "Passing scores", "Which target", "State by state"],
  "new-jersey-ccw-shooting-test": ["50 rounds", "3 to 15 yards", "40 hits to pass", "No time limit"],
  "illinois-concealed-carry-shooting-test": ["30 rounds", "5, 7 and 10 yards", "21 hits to pass", "B-27 target"],
  "single-action-vs-double-action": ["Single action (SA)", "Double action (DA)", "DA/SA", "Double action only"],
};

type Example = { rows: [string, string][]; result: [string, string]; says: string };

const toolCards: Record<string, { lines: string[]; example: Example }> = {
  "hit-factor-calculator": {
    lines: ["Hit factor", "calculator."],
    example: { rows: [["Points", "92"], ["Time", "11.20 s"]], result: ["Hit factor", "8.2143"], says: "92 points in 11.20 seconds is a hit factor of 8.2143" },
  },
  "uspsa-classification-calculator": {
    lines: ["USPSA classifier", "calculator."],
    example: { rows: [["Classifiers", "8"], ["Best 6 average", "72.50%"]], result: ["Class", "B"], says: "a best-6 average of 72.50% is B class" },
  },
  "power-factor-calculator": {
    lines: ["Power factor", "calculator."],
    example: { rows: [["Bullet", "147 gr"], ["Velocity", "900 fps"]], result: ["Power factor", "132.3"], says: "a 147-grain bullet at 900 fps makes a power factor of 132.3" },
  },
  "idpa-score-calculator": {
    lines: ["IDPA score", "calculator."],
    example: { rows: [["Raw time", "18.40 s"], ["Points down", "3"]], result: ["Final time", "21.40 s"], says: "18.40 seconds raw with 3 points down is a final time of 21.40 seconds" },
  },
  "idpa-classifier-calculator": {
    lines: ["IDPA classifier", "calculator."],
    example: { rows: [["Division", "CO"], ["5x5 time", "22.50 s"]], result: ["Class", "Expert"], says: "a 22.50-second 5x5 in Carry Optics is Expert" },
  },
  "steel-challenge-calculator": {
    lines: ["Steel Challenge", "classification."],
    example: { rows: [["Stages", "4 of 8"], ["Percent of peak", "78.20%"]], result: ["Class", "A"], says: "78.20% of peak time is A class" },
  },
  "fsc-practice-test": {
    lines: ["FSC practice", "test."],
    example: { rows: [["Questions", "30"], ["To pass", "23"]], result: ["Your score", "27"], says: "27 of 30 right is a pass, and 23 is the pass mark" },
  },
};

/** A guide or drill by its art key (its slug, or "drills-hub" for /drills). */
const byKey = (key: string) => allGuides.find((x) => (x.art ?? x.slug) === key)!;
const art = artAlt as Record<string, string>;
const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1).replace(/\.$/, "");

export function guideOg(key: string) {
  const list = guideLists[key];
  return shareCard({ eyebrow: byKey(key).eyebrow, lines: guideLines[key], art: list ? { list } : { picture: key } });
}

export function toolOg(slug: string) {
  const t = tools.find((x) => x.slug === slug)!;
  const { lines, example } = toolCards[slug];
  return shareCard({ eyebrow: t.eyebrow, lines, art: { rows: example.rows, result: example.result } satisfies Art });
}

export const guideOgAlt = (key: string) => {
  const g = byKey(key);
  const shown = guideLists[key] ? `a list: ${guideLists[key].join(", ")}` : lowerFirst(art[key]);
  return `${g.h1}: a ZeroPoint ${g.disclaimer ? "guide" : g.section === "drills" ? "drill guide" : "guide for match shooters"}, shown with ${shown}.`;
};
export const toolOgAlt = (slug: string) =>
  `${tools.find((x) => x.slug === slug)!.h1}: a free tool from ZeroPoint, with a worked example: ${toolCards[slug].example.says}.`;

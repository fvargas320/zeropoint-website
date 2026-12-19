import type { StaticImageData } from "next/image";
import uspsaTargetDimensions from "@/assets/images/guides/uspsa-target-dimensions.webp";
import idpaTargetDimensions from "@/assets/images/guides/idpa-target-dimensions.webp";
import practiscoreResults from "@/assets/images/guides/practiscore-results.webp";
import idpaVsUspsa from "@/assets/images/guides/idpa-vs-uspsa.webp";
import uspsaDivisions from "@/assets/images/guides/uspsa-divisions.webp";
import steelChallenge from "@/assets/images/guides/steel-challenge.webp";
import idpaDivisionsAndClasses from "@/assets/images/guides/idpa-divisions-and-classes.webp";
import howOftenToCleanYourGun from "@/assets/images/guides/how-often-to-clean-your-gun.webp";
import bestShootingLogApps from "@/assets/images/guides/best-shooting-log-apps.webp";
import matchResultsApps from "@/assets/images/guides/match-results-apps.webp";
import funShootingTargets from "@/assets/images/guides/fun-shooting-targets.webp";
import printableShootingTargets from "@/assets/images/guides/printable-shooting-targets.webp";
import guidesHub from "@/assets/images/guides/guides-hub.webp";
import drillsHub from "@/assets/images/guides/drills-hub.webp";
import billDrill from "@/assets/images/guides/bill-drill.webp";
import mozambiqueDrill from "@/assets/images/guides/mozambique-drill.webp";
import elPresidente from "@/assets/images/guides/el-presidente.webp";
import dotTorture from "@/assets/images/guides/dot-torture.webp";
import dominantEye from "@/assets/images/guides/dominant-eye.webp";
import uspsaClassification from "@/assets/images/guides/uspsa-classification.webp";
import singleActionVsDoubleAction from "@/assets/images/guides/single-action-vs-double-action.webp";

// Hero art for each guide (fal.ai GPT Image 2.5 flare, picked from three
// variants each; the others are in docs/design/seo-guides/).
export const guideArt: Record<string, { src: StaticImageData; alt: string }> = {
  "uspsa-target-dimensions": { src: uspsaTargetDimensions, alt: "A blank tan cardboard practical-shooting target with angled shoulders and a square head, taped at the top, beside a yellow tape measure." },
  "idpa-target-dimensions": { src: idpaTargetDimensions, alt: "A blank tan cardboard silhouette target with a round head and a few square tan pasters, next to a yellow tape measure." },
  "practiscore-results": { src: practiscoreResults, alt: "A brown clipboard holding a blurred printed results table, with a black pen across it and three brass pistol casings beside it." },
  "idpa-vs-uspsa": { src: idpaVsUspsa, alt: "Two blank tan cardboard targets side by side, one with angled shoulders and a square head and one with a round head, each taped at the top." },
  "uspsa-divisions": { src: uspsaDivisions, alt: "An open black range bag with dividers, four black pistol magazines in a row, a small pile of brass cartridges and a roll of masking tape." },
  "steel-challenge": { src: steelChallenge, alt: "Four painted steel plates on metal stands in sand, three white and one orange stop plate in front, marked with grey bullet splatter." },
  "idpa-divisions-and-classes": { src: idpaDivisionsAndClasses, alt: "A folded olive canvas vest with pockets, a coiled black leather belt and a blurred score sheet taped at the top." },
  "how-often-to-clean-your-gun": { src: howOftenToCleanYourGun, alt: "A cleaning kit laid out flat: a brass bore brush, a nylon brush, an amber oil dropper bottle, white cotton patches, a grey cloth and a coiled cleaning cable." },
  "best-shooting-log-apps": { src: bestShootingLogApps, alt: "A stack of worn paper range log sheets and a spiral notebook held with masking tape, with a printed bullseye and two brass casings on top." },
  "match-results-apps": { src: matchResultsApps, alt: "A clipboard of blank score sheets with a yellow pencil, next to sheets of tan and black round target pasters." },
  "drills-hub": { src: drillsHub, alt: "A clipboard holding a blank printed table, a stack of round paper targets, a yellow tape measure and four brass casings." },
  "bill-drill": { src: billDrill, alt: "A tan cardboard practical-shooting target taped at the top, with six bullet holes in one tight group in the middle of the body and six brass casings in front." },
  "mozambique-drill": { src: mozambiqueDrill, alt: "A plain tan cardboard target taped at the top, with two bullet holes in the body and one in the head, and three brass casings in front." },
  "el-presidente": { src: elPresidente, alt: "Three tan cardboard practical-shooting targets on wooden stakes in a row, each with two bullet holes in the body." },
  "dot-torture": { src: dotTorture, alt: "A white paper target with ten black dots in two rows, stapled to a cardboard backer, with holes in the dots, a roll of masking tape and brass casings." },
  "fun-shooting-targets": { src: funShootingTargets, alt: "Three printed paper targets fanned out: old saloon bottles, an engraved zombie in front, and a royal flush." },
  "printable-shooting-targets": { src: printableShootingTargets, alt: "Three printed paper targets fanned out: a rifle sight-in grid, a bullseye in front, and hanging steel plates." },
  "guides-hub": { src: guidesHub, alt: "A fanned stack of tan reference cards with simple target and cartridge drawings, taped together, beside a single brass casing." },
};

// Tall infographics with text, shown in the guide body (GuideFigure), never
// in the hero slot, where a phone would shrink them past reading. The page
// repeats their text in HTML. Also the Article image for a guide with no hero art.
export const guideFigures: Record<string, { src: StaticImageData; alt: string; caption: string }> = {
  "uspsa-classification": {
    src: uspsaClassification,
    alt: "How a USPSA class is worked out. 1: a 5.80 hit factor divided by an 8.00 high hit factor is 72.5%. 2: of the last 8 scores, the two lowest, 65.0 and 59.8, drop out and the other six average 73.78%. 3: Grandmaster is 95% and up, Master 85 to 94.9%, A 75 to 84.9%, B 60 to 74.9% (73.78% is here), C 40 to 59.9%, D under 40%. 4: the next score pushes out the oldest, 77.6%, so this shooter needs 84.9% to make A.",
    caption: "One shooter's scores, from hit factor to class.",
  },
  "dominant-eye": {
    src: dominantEye,
    alt: "Find your dominant eye: with both eyes open, center a distant object in a small triangle made by your hands. Close your left eye: if the object stays centered, your right eye is dominant; if it jumps out, your left eye is. Then: if eye and hand match, aim as usual; cross-dominant with a handgun, keep your strong hand and move the gun toward your dominant eye; with a rifle or shotgun, shoulder it on your dominant eye's side or tape your dominant eye's lens.",
    caption: "What you see during the triangle test, and what to do with the answer.",
  },
  "single-action-vs-double-action": {
    src: singleActionVsDoubleAction,
    alt: "Labeled photos. Single action, Colt M1911A1: the hammer is already cocked, and the trigger only releases it with a short, light pull. Double action / single action, Beretta M9: the hammer starts down and the first long, heavy pull cocks and releases it; later pulls are short and light; the decocker lowers the hammer safely.",
    caption: "Single action (M1911A1) and DA/SA (Beretta M9). Photos: Wikimedia Commons, public domain.",
  },
};

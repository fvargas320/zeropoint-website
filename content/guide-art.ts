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
import guidesHub from "@/assets/images/guides/guides-hub.webp";
import drillsHub from "@/assets/images/guides/drills-hub.webp";
import billDrill from "@/assets/images/guides/bill-drill.webp";
import mozambiqueDrill from "@/assets/images/guides/mozambique-drill.webp";
import elPresidente from "@/assets/images/guides/el-presidente.webp";
import dotTorture from "@/assets/images/guides/dot-torture.webp";
import dominantEye from "@/assets/images/guides/dominant-eye.webp";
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
  "guides-hub": { src: guidesHub, alt: "A fanned stack of tan reference cards with simple target and cartridge drawings, taped together, beside a single brass casing." },
};

// Tall infographics with text, shown in the guide body (GuideFigure), never
// in the hero slot, where a phone would shrink them past reading. The page
// repeats their text in HTML. Also the Article image for a guide with no hero art.
export const guideFigures: Record<string, { src: StaticImageData; alt: string; caption: string }> = {
  "dominant-eye": {
    src: dominantEye,
    alt: "How to find your dominant eye in three steps: make a small triangle with your hands at arm's length, center a distant object in it with both eyes open, then close one eye; if the object stays centered, the open eye is dominant.",
    caption: "The triangle test, in three steps.",
  },
  "single-action-vs-double-action": {
    src: singleActionVsDoubleAction,
    alt: "Single action vs double action as trigger-pull bars: single action is a short bar where the trigger only releases the cocked hammer; double action is a long bar where the trigger first cocks the hammer, then releases it; DA/SA pistols have the long pull on shot 1 and the short pull on every shot after.",
    caption: "Bar length shows how long the trigger pull is.",
  },
};

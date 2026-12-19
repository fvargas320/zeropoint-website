import type { StaticImageData } from "next/image";
import adNow from "@/assets/vote/feature-now.webp";
import ammoA from "@/assets/vote/ammo-a.webp";
import ammoB from "@/assets/vote/ammo-b.webp";
import ammoC from "@/assets/vote/ammo-c.webp";
import cleanA from "@/assets/vote/clean-a.webp";
import cleanB from "@/assets/vote/clean-b.webp";
import featureBone from "@/assets/vote/feature-bone.webp";
import featureNotebook from "@/assets/vote/feature-notebook.webp";
import featureNumber from "@/assets/vote/feature-number.webp";
import featureOrange from "@/assets/vote/feature-orange.webp";
import gunsA from "@/assets/vote/guns-a.webp";
import gunsB from "@/assets/vote/guns-b.webp";
import headerClay from "@/assets/vote/header-clay-a.webp";
import headerNow from "@/assets/vote/header-now-log.webp";
import headerNumbers from "@/assets/vote/header-numbers.webp";
import headerOrange from "@/assets/vote/header-orange.webp";
import headerStages from "@/assets/vote/header-stages.webp";
import iconBlaze from "@/assets/vote/icon-blaze_orange.webp";
import iconBullseye from "@/assets/vote/icon-bullseye.webp";
import iconCardboard from "@/assets/vote/icon-c_cardboard_a_zone.webp";
import iconTimer from "@/assets/vote/icon-c_shot_timer.webp";
import iconPaper from "@/assets/vote/icon-default-paper.webp";
import iconNow from "@/assets/vote/icon-default.webp";
import iconOutline from "@/assets/vote/icon-n_mono_line.webp";
import iconFlat from "@/assets/vote/icon-n_swiss_flat.webp";
import iconRangeDay from "@/assets/vote/icon-range_day.webp";
import idpaA from "@/assets/vote/idpa-a.webp";
import idpaB from "@/assets/vote/idpa-b.webp";
import lookBignum from "@/assets/vote/look-bignum.webp";
import lookBone from "@/assets/vote/look-bone.webp";
import lookCards from "@/assets/vote/look-cards.webp";
import lookDark from "@/assets/vote/look-dark.webp";
import lookLight from "@/assets/vote/look-light.webp";
import lookList from "@/assets/vote/look-list.webp";
import lookNotebook from "@/assets/vote/look-notebook.webp";
import lookNumber from "@/assets/vote/look-number.webp";
import lookOrange from "@/assets/vote/look-orange.webp";
import lookPair from "@/assets/vote/look-pair.webp";
import lookSplit from "@/assets/vote/look-split.webp";
import lookTarget from "@/assets/vote/look-target.webp";
import rangeA from "@/assets/vote/range-a.webp";
import rangeB from "@/assets/vote/range-b.webp";
import rangeC from "@/assets/vote/range-c.webp";
import searchAmmo from "@/assets/vote/search-ammo.webp";
import searchNumber from "@/assets/vote/search-number.webp";
import searchOrange from "@/assets/vote/search-orange.webp";
import setLight from "@/assets/vote/set-light.webp";
import setPano from "@/assets/vote/set-pano.webp";
import setStory from "@/assets/vote/set-story.webp";
import uspsaA from "@/assets/vote/uspsa-a.webp";
import uspsaB from "@/assets/vote/uspsa-b.webp";
import uspsaC from "@/assets/vote/uspsa-c.webp";

/* The quick vote at /vote: which App Store and Google Play pictures,
   icons and lines shooters would tap. Ids match the files in rangeai
   docs/marketing/listing-tests-2026-12, where the results are read. */

export type Option = { id: string; img?: StaticImageData; text?: string };
export type Question = { id: string; ask: string; show: "tiles" | "icons" | "wide" | "list"; options: Option[] };

/** The light screenshot that goes live next, the same look with the challengers'
    words (so words and look can be told apart), and the owner's four challengers. */
export const firstLooks: Option[] = [
  { id: "look-light", img: lookLight },
  { id: "look-bone", img: lookBone },
  { id: "look-bignum", img: lookBignum },
  { id: "look-split", img: lookSplit },
  { id: "look-cards", img: lookCards },
  { id: "look-target", img: lookTarget },
];

/** Round two: the voter's own pick against these. */
export const moreLooks: Option[] = [
  { id: "look-notebook", img: lookNotebook },
  { id: "look-pair", img: lookPair },
  { id: "look-dark", img: lookDark },
  { id: "look-orange", img: lookOrange },
  { id: "look-number", img: lookNumber },
  { id: "look-list", img: lookList },
];

export const tapAsk = "You're looking for a range app. Which one would you tap?";
export const tapAgainAsk = "Your pick, plus six more. Which one now?";
export const groupAsk = "Now these. Which one would you tap?";

export const does: Question = {
  id: "does",
  ask: "What do you think this app does?",
  show: "list",
  options: [
    { id: "log", text: "Keeps track of range trips and ammo" },
    { id: "shop", text: "Sells ammo and gear" },
    { id: "game", text: "It's a shooting game" },
    { id: "lessons", text: "Teaches you to shoot" },
    { id: "unsure", text: "Not sure" },
  ],
};

export const who: Question = {
  id: "who",
  ask: "Which sounds most like you?",
  show: "list",
  options: [
    { id: "range", text: "I mostly shoot for fun or practice" },
    { id: "ammo", text: "I buy and stock a lot of ammo" },
    { id: "guns", text: "I own several guns" },
    { id: "clean", text: "I fall behind on cleaning" },
    { id: "uspsa", text: "I shoot USPSA matches" },
    { id: "idpa", text: "I shoot IDPA matches" },
    { id: "none", text: "I don't shoot" },
  ],
};

/** Each customer group's own first screenshots. "none" skips this question. */
export const groupLooks: Record<string, Option[]> = {
  range: [{ id: "range-a", img: rangeA }, { id: "range-b", img: rangeB }, { id: "range-c", img: rangeC }],
  ammo: [{ id: "ammo-a", img: ammoA }, { id: "ammo-b", img: ammoB }, { id: "ammo-c", img: ammoC }],
  guns: [{ id: "guns-a", img: gunsA }, { id: "guns-b", img: gunsB }],
  clean: [{ id: "clean-a", img: cleanA }, { id: "clean-b", img: cleanB }],
  uspsa: [{ id: "uspsa-a", img: uspsaA }, { id: "uspsa-b", img: uspsaB }],
  // uspsa-c shows an IDPA result on the phone, so IDPA shooters judge it.
  idpa: [{ id: "idpa-a", img: idpaA }, { id: "idpa-b", img: idpaB }, { id: "uspsa-c", img: uspsaC }],
};

export const icons: Question = {
  id: "icon",
  ask: "Which icon would you tap?",
  show: "icons",
  options: [
    { id: "icon-default", img: iconNow },
    { id: "icon-default-paper", img: iconPaper },
    { id: "icon-bullseye", img: iconBullseye },
    { id: "icon-c_cardboard_a_zone", img: iconCardboard },
    { id: "icon-blaze_orange", img: iconBlaze },
    { id: "icon-n_swiss_flat", img: iconFlat },
    { id: "icon-c_shot_timer", img: iconTimer },
    { id: "icon-range_day", img: iconRangeDay },
    { id: "icon-n_mono_line", img: iconOutline },
  ],
};

/** Headlines, shown six at a time. The shot-timer lines wait for the phone check. */
export const linesAsk = "Which line makes you want to look closer?";
export const lines: Option[] = [
  { id: "range-p1-outcome", text: "You shoot. It keeps count." },
  { id: "range-p1-problem", text: "Stop guessing your round count" },
  { id: "range-p1-question", text: "When did you last clean it?" },
  { id: "range-p1-number", text: "670 rounds of 9mm still on hand" },
  { id: "range-p1-search", text: "Shooting log with a round count" },
  { id: "range-p1-speed", text: "Same range trip? Tap Repeat last." },
  { id: "range-p1-offline", text: "No signal? It still logs." },
  { id: "range-p1-notebook", text: "The range notebook that does the math" },
  { id: "range-p1-identity", text: "For shooters who keep records" },
  { id: "range-p1-memory", text: "Which load was it? It's in the log." },
  { id: "match-p1-outcome-stage", text: "Find the stage that cost you most" },
  { id: "match-p1-problem-onebad", text: "Good match. One bad stage." },
  { id: "match-p1-question-speed", text: "Too slow or too sloppy?" },
  { id: "match-p1-number-drills", text: "20+ drills for your next practice" },
  { id: "match-p1-named-hitfactor", text: "Your hit factor, stage by stage" },
  { id: "match-p1-rivalry-squad", text: "Settle it with your squadmate" },
  { id: "match-p1-identity", text: "Made for match shooters" },
];

/** Every voter gets two of these in the main vote, the rest if they keep going. */
export const extras: Question[] = [
  {
    id: "set",
    ask: "Which set of three would you tap?",
    show: "wide",
    options: [{ id: "set-light", img: setLight }, { id: "set-story", img: setStory }, { id: "set-pano", img: setPano }],
  },
  {
    id: "header",
    ask: "Which belongs at the top of the app's page?",
    show: "wide",
    options: [
      { id: "header-now-log", img: headerNow },
      { id: "header-numbers", img: headerNumbers },
      { id: "header-stages", img: headerStages },
      { id: "header-orange", img: headerOrange },
      { id: "header-clay-a", img: headerClay },
    ],
  },
  {
    id: "search",
    ask: "Which would stop you while scrolling?",
    show: "wide",
    options: [{ id: "search-number", img: searchNumber }, { id: "search-ammo", img: searchAmmo }, { id: "search-orange", img: searchOrange }],
  },
  {
    id: "banner",
    ask: "Which banner would you tap?",
    show: "wide",
    options: [
      { id: "feature-now", img: adNow },
      { id: "feature-number", img: featureNumber },
      { id: "feature-bone", img: featureBone },
      { id: "feature-orange", img: featureOrange },
      { id: "feature-notebook", img: featureNotebook },
    ],
  },
  {
    id: "subtitle",
    ask: "Which fits best under the app's name?",
    show: "list",
    options: [
      { id: "range-sub-search", text: "Ammo tracker and gun inventory" },
      { id: "range-sub-outcome", text: "Counts rounds and ammo for you" },
      { id: "range-sub-cleaning", text: "Know when to clean your gun" },
      { id: "match-sub-named-results", text: "USPSA & IDPA match results" },
      { id: "match-sub-outcome-stage", text: "Find the stage that cost you" },
    ],
  },
];

export const voteCopy = {
  title: "Which one would you tap?",
  description: "A quick vote on App Store pictures. No name or email.",
  intro: "Quick vote. No name or email.",
  back: "Back",
  halfTitle: "Thanks, that's the vote.",
  halfBody: "Got 20 more seconds? There are four more.",
  more: "Show me four more",
  doneTitle: "Thanks, that's all of them.",
  doneBody: "Know another shooter? Their vote helps.",
  share: "Send it to a shooter",
  copied: "Link copied",
  privacy: "How we handle votes",
  shareUrl: "https://www.zeropointlog.com/vote?utm_source=shared",
};

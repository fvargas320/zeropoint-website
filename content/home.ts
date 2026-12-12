import type { HeroStat } from "@/components/sections/target-hero";
import type { IconName } from "@/components/ui/icon";
// Smaller Home blocks. Facts checked against the app code on 2026-10-26.

export const facts = [
  { title: "Free to start", detail: "No card needed" },
  { title: "iPhone & Android", detail: "Same log on both" },
  { title: "Works offline", detail: "Log at the range, no signal needed" },
  { title: "Never sold", detail: "Delete your account any time" },
];

export const compareRows = [
  { task: "Rounds fired and what they cost", notebook: "Do the maths later", zeropoint: "Added up as you log" },
  { task: "Ammo left at home", notebook: "Go count the boxes", zeropoint: "Counted, with a heads-up when low" },
  { task: "Your targets", notebook: "Taped in, if they fit", zeropoint: "Photos saved with the session" },
  { task: "That session in March", notebook: "Flip pages", zeropoint: "On the calendar in one tap" },
];

export const privacyPoints = [
  { title: "We don’t sell it. Ever.", body: "Your firearms, ammo and sessions are never sold." },
  { title: "Your log lives on your phone.", body: "Logging works with no signal. Cloud backup is a Pro option." },
  { title: "Delete it whenever you like.", body: "Delete your account in Settings and its cloud data goes too." },
];

// Home's hero cards: figures on the session screen and the web sample behind it.
export const heroStats: [HeroStat, HeroStat, HeroStat] = [
  { value: "200", label: "rounds" },
  { value: "$25.00", label: "spent" },
  { value: "12", label: "matches" },
];

// Plans, not promises: nothing here has shipped, so no dates and no "now".
// Each one is specified in rangeai's docs (zeropoint-v3, shot-timer,
// competitive-logging, ai-assistant); the forum is Fernando's call.
export const whatsNext: { title: string; lede: string; ask: string; items: { icon: IconName; title: string }[] } = {
  title: "Where ZeroPoint goes from here.",
  lede: "What we plan to build next. No dates yet.",
  ask: "Got an idea? Tell us",
  items: [
    { icon: "forecast", title: "Ask ZeroPoint" },
    { icon: "timer", title: "Shot timer" },
    { icon: "stage", title: "Score stages as you shoot" },
    { icon: "sliders", title: "Foundations lessons" },
    { icon: "chat", title: "A forum for shooters" },
  ],
};


// The Pro breakdown, in the words of pro_benefits.dart, where each line is
// pinned to the feature behind it. Only what free users don't get.
type BigBenefit = { label: string; title: string; line: string };
export const proBenefits: { matches: BigBenefit; analytics: BigBenefit; sync: BigBenefit; more: { label: string; title: string; body: string }[] } = {
  matches: {
    label: "Matches",
    title: "Match analysis",
    line: "What if, your place, what each stage cost.",
  },
  analytics: {
    label: "Stats",
    title: "Spending and training stats",
    line: "Cost per round, ammo spend, sessions of ammo left.",
  },
  sync: {
    label: "Sync",
    title: "Your log on phone and computer",
    line: "On the web too, with your videos backed up.",
  },
  more: [
    { label: "Armory", title: "Unlimited armory", body: "Every gun, past the 3-firearm cap, with usage and service stats." },
    { label: "Training", title: "Custom drills and presets", body: "Build your own drills and log a session in one tap." },
  ],
};

export const proPerks = ["Ad-free", "Find ranges", "Pro colors"];

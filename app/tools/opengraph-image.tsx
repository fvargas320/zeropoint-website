import { shareCard } from "@/lib/share-card";

export { contentType, size } from "@/lib/share-card";

export const alt = "Free calculators for USPSA, IDPA and Steel Challenge shooters from ZeroPoint: hit factor, power factor, USPSA and IDPA classifiers, IDPA score and Steel Challenge classification.";

export default function OpengraphImage() {
  return shareCard({
    eyebrow: "Free tools for match shooters",
    lines: ["Hit factor, class", "and power factor."],
    art: { list: ["Hit factor", "Power factor", "USPSA classifier", "IDPA classifier", "IDPA score", "Steel Challenge class"] },
  });
}

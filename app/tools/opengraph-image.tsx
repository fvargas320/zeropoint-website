import { shareCard } from "@/lib/share-card";

export { contentType, size } from "@/lib/share-card";

export const alt = "Free calculators for USPSA, IDPA and Steel Challenge shooters from ZeroPoint: hit factor, power factor and classification.";

export default function OpengraphImage() {
  return shareCard({ eyebrow: "Free tools for match shooters", lines: ["Hit factor, class", "and power factor."], titleSize: 72, screens: ["uspsa-class.jpg", "uspsa-match.jpg", "idpa-class.jpg"], tape: "No sign-up" });
}

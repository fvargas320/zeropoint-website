import { shareCard } from "@/lib/share-card";

export { contentType, size } from "@/lib/share-card";

export const alt = "ZeroPoint guides for USPSA, IDPA and Steel Challenge shooters: target sizes, divisions, classes and results. Free printables.";

export default function OpengraphImage() {
  return shareCard({ eyebrow: "Guides for match shooters", lines: ["Rules, answered", "first."], titleSize: 80, screens: ["uspsa-match.jpg", "idpa-match.jpg", "uspsa-class.jpg"], tape: "Free printables" });
}

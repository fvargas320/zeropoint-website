import { shareCard } from "@/lib/share-card";

export { contentType, size } from "@/lib/share-card";

export const alt = "ZeroPoint guides for USPSA, IDPA and Steel Challenge shooters: rules, answered first. Shown with a fanned stack of tan reference cards with target and cartridge drawings.";

export default function OpengraphImage() {
  return shareCard({ eyebrow: "Guides for match shooters", lines: ["Rules, answered", "first."], art: { picture: "guides-hub" } });
}

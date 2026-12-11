import { shareCard } from "@/lib/share-card";

export { contentType, size } from "@/lib/share-card";

export const alt = "ZeroPoint ammo inventory app: low on 9mm? Know first. The app's inventory screen: 10 firearms and 1,900 rounds on hand, each gun with its caliber. Free on iPhone and Android.";

export default function OpengraphImage() {
  return shareCard({ eyebrow: "Ammo inventory app", lines: ["Low on 9mm?", "Know first."], art: { phone: "inventory.jpg" } });
}

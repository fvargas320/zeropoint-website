import { shareCard } from "@/lib/share-card";

export { contentType, size } from "@/lib/share-card";

export const alt = "ZeroPoint for USPSA shooters: see where you lost points. A USPSA match page from the app: 82.0% at the Area 6 Championship, with time and points lost. Free on iPhone and Android.";

export default function OpengraphImage() {
  return shareCard({ eyebrow: "For USPSA shooters", lines: ["See where you", "lost points."], art: { phone: "uspsa-match.jpg" } });
}

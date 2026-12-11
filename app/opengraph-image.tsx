import { shareCard } from "@/lib/share-card";

export { contentType, size } from "@/lib/share-card";

export const alt = "ZeroPoint: The all-in-one shooting log. The app's home screen with the last session and this week's range days, on an iPhone. Free on iPhone and Android.";

// The share card for every page without its own.
export default function OpengraphImage() {
  return shareCard({ eyebrow: "Built for every type of shooter", lines: ["The all-in-one", "shooting log."], art: { phone: "home.jpg" } });
}

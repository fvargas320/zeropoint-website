import { shareCard } from "@/lib/share-card";

export { contentType, size } from "@/lib/share-card";

export const alt = "ZeroPoint: Your range days, logged. The app's home screen with the last session and this week's range days, on an iPhone. Free on iPhone and Android.";

export default function OpengraphImage() {
  return shareCard({ eyebrow: "Built for every type of shooter", lines: ["Your range", "days, logged."], art: { phone: "home.jpg" } });
}

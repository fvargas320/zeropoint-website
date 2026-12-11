import { shareCard } from "@/lib/share-card";

export { contentType, size } from "@/lib/share-card";

export const alt = "ZeroPoint shooting log app: a shooting log that keeps up with you. A logged range session in the app, with rounds, cost, range, firearm and target photos. Free on iPhone and Android.";

export default function OpengraphImage() {
  return shareCard({ eyebrow: "Shooting log app", lines: ["A shooting log", "that keeps up", "with you."], art: { phone: "session.jpg" } });
}

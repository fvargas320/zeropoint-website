import { shareCard } from "@/lib/share-card";

export { contentType, size } from "@/lib/share-card";

export const alt = "ZeroPoint for IDPA shooters: an IDPA match page from the app, 106.91 s and 13th of 30, with shooting time, points down and penalties. Free on iPhone and Android.";

export default function OpengraphImage() {
  return shareCard({ eyebrow: "For IDPA shooters", lines: ["Track your", "IDPA metrics."], titleSize: 76, screens: ["idpa-match.jpg", "idpa-class.jpg", "idpa-live.jpg"], tape: "Sep 20 · Burbank · 210 rounds" });
}

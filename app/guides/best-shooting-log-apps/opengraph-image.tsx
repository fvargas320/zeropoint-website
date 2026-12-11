import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("best-shooting-log-apps");
export default function OpengraphImage() {
  return guideOg("best-shooting-log-apps");
}

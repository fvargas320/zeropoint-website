import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("match-results-apps");
export default function OpengraphImage() {
  return guideOg("match-results-apps");
}

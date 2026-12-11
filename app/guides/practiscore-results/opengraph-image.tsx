import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("practiscore-results");
export default function OpengraphImage() {
  return guideOg("practiscore-results");
}

import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("uspsa-classification");
export default function OpengraphImage() {
  return guideOg("uspsa-classification");
}

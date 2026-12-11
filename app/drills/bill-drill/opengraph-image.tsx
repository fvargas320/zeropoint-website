import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("bill-drill");
export default function OpengraphImage() {
  return guideOg("bill-drill");
}

import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("steel-challenge");
export default function OpengraphImage() {
  return guideOg("steel-challenge");
}

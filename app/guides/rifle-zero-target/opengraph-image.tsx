import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("rifle-zero-target");
export default function OpengraphImage() {
  return guideOg("rifle-zero-target");
}

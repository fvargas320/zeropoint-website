import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("b8-target");
export default function OpengraphImage() {
  return guideOg("b8-target");
}

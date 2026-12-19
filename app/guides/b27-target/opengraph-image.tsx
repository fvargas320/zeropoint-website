import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("b27-target");
export default function OpengraphImage() {
  return guideOg("b27-target");
}

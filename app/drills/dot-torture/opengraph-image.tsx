import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("dot-torture");
export default function OpengraphImage() {
  return guideOg("dot-torture");
}

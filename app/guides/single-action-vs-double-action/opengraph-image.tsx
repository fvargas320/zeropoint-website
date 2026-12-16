import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("single-action-vs-double-action");
export default function OpengraphImage() {
  return guideOg("single-action-vs-double-action");
}

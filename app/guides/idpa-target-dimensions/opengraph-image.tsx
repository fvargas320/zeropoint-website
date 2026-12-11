import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("idpa-target-dimensions");
export default function OpengraphImage() {
  return guideOg("idpa-target-dimensions");
}

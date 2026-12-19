import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("illinois-concealed-carry-shooting-test");
export default function OpengraphImage() {
  return guideOg("illinois-concealed-carry-shooting-test");
}

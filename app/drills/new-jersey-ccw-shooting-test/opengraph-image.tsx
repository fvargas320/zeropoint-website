import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("new-jersey-ccw-shooting-test");
export default function OpengraphImage() {
  return guideOg("new-jersey-ccw-shooting-test");
}

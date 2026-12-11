import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("drills-hub");
export default function OpengraphImage() {
  return guideOg("drills-hub");
}

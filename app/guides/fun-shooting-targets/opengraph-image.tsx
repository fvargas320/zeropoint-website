import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("fun-shooting-targets");
export default function OpengraphImage() {
  return guideOg("fun-shooting-targets");
}

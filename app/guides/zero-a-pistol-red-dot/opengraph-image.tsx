import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("zero-a-pistol-red-dot");
export default function OpengraphImage() {
  return guideOg("zero-a-pistol-red-dot");
}

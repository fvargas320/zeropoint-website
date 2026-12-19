import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("fbi-q-target");
export default function OpengraphImage() {
  return guideOg("fbi-q-target");
}

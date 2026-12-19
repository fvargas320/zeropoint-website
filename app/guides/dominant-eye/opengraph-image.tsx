import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("dominant-eye");
export default function OpengraphImage() {
  return guideOg("dominant-eye");
}

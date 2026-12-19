import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("california-firearm-safety-certificate");
export default function OpengraphImage() {
  return guideOg("california-firearm-safety-certificate");
}

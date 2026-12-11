import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("how-often-to-clean-your-gun");
export default function OpengraphImage() {
  return guideOg("how-often-to-clean-your-gun");
}

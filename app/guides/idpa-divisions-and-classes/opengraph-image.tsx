import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("idpa-divisions-and-classes");
export default function OpengraphImage() {
  return guideOg("idpa-divisions-and-classes");
}

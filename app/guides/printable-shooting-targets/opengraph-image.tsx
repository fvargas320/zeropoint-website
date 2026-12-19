import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("printable-shooting-targets");
export default function OpengraphImage() {
  return guideOg("printable-shooting-targets");
}

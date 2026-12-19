import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("carry-permit-shooting-test");
export default function OpengraphImage() {
  return guideOg("carry-permit-shooting-test");
}

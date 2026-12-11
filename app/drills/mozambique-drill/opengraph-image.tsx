import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("mozambique-drill");
export default function OpengraphImage() {
  return guideOg("mozambique-drill");
}

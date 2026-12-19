import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("silhouette-target");
export default function OpengraphImage() {
  return guideOg("silhouette-target");
}

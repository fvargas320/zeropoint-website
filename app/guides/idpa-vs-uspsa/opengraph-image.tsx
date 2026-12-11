import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("idpa-vs-uspsa");
export default function OpengraphImage() {
  return guideOg("idpa-vs-uspsa");
}

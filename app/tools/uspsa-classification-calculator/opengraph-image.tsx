import { toolOg, toolOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = toolOgAlt("uspsa-classification-calculator");
export default function OpengraphImage() {
  return toolOg("uspsa-classification-calculator");
}

import { toolOg, toolOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = toolOgAlt("fsc-practice-test");
export default function OpengraphImage() {
  return toolOg("fsc-practice-test");
}

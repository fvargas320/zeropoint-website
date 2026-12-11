import { guideOg, guideOgAlt } from "@/lib/og-cards";

export { contentType, size } from "@/lib/share-card";
export const alt = guideOgAlt("el-presidente");
export default function OpengraphImage() {
  return guideOg("el-presidente");
}

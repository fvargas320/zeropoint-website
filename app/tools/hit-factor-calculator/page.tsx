import { HitFactorCalculator } from "@/components/tools/hit-factor-calculator";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";
import { hitFactor } from "@/content/tools";

export const metadata = toolMetadata(hitFactor);

export default function Page() {
  return <ToolPage tool={hitFactor}><HitFactorCalculator /></ToolPage>;
}

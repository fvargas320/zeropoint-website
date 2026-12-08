import { IdpaScoreCalculator } from "@/components/tools/idpa-score-calculator";
import { ToolPage, toolMetadata } from "@/components/tools/tool-page";
import { idpaScore } from "@/content/tools";

export const metadata = toolMetadata(idpaScore);

export default function Page() {
  return <ToolPage tool={idpaScore}><IdpaScoreCalculator /></ToolPage>;
}

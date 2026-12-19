import { GuidePage, GuideSection, guideMetadata } from "@/components/guides/guide-page";
import { PrintSteps } from "@/components/guides/print-options";
import { TargetGallery } from "@/components/guides/target-gallery";
import { funGallery } from "@/content/targets";
import { funTargetsGuide as guide } from "@/content/guides";

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <GuideSection id="targets" title="Pick a target">
        <TargetGallery items={funGallery} />
      </GuideSection>
      <PrintSteps />
    </GuidePage>
  );
}

import { GuidePage, GuideSection, guideMetadata } from "@/components/guides/guide-page";
import { PrintSteps } from "@/components/guides/print-options";
import { TargetGallery } from "@/components/guides/target-gallery";
import { funGallery, targetGroups } from "@/content/targets";
import { targetsGuide as guide } from "@/content/guides";

export const metadata = guideMetadata(guide);

const fun = { id: "fun", title: "Fun targets", line: "Each has its own little game.", items: funGallery.slice(0, 6) };

export default function Page() {
  return (
    <GuidePage guide={guide}>
      {[targetGroups[0], fun, ...targetGroups.slice(1)].map((g) => (
        <GuideSection key={g.id} id={g.id} title={g.title}>
          <p>{g.line}</p>
          <TargetGallery items={g.items} />
          {g.id === "fun" && <p><a href="/guides/fun-shooting-targets">See all {funGallery.length} fun targets</a></p>}
          {g.id === "silhouettes" && <p>Shooting a match? See the <a href="/guides/uspsa-target-dimensions">USPSA</a> and <a href="/guides/idpa-target-dimensions">IDPA</a> targets.</p>}
        </GuideSection>
      ))}
      <PrintSteps />
    </GuidePage>
  );
}

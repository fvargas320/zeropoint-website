import { GuidePage, GuideSection, GuideTable, HeroDiagram, guideMetadata } from "@/components/guides/guide-page";
import { PrintOptions } from "@/components/guides/print-options";
import { silhouetteWebSvg } from "@/lib/diagrams";
import { silhouetteGuide as guide } from "@/content/guides";

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide} hero={<HeroDiagram svg={silhouetteWebSvg()} />}>
      <PrintOptions target="silhouette-target" title="How do you print it?" />

      <GuideSection title="How big are the common ones?">
        <GuideTable
          caption="Silhouette sizes"
          head={["Target", "Size", "Used for"]}
          rows={[
            [<a key="b27" href="/guides/b27-target">B-27</a>, "24\" × 45\" sheet", "Carry tests, police"],
            ["B-29", "about 11.5\" × 22\" sheet", "Indoor ranges, 50 feet"],
            [<a key="q" href="/guides/fbi-q-target">FBI Q</a>, "12\" × 26\" bottle", "Carry tests, police"],
            [<a key="u" href="/guides/uspsa-target-dimensions">USPSA</a>, "17\u00a03/4\" ×\u00a029\u00a01/2\"", "USPSA matches"],
            [<a key="i" href="/guides/idpa-target-dimensions">IDPA</a>, "18\u00a01/8\" ×\u00a030\u00a03/4\"", "IDPA matches"],
            ["ZeroPoint", "15\" × 26\"", "Practice, free to print"],
          ]}
        />
      </GuideSection>
    </GuidePage>
  );
}

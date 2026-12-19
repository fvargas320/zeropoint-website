import { GuidePage, GuideSection, GuideTable, HeroDiagram, guideMetadata } from "@/components/guides/guide-page";
import { PrintOptions } from "@/components/guides/print-options";
import { fbiQ, fbiQWebSvg } from "@/lib/diagrams";
import { fbiQGuide as guide } from "@/content/guides";

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide} hero={<HeroDiagram svg={fbiQWebSvg()} />}>
      <PrintOptions target="fbi-q-target" title="How do you print an FBI Q?" />

      <GuideSection title="How big is it?">
        <GuideTable
          caption="FBI Q sizes"
          head={["Part", "Size"]}
          rows={[
            ["Sheet", "About 23\" × 35\""],
            ["Bottle", `${fbiQ.heightIn}" tall × ${fbiQ.widthIn}" wide`],
            ["Head", `${fbiQ.headIn}" × ${fbiQ.headIn}"`],
            ["Shoulders", `Widen over ${fbiQ.taperIn}"`],
            ["Body", `${fbiQ.bodyIn}" of straight sides`],
          ]}
          note="From target makers. Printed ones differ by up to an inch."
        />
      </GuideSection>

      <GuideSection title="Who uses the FBI Q?">
        <GuideTable
          caption="Carry permit tests"
          head={["State", "Distance", "To pass"]}
          rows={[
            [<a key="nj" href="/drills/new-jersey-ccw-shooting-test">New Jersey</a>, "3, 5, 7, 10 and 15 yd", "40 of 50"],
            ["Nebraska", "3, 9, 15 and 21 ft", "70% of 30"],
          ]}
        />
        <p>Somewhere else? <a href="/drills/carry-permit-shooting-test">Pick your state</a>.</p>
      </GuideSection>
    </GuidePage>
  );
}

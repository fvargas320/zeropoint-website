import { GuidePage, GuideSection, GuideTable, HeroDiagram, guideMetadata } from "@/components/guides/guide-page";
import { PrintOptions } from "@/components/guides/print-options";
import { b27Rings, b27WebSvg } from "@/lib/diagrams";
import { b27Guide as guide } from "@/content/guides";

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide} hero={<HeroDiagram svg={b27WebSvg()} />}>
      <PrintOptions target="b27-target" title="How do you print a B-27?" />

      <GuideSection title="How big are the rings?">
        <GuideTable
          caption="B-27 rings"
          head={["Ring", "Width", "Height"]}
          rows={b27Rings.map(([k, w, h]) => [k, `${w}"`, `${h}"`])}
          note="Measured from printed targets, so treat these as close, not exact. We found no published NRA figures."
        />
      </GuideSection>

      <GuideSection title="Who uses the B-27?">
        <GuideTable
          caption="Carry permit tests"
          head={["State", "Distance", "To pass"]}
          rows={[
            [<a key="il" href="/drills/illinois-concealed-carry-shooting-test">Illinois</a>, "5, 7 and 10 yd", "21 of 30"],
            ["Missouri", "7 yd", "15 of 20"],
            ["Arkansas (enhanced)", "3, 7 and 15 yd", "35 of 50"],
          ]}
        />
        <p>Somewhere else? <a href="/drills/carry-permit-shooting-test">Pick your state</a>.</p>
      </GuideSection>
    </GuidePage>
  );
}

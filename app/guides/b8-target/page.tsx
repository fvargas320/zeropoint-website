import { GuidePage, GuideSection, GuideTable, HeroDiagram, guideMetadata } from "@/components/guides/guide-page";
import { b8Rings, b8WebSvg } from "@/lib/diagrams";
import { b8Guide as guide } from "@/content/guides";

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide} hero={<HeroDiagram svg={b8WebSvg()} />}>
      <GuideSection title="How do you print it?">
        <ol>
          <li><b>Use Letter paper.</b> One sheet, 8.5&quot; × 11&quot;.</li>
          <li><b>Print at 100%.</b> Turn off “fit to page”.</li>
          <li><b>Measure the outer ring.</b> It should be 8&quot; across.</li>
        </ol>
      </GuideSection>

      <GuideSection title="How big are the rings?">
        <GuideTable
          caption="B-8 rings"
          head={["Ring", "Across", "Color"]}
          rows={b8Rings.map(([k, d]) => [k, `${d.toFixed(k === "X" ? 3 : 2)}"`, d <= 5.54 ? "Black" : "White"])}
          note="NRA Precision Pistol Rules 4.7 and 4.8. The printable stops at the 8 ring; the rest is wider than the paper."
        />
      </GuideSection>

      <GuideSection title="What can you shoot on it?">
        <GuideTable
          caption="B-8 drills"
          head={["Drill", "Distance", "Shots", "Pass"]}
          rows={[
            ["5x5", "5 yd", "5", "All in the black, in 5 s"],
            ["The Test", "10 yd", "10", "90 points, in 10 s"],
            ["Super Test", "15, 10, 5 yd", "10 at each", "270 points, in 15, 10 and 5 s"],
          ]}
          note="All start with the gun out, pointed low. As described by Shooting Illustrated."
        />
        <p>New to it? Start at 5 yards with no time limit. Want more? See our <a href="/drills">pistol drills</a>.</p>
      </GuideSection>
    </GuidePage>
  );
}

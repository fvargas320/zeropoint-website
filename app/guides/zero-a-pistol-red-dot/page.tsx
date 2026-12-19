import { GuidePage, GuideSection, GuideTable, HeroDiagram, guideMetadata } from "@/components/guides/guide-page";
import { clicksPerInch, inchesPerClick, zeroDistances } from "@/content/red-dot";
import { zeroGridSvg } from "@/lib/diagrams";
import { redDotGuide as guide } from "@/content/guides";

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide} hero={<HeroDiagram svg={zeroGridSvg(true)} />}>
      <GuideSection title="How do you zero it?">
        <ol>
          <li><b>Unload and check the screws.</b> Tighten the mount to the torque in the manual.</li>
          <li><b>Turn the dot down.</b> A bright dot looks bigger and fuzzier.</li>
          <li><b>Shoot five from a rest.</b> Aim at the center square every time.</li>
          <li><b>Find the middle of the group.</b> Count the squares to the center. Each is 1 inch.</li>
          <li><b>Turn the screws.</b> Move the hits toward the center, using the clicks below.</li>
          <li><b>Shoot five more.</b> Centered twice in a row means you&apos;re done.</li>
        </ol>
      </GuideSection>

      <GuideSection title="How many clicks do you turn?">
        <GuideTable
          caption="For a sight that moves 1 MOA a click"
          head={["Distance", "One click moves", "Clicks for 1 inch"]}
          rows={zeroDistances.map((y) => [`${y} yards`, `${inchesPerClick(y).toFixed(2)}"`, `About ${clicksPerInch(y)}`])}
          note="Many pistol sights, like the Trijicon RMR, move 1 MOA a click. Some don't: the RMRcc moves 3. Look in your manual."
        />
        <ul>
          <li><b>Example:</b> 2 inches low at 10 yards is 20 clicks up.</li>
          <li><b>Not sure which way?</b> Turn 10 clicks, shoot again and see where the group went.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Which distance should you pick?">
        <GuideTable
          caption="One 9mm pistol, zeroed at three distances"
          head={["Zeroed at", "What happened at other distances"]}
          rows={[
            ["25 yards", "All hits at 5, 12 and 25 yards within 2\" of each other"],
            ["12 yards", "About 2.25\" high at 25 yards"],
            ["5 yards", "2.75\" high at 12 yards, 5.8\" high at 25"],
          ]}
          note="Shooting Illustrated, 2020: Trijicon SRO on a 5-inch S&W M&P, 124-grain 9mm."
        />
        <ul>
          <li>The dot sits about an inch above the barrel, so a very close zero shoots high farther out.</li>
          <li>Can&apos;t hold a tight group at 25? Zero at 10 to 15 and check it at 25 later.</li>
        </ul>
      </GuideSection>
    </GuidePage>
  );
}

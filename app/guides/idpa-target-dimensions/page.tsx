import { GuidePage, GuideSection, GuideTable, HeroDiagram, guideMetadata } from "@/components/guides/guide-page";
import { idpaTargetGuide as guide } from "@/content/guides";
import { idpaRules } from "@/content/rules";
import { idpaTargetWebSvg } from "@/lib/diagrams";

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide} hero={<HeroDiagram svg={idpaTargetWebSvg()} />}>
      <GuideSection title="IDPA zone sizes and points down">
        <GuideTable
          fit
          caption="Size and points down per hit"
          head={["Zone", "Size", "Points down"]}
          rows={[
            ["-0,\u00a0body", "8\" circle", "0"],
            ["-0,\u00a0head", "4\" circle", "0"],
            ["-1,\u00a0body", "12\" wide, around the circle", "1"],
            ["-1,\u00a0head", "Rest of the 6\" ×\u00a06\" head", "1"],
            ["-3", "Body outside the -1 zone", "3"],
            ["Miss", "Off the scoring area, border included", String(idpaRules.missPointsDown)],
          ]}
          note="IDPA Rulebook 2026.2, page 20 and rule 4.12.1.1."
        />
        <ul>
          <li>Each point down adds {idpaRules.secondsPerPointDown} second to your time.</li>
          <li>A hit on a non-threat target adds {idpaRules.penaltySeconds.nonThreat} seconds.</li>
          <li>A required head shot has to land above the neckline, or it&apos;s a miss. A required body shot has to land below it.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Full IDPA target dimensions">
        <GuideTable
          caption="Official IDPA target, printed dimensions"
          head={["Part", "Size"]}
          rows={[
            ["Overall cardboard", "18 1/8\" wide × 30 3/4\" tall"],
            ["Scoring area (perforation)", "17 3/8\" wide × 30\" tall"],
            ["Non-scoring border", "3/8\" all the way around"],
            ["Head", "6\" × 6\""],
            ["Head -0 circle", "4\" diameter, 1\" from the top and sides of the head"],
            ["Body -0 circle", "8\" diameter"],
            ["Body -1 zone", "12\" wide, 10\" straight sides, 5\" lower bevel, 6\" bottom"],
            ["Shoulder bevel", "2\" across, 3\" down"],
            ["Straight sides of the target", "16\""],
            ["Bottom bevel", "5\" tall"],
            ["Perforations", "4 to 5 per inch"],
          ]}
          note="From the “Official IDPA Target” figure, IDPA Rulebook 2026.2, page 20. The width of the bottom edge is drawn but not dimensioned in the rulebook."
        />
        <p>The <a href="/printables/idpa-target-dimensions.pdf" download>free PDF</a> has a Letter page and a full-size page for a print shop.</p>
      </GuideSection>

      <GuideSection title="IDPA steel targets">
        <ul>
          <li><b>Poppers:</b> at least 24&quot; tall and 8&quot; wide. -0 if they fall, -5 if they don&apos;t.</li>
          <li><b>Plates:</b> round or square, 6&quot; or larger.</li>
          <li><b>Distance:</b> 10 yards or more. Any closer and you&apos;re disqualified.</li>
        </ul>
      </GuideSection>
    </GuidePage>
  );
}

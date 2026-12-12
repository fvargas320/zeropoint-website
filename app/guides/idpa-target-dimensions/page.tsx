import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import styles from "@/components/guides/guides.module.css";
import { idpaTargetGuide as guide } from "@/content/guides";
import { idpaRules } from "@/content/rules";
import { idpaTargetWebSvg } from "@/lib/diagrams";
import local from "./diagram.module.css";

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <GuideSection title="IDPA target dimensions">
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
      </GuideSection>

      <GuideSection title="IDPA target diagram">
        <figure className={`${styles.diagram} ${local.fig}`}>
          <div className={local.art} dangerouslySetInnerHTML={{ __html: idpaTargetWebSvg() }} />
          <figcaption>Drawn to scale from the rulebook figure; the table above has every dimension. Zone values in points down. The <a href="/printables/idpa-target-dimensions.pdf" download>PDF</a> has this diagram on Letter paper and a full-size page for a print shop.</figcaption>
        </figure>
      </GuideSection>

      <GuideSection title="IDPA scoring zones">
        <GuideTable
          caption="Points down per zone"
          head={["Zone", "Where", "Points down", "Time added"]}
          rows={[
            ["-0", "8\" body circle, 4\" head circle", "0", "0 s"],
            ["-1", "Body octagon outside the circle; rest of the head", "1", `${idpaRules.secondsPerPointDown} s`],
            ["-3", "Body outside the -1 zone", "3", "3 s"],
            ["Miss", "Off the scoring area, border included", String(idpaRules.missPointsDown), "5 s"],
            ["Hit on a non-threat", "Any hit on a non-threat target", "—", `${idpaRules.penaltySeconds.nonThreat} s each`],
          ]}
          note="IDPA Rulebook 2026.2, rules 4.12.1.1 and 4.11.2. Each point down adds 1 second."
        />
        <p>The head has no -3 zone. A shot the stage calls for in the head has to land above the neckline, and a body shot below it, or it counts as a miss.</p>
        <p>To see what your points down cost at a match, <a href="/idpa">ZeroPoint for IDPA</a> shows them stage by stage, with penalties.</p>
      </GuideSection>

      <GuideSection title="IDPA steel targets">
        <ul>
          <li>Poppers are at least 24&quot; tall and 8&quot; wide: -0 if they fall, -5 if they stay up.</li>
          <li>Round or square plates are 6&quot; or larger.</li>
          <li>Steel is shot from 10 yards or more. Closer is a disqualification.</li>
        </ul>
      </GuideSection>
    </GuidePage>
  );
}

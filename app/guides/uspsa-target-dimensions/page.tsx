import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import styles from "@/components/guides/guides.module.css";
import { uspsaTargetGuide as guide } from "@/content/guides";
import { uspsaRules } from "@/content/rules";
import { uspsaTargetWebSvg } from "@/lib/diagrams";
import local from "./diagram.module.css";

export const metadata = guideMetadata(guide);

const pts = uspsaRules.targetPoints;

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <GuideSection title="USPSA target dimensions">
        <GuideTable
          caption="USPSA target, printed dimensions"
          head={["Part", "Inches", "Centimetres"]}
          rows={[
            ["Overall", "17.72 × 29.53", "45 × 75"],
            ["Head", "5.91 × 5.91", "15 × 15"],
            ["Head A zone", "3.94 wide × 1.97 tall", "10 × 5"],
            ["Head A zone inset", ".98 from the top and each side", "2.5"],
            ["Shoulder corner cut", "1.97 × 1.97", "5 × 5"],
            ["Lower A zone", "5.91 wide × 11.02 tall", "15 × 28"],
            ["Shoulder line to lower A zone", "1.97", "5"],
            ["C zone width", "11.81", "30"],
            ["D strip, each side", "2.95", "7.5"],
            ["Body, shoulder line to bottom taper", "17.72", "45"],
            ["Non-scoring border", ".20", "0.5"],
          ]}
          note="From USPSA Competition Rules 2026-09, Appendix B1 “USPSA Target”. The rulebook prints both units; inches govern (rule 12.5)."
        />
      </GuideSection>

      <GuideSection title="USPSA target diagram">
        <figure className={`${styles.diagram} ${local.fig}`}>
          <div className={local.art} dangerouslySetInnerHTML={{ __html: uspsaTargetWebSvg() }} />
          <figcaption>Drawn to scale from Appendix B1, labelled in inches; the table above has every dimension, with centimetres. The two short C-zone diagonals are drawn as in the rulebook figure, which gives them no dimension of their own. The <a href="/printables/uspsa-target-dimensions.pdf" download>PDF</a> has this diagram on Letter paper and a full-size page for a print shop.</figcaption>
        </figure>
      </GuideSection>

      <GuideSection title="USPSA scoring zones and points">
        <GuideTable
          caption="Points per hit"
          head={["Zone", "Major", "Minor"]}
          rows={[
            ["A", String(pts.major.A), String(pts.minor.A)],
            ["C (and B on older targets)", String(pts.major.C), String(pts.minor.C)],
            ["D", String(pts.major.D), String(pts.minor.D)],
            ["Steel (popper or plate)", "5", "5"],
            ["Miss, no-shoot hit, procedural", `−${uspsaRules.penalty}`, `−${uspsaRules.penalty}`],
          ]}
          note="Appendix B1 scoring table; penalties from rules 9.4 and 10.1.2. A hit touching a line scores the higher value."
        />
        <p>Points minus penalties, divided by time, is your hit factor. Try it with the <a href="/tools/hit-factor-calculator">hit factor calculator</a>.</p>
        <p>To see what your C and D hits cost at a match, <a href="/uspsa">ZeroPoint for USPSA</a> shows the points you dropped on each stage.</p>
      </GuideSection>

      <GuideSection title="Other USPSA targets">
        <ul>
          <li><b>IPSC target.</b> The octagon (45 × 57 cm, 17.72&quot; × 22.44&quot;) is also approved, but it can&apos;t share a stage with USPSA targets.</li>
          <li><b>Half-size targets.</b> Half-size USPSA (22.5 × 37.5 cm, 8.86&quot; × 14.76&quot;) and IPSC targets are approved at all match levels.</li>
          <li><b>Poppers.</b> The USPSA Popper has a 12&quot; calibration circle and stands about 42&quot; tall; the Mini Popper has an 8&quot; circle and is 28&quot; tall.</li>
          <li><b>Plates.</b> Round plates are 8&quot; to 12&quot; across; square or rectangular plates 6&quot; to 12&quot; a side. Both score 5.</li>
        </ul>
      </GuideSection>
    </GuidePage>
  );
}

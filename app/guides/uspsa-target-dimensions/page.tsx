import { GuidePage, GuideSection, GuideTable, HeroDiagram, guideMetadata } from "@/components/guides/guide-page";
import { uspsaTargetGuide as guide } from "@/content/guides";
import { uspsaRules } from "@/content/rules";
import { uspsaTargetWebSvg } from "@/lib/diagrams";

export const metadata = guideMetadata(guide);

const pts = uspsaRules.targetPoints;

export default function Page() {
  return (
    <GuidePage guide={guide} hero={<HeroDiagram svg={uspsaTargetWebSvg()} />}>
      <GuideSection title="A zone, C zone and D zone size">
        <GuideTable
          fit
          caption="Size and points per hit"
          head={["Zone", "Size", "Major", "Minor"]}
          rows={[
            ["A, body", "5.91\" ×\u00a011.02\"", String(pts.major.A), String(pts.minor.A)],
            ["A, head", "3.94\" ×\u00a01.97\"", String(pts.major.A), String(pts.minor.A)],
            ["C, body", "11.81\" ×\u00a017.72\"", String(pts.major.C), String(pts.minor.C)],
            ["C, head", "Rest of the head", String(pts.major.C), String(pts.minor.C)],
            ["D", "Body outside the C zone", String(pts.major.D), String(pts.minor.D)],
          ]}
          note="Width × height, from USPSA Competition Rules 2026-09, Appendix B1. The C zone is measured around the A zone, at its widest and tallest."
        />
        <ul>
          <li>A hit that touches a line gets the higher score.</li>
          <li>Steel scores 5. A miss, no-shoot hit or procedural costs {uspsaRules.penalty}.</li>
          <li>Points, minus penalties, ÷ time = your hit factor. Try the <a href="/tools/hit-factor-calculator">hit factor calculator</a>.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Full USPSA target dimensions">
        <GuideTable
          caption="USPSA target, printed dimensions"
          head={["Part", "Inches", "cm"]}
          rows={[
            ["Overall", "17.72 × 29.53", "45\u00a0×\u00a075"],
            ["Head", "5.91 × 5.91", "15\u00a0×\u00a015"],
            ["Head A zone", "3.94 wide × 1.97 tall", "10\u00a0×\u00a05"],
            ["Head A zone inset", ".98 from the top and each side", "2.5"],
            ["Shoulder corner cut", "1.97 × 1.97", "5\u00a0×\u00a05"],
            ["Lower A zone", "5.91 wide × 11.02 tall", "15\u00a0×\u00a028"],
            ["Shoulder line to lower A zone", "1.97", "5"],
            ["C zone, body", "11.81 wide × 17.72 tall", "30\u00a0×\u00a045"],
            ["D strip, each side", "2.95", "7.5"],
            ["Body, shoulder line to bottom taper", "17.72", "45"],
            ["Non-scoring border", ".20", "0.5"],
          ]}
          note="From USPSA Competition Rules 2026-09, Appendix B1 “USPSA Target”. The rulebook prints both units; inches govern (rule 12.5)."
        />
        <p>The <a href="/printables/uspsa-target-dimensions.pdf" download>free PDF</a> has a Letter page and a full-size page for a print shop.</p>
      </GuideSection>

      <GuideSection title="Other USPSA targets">
        <ul>
          <li><b>IPSC target:</b> 17.72&quot; × 22.44&quot;. Allowed, but not mixed with USPSA targets on one stage.</li>
          <li><b>Half-size USPSA:</b> 8.86&quot; × 14.76&quot;. Allowed at every match level.</li>
          <li><b>USPSA Popper:</b> about 42&quot; tall, with a 12&quot; calibration circle.</li>
          <li><b>Mini Popper:</b> 28&quot; tall, with an 8&quot; circle.</li>
          <li><b>Plates:</b> round, 8&quot; to 12&quot;. Square, 6&quot; to 12&quot; a side. Each scores 5.</li>
        </ul>
      </GuideSection>
    </GuidePage>
  );
}

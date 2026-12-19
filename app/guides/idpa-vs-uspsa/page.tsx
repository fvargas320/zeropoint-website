import { GuidePage, GuideSection, GuideTable, HeroDiagram, guideMetadata } from "@/components/guides/guide-page";
import { idpaVsUspsaGuide as guide } from "@/content/guides";
import { idpaVsUspsaWebSvg } from "@/lib/diagrams";

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide} hero={<HeroDiagram svg={idpaVsUspsaWebSvg()} />}>
      <GuideSection title="IDPA vs USPSA at a glance">
        <GuideTable
          caption="Side by side"
          head={["", "IDPA", "USPSA"]}
          rows={[
            ["Scoring", "Time plus: raw time + 1 s per point down + penalties. Lowest wins.", "Hit factor: points minus penalties ÷ time. Highest wins; stage points scale to the best hit factor."],
            ["Target", "Silhouette with -0, -1 and -3 zones (18 1/8\" × 30 3/4\")", "A, C and D zones (17.72\" × 29.53\"), or the octagon IPSC target"],
            ["Penalties", "Procedural 3 s, non-threat hit 5 s, flagrant 10 s, FTDR 20 s", "Miss, no-shoot or procedural −10 points each"],
            ["Power factor", "A floor per division (105 to 165); no major/minor scoring", "Major (165) scores more for C and D hits; minor is 125"],
            ["Divisions", "8: SSP, ESP, CDP, CCP, CO, REV, BUG, PCC", "9: Open, Limited, Limited-10, Production, Single-Stack, Revolver, Carry Optics, Limited Optics, PCC"],
            ["Classes", "Novice, Marksman, Sharpshooter, Expert, Master, Distinguished Master", "D, C, B, A, Master, Grandmaster"],
            ["How you get classed", "A classifier time (5x5 or standard), or promotion at a sanctioned match", "Average of your best 6 of your last 8 classifier percentages"],
            ["Gear", "Carry-style gear; cover garment required unless the stage says otherwise", "Anything the division allows; no cover garment"],
            ["Stage style", "Self-defense scenarios; cover is mandatory; targets by threat order", "Freestyle: you choose the order and where to shoot from"],
            ["Round limit", "No string of fire needs more than 18 rounds; magazines capped per division", "Set by the stage; capacity set by division"],
          ]}
          note="IDPA Rulebook 2026.2 and USPSA Competition Rules 2026-09. See the IDPA and USPSA division guides for every division's limits."
        />
      </GuideSection>

      <GuideSection title="Scoring: time plus vs hit factor">
        <ul>
          <li><b>IDPA:</b> each point down adds a second. 20 seconds, 4 points down and a 3-second penalty is 27 seconds.</li>
          <li><b>USPSA:</b> points ÷ time. 110 points in 20 seconds is a 5.5 hit factor.</li>
        </ul>
      </GuideSection>

      <GuideSection title="IPSC vs USPSA">
        <p>USPSA is the United States region of IPSC, with its own rulebook.</p>
        <ul>
          <li><b>Target:</b> USPSA&apos;s has a head. IPSC&apos;s is an octagon.</li>
          <li><b>Major:</b> 165 in USPSA. In IPSC, 160 for Open and 170 for Standard.</li>
          <li><b>Divisions:</b> IPSC has Standard, Classic and Optics. USPSA has Limited, Single-Stack and Carry Optics.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Which should you shoot first?">
        <ul>
          <li><b>You carry:</b> IDPA. Bring the gun and holster you already use.</li>
          <li><b>You want to go fast:</b> USPSA. You plan your own way through.</li>
          <li><b>Not sure:</b> shoot whichever is closest to you.</li>
        </ul>
      </GuideSection>
    </GuidePage>
  );
}

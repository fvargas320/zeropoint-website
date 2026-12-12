import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import { idpaVsUspsaGuide as guide } from "@/content/guides";

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide}>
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
        <p>In IDPA, accuracy is measured in time: every point down adds a second. A 20-second run with 4 points down and a procedural is 20 + 4 + 3 = 27 seconds.</p>
        <p>In USPSA, speed and accuracy trade through the hit factor. 110 points in 20 seconds is a 5.5 hit factor. Shooting faster with more C hits can score higher, and major power factor makes those C and D hits worth more.</p>
      </GuideSection>

      <GuideSection title="IPSC vs USPSA">
        <p>USPSA is the United States region of IPSC, but it writes its own rulebook. The main differences:</p>
        <ul>
          <li>USPSA has its own target with a head; IPSC matches use the octagon target. USPSA allows both, just not in the same stage.</li>
          <li>USPSA major is 165 in every major division. IPSC sets 160 for Open and 170 for Standard. Minor is 125 in both.</li>
          <li>The divisions differ: IPSC has Standard, Classic, Production Optics and Optics; USPSA has Limited, Limited-10, Single-Stack, Carry Optics and Limited Optics.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Which should you shoot first?">
        <p>Shoot what&apos;s near you and fits your gun. If you carry, IDPA lets you compete with that gun and holster. If you want to shoot fast and plan your own way through a stage, start with USPSA. Both run local matches most weekends, and plenty of shooters do both.</p>
        <p>If you shoot both, ZeroPoint keeps each sport&apos;s results and class in one app: <a href="/uspsa">USPSA</a> · <a href="/idpa">IDPA</a>.</p>
      </GuideSection>
    </GuidePage>
  );
}

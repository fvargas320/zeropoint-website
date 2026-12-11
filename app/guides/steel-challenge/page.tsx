import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import { steelChallengeGuide as guide } from "@/content/guides";
import { scsaRules } from "@/content/rules";

export const metadata = guideMetadata(guide);

// Plates per stage, from the Appendix B stage diagrams (SCSA rulebook 2026-09).
const plates: Record<string, string> = {
  "SC-101": "Four 10\" rounds, 12\" stop plate",
  "SC-102": "Two 10\" rounds, two 18\"×24\" rectangles, 12\" stop; shot from two boxes",
  "SC-103": "Four 18\"×24\" rectangles, 12\" stop",
  "SC-104": "Two 12\" rounds, two 18\"×24\" rectangles, 12\" stop; move between boxes",
  "SC-105": "10\" and 12\" rounds, two 18\"×24\" rectangles, 12\" stop",
  "SC-106": "Two 10\" and two 12\" rounds, 12\" stop",
  "SC-107": "Four 12\" rounds, 18\"×24\" rectangle stop plate",
  "SC-108": "Four 12\" rounds, 12\" stop",
};

const start: Record<string, string> = {
  RFPO: "Low ready", RFPI: "Low ready", RFRO: "Low ready", RFRI: "Low ready", PCCO: "Low ready", PCCI: "Low ready", RRO: "Low ready", RRI: "Low ready",
  OPN: "Holster", LTD: "Holster", LO: "Holster", CO: "Holster", PROD: "Holster", SS: "Holster", OSR: "Holster", ISR: "Holster",
};
const sights: Record<string, string> = {
  RFPO: "Optics", RFPI: "Iron sights", RFRO: "Optics", RFRI: "Iron sights", PCCO: "Optics", PCCI: "Iron sights", RRO: "Optics", RRI: "Iron sights",
  OPN: "Optics, comps and ports allowed", LTD: "Iron sights", LO: "Slide-mounted optic required", CO: "Slide-mounted optic required, approved-list gun",
  PROD: "Iron sights, 15-round magazines, approved-list gun", SS: "Iron sights", OSR: "Optics, comps and ports allowed", ISR: "Iron sights, no comps or ports",
};

export default function Page() {
  const bands = scsaRules.classBands;
  return (
    <GuidePage guide={guide}>
      <GuideSection title="The 8 Steel Challenge stages">
        <GuideTable
          caption="Official stages"
          head={["Stage", "Name", "Strings (counted)", "Plates"]}
          rows={scsaRules.stages.map((s) => [s.code, s.name, `${s.strings} (best ${s.counted})`, plates[s.code]])}
          note="Every stage has five plates; the stop plate is shot last. Stage layouts: SCSA rulebook Appendix B."
        />
      </GuideSection>

      <GuideSection title="How Steel Challenge is scored">
        <ul>
          <li>Your time is your score. Lowest total wins.</li>
          <li>Hit every standard plate at least once, then the stop plate. Fire as many rounds as you need.</li>
          <li>Each standard plate not hit before the stop plate adds {scsaRules.penalties.miss} seconds.</li>
          <li>A string is capped at {scsaRules.penalties.maxString} seconds. Missing the stop plate scores the full 30.</li>
          <li>Your worst string on each stage is thrown out. Your stage times add up to your match time.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Steel Challenge divisions">
        <GuideTable
          caption={`${scsaRules.divisions.length} divisions`}
          head={["Division", "Sights and gear", "Start"]}
          rows={scsaRules.divisions.map((d) => [`${d.name} (${d.code})`, sights[d.code], start[d.code]])}
          note="Holster starts are with hands at surrender; low ready points the gun at an aiming point 10 ft ahead. Rimfire Revolver (RRO, RRI) is provisional in 2026."
        />
        <p>There is no power factor in Steel Challenge. Centerfire handguns need 9×19 or .38 Special or larger. Rimfire is .22 LR only. PCC velocity tops out at 1,600 fps.</p>
      </GuideSection>

      <GuideSection title="Steel Challenge classification">
        <p>Your classification percent is the sum of the peak times for the stages you&apos;ve shot, divided by the sum of your best times on those stages, times 100. You need at least {scsaRules.classification.minStages} of the 8 stages in a division. Your best time on each stage counts, and your class never drops.</p>
        <GuideTable
          caption="SCSA classes"
          head={["Class", "Classification %"]}
          rows={bands.map(([c, min], i) => [scsaRules.classNames[c], i === 0 ? `${min}% and up` : `${min}% to under ${bands[i - 1][1]}%`])}
        />
        <p>Peak times for every division and stage are on the <a href="/tools/steel-challenge-calculator">Steel Challenge calculator</a> and in the printable chart.</p>
      </GuideSection>

      <GuideSection title="Range commands">
        <ol>
          <li>Make ready (up to one minute to get set)</li>
          <li>Are you ready?</li>
          <li>Stand by, then the start signal within 1 to 4 seconds</li>
          <li>If you are finished, unload and show clear</li>
          <li>If clear, hammer down, holster (flag for long guns)</li>
          <li>Range is clear</li>
        </ol>
        <p>Eye and ear protection are required. It&apos;s a cold range: guns stay unloaded except on the firing line.</p>
      </GuideSection>
    </GuidePage>
  );
}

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
          <li><b>Your time is your score.</b> Lowest total wins.</li>
          <li><b>Stop plate last.</b> Hit every other plate first. Fire as many rounds as you need.</li>
          <li><b>Missed a plate?</b> Add {scsaRules.penalties.miss} seconds.</li>
          <li><b>Missed the stop plate?</b> The run scores {scsaRules.penalties.maxString} seconds, which is also the most any run can score.</li>
          <li><b>Slowest run dropped</b> on every stage.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Steel Challenge divisions">
        <GuideTable
          caption={`${scsaRules.divisions.length} divisions`}
          head={["Division", "Sights and gear", "Start"]}
          rows={scsaRules.divisions.map((d) => [`${d.name} (${d.code})`, sights[d.code], start[d.code]])}
          note="Holster starts are with hands at surrender; low ready points the gun at an aiming point 10 ft ahead. Rimfire Revolver (RRO, RRI) is provisional in 2026."
        />
        <ul>
          <li><b>Centerfire handguns:</b> 9×19, .38 Special or larger</li>
          <li><b>Rimfire:</b> .22 LR only</li>
          <li><b>PCC:</b> 1,600 fps at most</li>
          <li><b>Power factor:</b> none</li>
        </ul>
      </GuideSection>

      <GuideSection title="Steel Challenge classification">
        <ul>
          <li><b>Your percent:</b> the peak times for your stages ÷ your best times on them, × 100.</li>
          <li><b>To get a class:</b> at least {scsaRules.classification.minStages} of the 8 stages in one division.</li>
          <li><b>Your class never drops.</b></li>
        </ul>
        <GuideTable
          caption="SCSA classes"
          head={["Class", "Classification %"]}
          rows={bands.map(([c, min], i) => [scsaRules.classNames[c], i === 0 ? `${min}% and up` : `${min}% to under ${bands[i - 1][1]}%`])}
        />
        <p>See every peak time in the <a href="/tools/steel-challenge-calculator">Steel Challenge calculator</a>.</p>
      </GuideSection>

      <GuideSection title="Range commands">
        <ol>
          <li><b>&ldquo;Make ready.&rdquo;</b> You have up to a minute to get set.</li>
          <li><b>&ldquo;Are you ready?&rdquo;</b> Speak up if you&apos;re not.</li>
          <li><b>&ldquo;Stand by.&rdquo;</b> The beep comes 1 to 4 seconds later.</li>
          <li><b>&ldquo;If you are finished, unload and show clear.&rdquo;</b> Show the range officer an empty gun.</li>
          <li><b>&ldquo;If clear, hammer down, holster.&rdquo;</b> Long guns get a chamber flag.</li>
          <li><b>&ldquo;Range is clear.&rdquo;</b> The run is over.</li>
        </ol>
        <p>Wear eye and ear protection. Guns stay unloaded except on the firing line.</p>
      </GuideSection>
    </GuidePage>
  );
}

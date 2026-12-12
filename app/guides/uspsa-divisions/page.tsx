import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import { uspsaDivisionsGuide as guide } from "@/content/guides";

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <GuideSection title="All USPSA divisions">
        <GuideTable
          caption="USPSA divisions at a glance"
          head={["Division", "Scoring", "Optic", "Magazines / capacity", "Comp", "Max weight"]}
          rows={[
            ["Open", "Major 165 or minor 125", "Yes", "6.742\" (171.25 mm) mags, no round limit", "Yes", "None"],
            ["Limited", "Major (.40, 10mm, .357 SIG) or minor", "No", "5.561\" (141.25 mm) mags, no round limit", "No", "None"],
            ["Limited-10", "Major (.40, 10mm, .357 SIG) or minor", "Yes, per the 2026-09 rulebook", "10 rounds per magazine", "No", "None"],
            ["Production", "Minor only", "No", "15 rounds per magazine; must fit the box", "No", "59 oz"],
            ["Single-Stack", "Major (.40, 10mm, .357 SIG) or minor", "No", "8 rounds major, 10 minor; 1911 pattern", "No", "45 oz"],
            ["Revolver", "Major or minor", "No", "6 shots before a reload if major, 8 if minor", "No", "None"],
            ["Carry Optics", "Minor only", "Required, on the slide", "141.25 mm mags, no round limit", "No", "59 oz with optic"],
            ["Limited Optics", "Minor only", "Required, on the slide", "141.25 mm mags, no round limit", "No", "None"],
            ["PCC", "Minor only", "Yes", "No limit stated; 1,600 fps max", "Yes", "None"],
          ]}
          note="USPSA Competition Rules 2026-09, Appendix D1 to D9. Minor is 125 in every division. Every handgun needs at least a 9×19 mm cartridge."
        />
        <p>Power factor is bullet weight × velocity ÷ 1,000, decimals dropped. Check your load with the <a href="/tools/power-factor-calculator">power factor calculator</a>.</p>
      </GuideSection>

      <GuideSection id="carry-optics" title="Carry Optics rules">
        <ul>
          <li>A red dot is required, mounted directly on the slide between the rear of the slide and the ejection port.</li>
          <li>Minor only. Magazines up to 141.25 mm (5.561&quot;) long, with no round limit.</li>
          <li>59 oz max with the optic and an empty magazine. No box.</li>
          <li>The gun must be on the USPSA approved list (uspsa.org/productionlist) and meet the Carry Optics rules. Double action, DA/SA and striker-fired only.</li>
          <li>No compensators, barrel ports or external magwells. Production-style holster, gun and mags within 2 1/8&quot; of the belt.</li>
        </ul>
      </GuideSection>

      <GuideSection id="limited-optics" title="Limited Optics rules">
        <ul>
          <li>A red dot is required, on the slide, same wording as Carry Optics.</li>
          <li>Minor only. Magazines up to 141.25 mm (5.561&quot;), or 171.25 mm in single-stack guns; no round limit.</li>
          <li>No approved list, no weight limit, no box and no holster limit. No compensators or barrel ports.</li>
        </ul>
      </GuideSection>

      <GuideSection id="production" title="Production rules">
        <ul>
          <li>Minor only, 15 rounds per magazine after the start signal.</li>
          <li>Iron sights only (notch and post). No compensators or barrel ports.</li>
          <li>The gun, with an empty magazine in, must fit an 8 15/16&quot; × 6&quot; × 1 5/8&quot; box and weigh 59 oz or less.</li>
          <li>Approved-list guns only: double action, DA/SA or striker-fired. Hammer guns start hammer down.</li>
        </ul>
      </GuideSection>

      <GuideSection id="pcc" title="PCC rules">
        <ul>
          <li>9mm, .357 SIG, .40 S&amp;W, 10mm or .45 ACP. Minor only, at no more than 1,600 fps.</li>
          <li>Needs a stock and is fired from the shoulder. Optics, compensators and lights are allowed; suppressors are not.</li>
          <li>Semi-auto only: no binary or forced-reset triggers.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Major and minor">
        <p>Major scores 4 for a C and 2 for a D; minor scores 3 and 1. An A is 5 either way. If your ammo misses major at the chronograph but makes 125, the whole match is rescored as minor. Under 125, you can keep shooting but not for score.</p>
        <p><a href="/uspsa">ZeroPoint for USPSA</a> keeps your results and projected class for each division you shoot.</p>
      </GuideSection>
    </GuidePage>
  );
}

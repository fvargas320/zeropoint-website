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
        <p>Check your ammo with the <a href="/tools/power-factor-calculator">power factor calculator</a>.</p>
      </GuideSection>

      <GuideSection id="carry-optics" title="Carry Optics rules">
        <ul>
          <li><b>Optic:</b> a red dot is required, mounted on the slide.</li>
          <li><b>Magazines:</b> up to 141.25 mm (5.561&quot;), with no round limit.</li>
          <li><b>Weight:</b> 59 oz at most, with the optic and an empty magazine.</li>
          <li><b>Gun:</b> on USPSA&apos;s approved list. Double action, DA/SA or striker-fired.</li>
          <li><b>Not allowed:</b> compensators, barrel ports and external magwells.</li>
          <li><b>Holster:</b> Production style, within 2 1/8&quot; of the belt.</li>
          <li><b>Scoring:</b> minor only.</li>
        </ul>
      </GuideSection>

      <GuideSection id="limited-optics" title="Limited Optics rules">
        <ul>
          <li><b>Optic:</b> a red dot is required, mounted on the slide.</li>
          <li><b>Magazines:</b> up to 141.25 mm (5.561&quot;), or 171.25 mm in single-stack guns. No round limit.</li>
          <li><b>No limits</b> on weight, size, holster or gun list.</li>
          <li><b>Not allowed:</b> compensators and barrel ports.</li>
          <li><b>Scoring:</b> minor only.</li>
        </ul>
      </GuideSection>

      <GuideSection id="production" title="Production rules">
        <ul>
          <li><b>Rounds:</b> 15 per magazine after the start signal.</li>
          <li><b>Sights:</b> iron only, notch and post.</li>
          <li><b>Size:</b> fits an 8 15/16&quot; × 6&quot; × 1 5/8&quot; box with an empty magazine in.</li>
          <li><b>Weight:</b> 59 oz at most.</li>
          <li><b>Gun:</b> on the approved list. Double action, DA/SA or striker-fired, and hammer guns start hammer down.</li>
          <li><b>Not allowed:</b> compensators and barrel ports.</li>
          <li><b>Scoring:</b> minor only.</li>
        </ul>
      </GuideSection>

      <GuideSection id="pcc" title="PCC rules">
        <ul>
          <li><b>Caliber:</b> 9mm, .357 SIG, .40 S&amp;W, 10mm or .45 ACP, up to 1,600 fps.</li>
          <li><b>Stock:</b> required, and fired from the shoulder.</li>
          <li><b>Allowed:</b> optics, compensators and lights.</li>
          <li><b>Not allowed:</b> suppressors, binary triggers and forced-reset triggers.</li>
          <li><b>Scoring:</b> minor only.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Major and minor">
        <GuideTable caption="Points per hit" head={["Zone", "Major (165)", "Minor (125)"]} rows={[["A", "5", "5"], ["C", "4", "3"], ["D", "2", "1"]]} />
        <p><b>If your ammo is too slow at the match:</b></p>
        <ul>
          <li>Under 165 but at least 125: your whole match is scored minor.</li>
          <li>Under 125: you can keep shooting, but not for score.</li>
        </ul>
      </GuideSection>
    </GuidePage>
  );
}

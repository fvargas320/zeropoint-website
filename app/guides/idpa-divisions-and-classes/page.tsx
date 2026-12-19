import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import { idpaDivisionsGuide as guide } from "@/content/guides";
import { idpaRules } from "@/content/rules";

export const metadata = guideMetadata(guide);

const fiveByFive = idpaRules.classifiers.fiveByFive;

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <GuideSection title="The 8 IDPA divisions">
        <GuideTable
          caption="IDPA divisions at a glance"
          head={["Division", "Caliber", "Capacity", "Max weight", "Optic", "Min power factor"]}
          rows={[
            ["Stock Service Pistol (SSP)", "9mm or larger", "15 + 1", "43 oz", "No", "125"],
            ["Enhanced Service Pistol (ESP)", "9mm or larger", "10 + 1", "43 oz", "No", "125"],
            ["Custom Defensive Pistol (CDP)", ".45 ACP only", "8 + 1", "43 oz", "No", "165"],
            ["Compact Carry Pistol (CCP)", "9mm or larger, barrel 4 3/8\" or less", "10 + 1", "38 oz", "No", "105"],
            ["Carry Optics (CO)", "9mm or larger", "10 + 1", "45 oz with empty magazine", "Required, on the slide", "125"],
            ["Revolver, stock (REV)", ".38 Special or larger, rimmed", "6", "43 oz", "No", "105"],
            ["Revolver, enhanced (REV)", ".357 Magnum or larger", "6", "50 oz", "No", "155"],
            ["Back-Up Gun, semi-auto (BUG)", "9mm or larger, barrel 3 1/2\" or less", "8 + 1", "26 oz", "No", "105"],
            ["Back-Up Gun, revolver (BUG)", ".38 or larger, barrel 2 1/2\" or less", "5", "26 oz", "No", "105"],
            ["Pistol Caliber Carbine (PCC)", "9mm, .357 Sig, .40, 10mm, .45 ACP", "30 per magazine", "—", "Allowed", "135"],
          ]}
          note={`IDPA Rulebook 2026.2 (8.1.3, 8.3.4) and Equipment Appendices 2026.2. “+ 1” is the round in the chamber. Pistols in SSP, ESP, CDP and CO must fit an 8 3/4" × 6" × 1 5/8" box; CCP 7 3/4" × 5 3/8" × 1 3/8"; BUG 6 1/2" × 4 5/8" × 1 3/8".`}
        />
        <p>Check your ammo with the <a href="/tools/power-factor-calculator">power factor calculator</a>.</p>
      </GuideSection>

      <GuideSection id="carry-optics" title="IDPA Carry Optics rules">
        <ul>
          <li><b>Optic:</b> a red dot is required, mounted on the slide.</li>
          <li><b>Weight:</b> 45 oz at most, with an empty magazine.</li>
          <li><b>Rounds:</b> 10 in the magazine, plus one in the chamber.</li>
          <li><b>Power factor:</b> at least 125.</li>
          <li><b>Everything else</b> follows ESP.</li>
        </ul>
      </GuideSection>

      <GuideSection title="IDPA classes">
        <GuideTable
          caption="IDPA classifications, lowest to highest"
          head={["Class", "How you get it"]}
          rows={[
            ["Novice (NV)", "Slower than the Marksman classifier time"],
            ["Marksman (MM)", "Classifier time or match promotion"],
            ["Sharpshooter (SS)", "Classifier time or match promotion"],
            ["Expert (EX)", "Classifier time or match promotion"],
            ["Master (MA)", "Classifier time or match promotion"],
            ["Distinguished Master (DM)", "Win, or finish within 3% of, the Division Champion at a Tier 5 match"],
          ]}
          note="IDPA Match Administration Rules 2026, M-18. You have a separate class in each division."
        />
        <p><b>Three ways to move up:</b></p>
        <ul>
          <li><b>Shoot a classifier</b> fast enough for the next class.</li>
          <li><b>Place well at a sanctioned match.</b> First in class moves up after beating 10 shooters, second needs 20, third 30.</li>
          <li><b>Equity.</b> Your semi-auto divisions can only be one class apart, so the low one gets raised.</li>
        </ul>
        <p>Your class doesn&apos;t go down.</p>
      </GuideSection>

      <GuideSection title="IDPA 5x5 classifier times">
        <p>One target at 10 yards, 25 rounds in 4 strings:</p>
        <ul>
          <li>Freestyle</li>
          <li>Strong hand only</li>
          <li>With a reload</li>
          <li>Four to the body, one to the head</li>
        </ul>
        <GuideTable
          caption={`5x5 class times (effective ${fiveByFive.effective})`}
          head={["Division", "Master", "Expert", "Sharpshooter", "Marksman"]}
          rows={idpaRules.divisions.map((d) => {
            const row = Object.fromEntries(fiveByFive.thresholds[d.code] ?? []);
            return [`${d.code}`, ...["MA", "EX", "SS", "MM"].map((c) => (row[c] ? `${row[c].toFixed(2)} s` : "—"))];
          })}
          note="At or under the time earns the class. Slower than Marksman is Novice. Source: idpa.com/resources."
        />
      </GuideSection>

      <GuideSection title="IDPA rules that trip up new shooters">
        <ul>
          <li><b>Cover.</b> Use it when it&apos;s there. Shooting past the fault line costs 3 seconds.</li>
          <li><b>Reloads.</b> Drop an empty magazine, never one with ammo in it.</li>
          <li><b>Order.</b> Shoot targets near to far, as they appear around cover.</li>
          <li><b>Concealment.</b> A cover garment is required unless the stage says otherwise.</li>
          <li><b>Holster.</b> Strong side only. Appendix is allowed inside the waistband. No cross-draw, shoulder or small-of-back holsters.</li>
          <li><b>Round count.</b> No string of fire needs more than 18 rounds.</li>
          <li><b>Finger.</b> Off the trigger while loading, drawing, holstering and moving. The second time, you&apos;re disqualified.</li>
        </ul>
      </GuideSection>
    </GuidePage>
  );
}

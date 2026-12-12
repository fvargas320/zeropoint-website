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
        <p>Power factor is bullet weight in grains times velocity in fps, divided by 1,000, with decimals dropped. Work yours out with the <a href="/tools/power-factor-calculator">power factor calculator</a>.</p>
      </GuideSection>

      <GuideSection id="carry-optics" title="IDPA Carry Optics rules">
        <ul>
          <li>A red dot is required, mounted directly on the slide between its rear and the ejection port.</li>
          <li>Max weight 45 oz with an empty magazine (ESP is 43 oz).</li>
          <li>10 rounds in the magazine plus one chambered; minimum power factor 125.</li>
          <li>Everything else follows ESP: calibers, holsters, magazine pouches and modifications.</li>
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
        <p>Three things move you up: a classifier, a promotion at a sanctioned match, or an equity promotion (your semi-auto divisions can be at most one class apart). At a sanctioned match, the class winner moves up after beating 10 shooters in their class or higher; second place needs 20, third 30, and so on. Your class does not go down.</p>
        <p><a href="/idpa">ZeroPoint for IDPA</a> tracks your classifier runs by division and shows the 5x5 time you need for the next class.</p>
      </GuideSection>

      <GuideSection title="IDPA 5x5 classifier times">
        <p>The 5x5 is one target at 10 yards: 25 rounds in 4 strings (freestyle, strong hand only, a reload string, and four to the body plus one to the head). Your final time sets your class.</p>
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
          <li><b>Cover.</b> Use it when it&apos;s there. Cover is set by fault lines; shooting a target while faulting is a procedural (3 s).</li>
          <li><b>Reloads.</b> Leaving a magazine with ammo behind is a procedural. An empty magazine can drop.</li>
          <li><b>Order.</b> Shoot targets in order of threat, near to far, as they appear around cover (tactical priority).</li>
          <li><b>Concealment.</b> A cover garment is required unless the stage says otherwise.</li>
          <li><b>Holster.</b> Strong side only: inside the waistband 12 to 4 o&apos;clock, outside 2 to 4 o&apos;clock (right-handed). Appendix carry is allowed inside the waistband. No cross-draw, shoulder or small-of-back holsters.</li>
          <li><b>Round count.</b> No string of fire needs more than 18 rounds.</li>
          <li><b>Finger.</b> Outside the trigger guard while loading, drawing, holstering and moving. First time is a procedural, second is a DQ.</li>
        </ul>
      </GuideSection>
    </GuidePage>
  );
}

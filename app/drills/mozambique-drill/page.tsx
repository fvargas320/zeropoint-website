import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import { mozambiqueDrill as guide } from "@/content/drills";

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <GuideSection title="Mozambique drill setup">
        <GuideTable
          caption="What the drill defines, and what it doesn't"
          head={["Part", "Standard"]}
          rows={[
            ["Rounds", "3: two to the body, one to the head"],
            ["Body zone", "About 8 inches (American Rifleman)"],
            ["Head zone", "About a 4-inch triangle, eyes to upper lip (American Rifleman)"],
            ["Distance", "No official distance"],
            ["Par time", "No official par"],
            ["Other names", "Failure drill; failure to stop"],
          ]}
          note="Sources: Shooting Illustrated, “The Mozambique Drill: A History and How-To”; American Rifleman, “The Failure Drill” (2015)."
        />
      </GuideSection>

      <GuideSection title="How to run the Mozambique drill">
        <ol>
          <li>Pick a distance where you can make the head shot every time, and keep it fixed.</li>
          <li>On the beep, fire two shots into the body zone.</li>
          <li>Take a moment to see whether they worked, then fire one deliberate shot into the head zone.</li>
          <li>Record your time and whether all three hits landed in their zones.</li>
        </ol>
        <p>American Rifleman calls the fast “bam-bam-bam” version incorrect: the pause is part of the drill. Move back only when the head shot stays clean.</p>
      </GuideSection>

      <GuideSection title="Common mistakes">
        <ul>
          <li>Rushing the head shot at the same pace as the body pair.</li>
          <li>Counting a run with a missed head shot. A miss there is a failed run.</li>
          <li>Starting too far back. Make it clean first.</li>
          <li>Changing distance between runs, so your times don&apos;t compare.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Where the Mozambique drill comes from">
        <p>Mike Rousseau, a mercenary in Mozambique&apos;s war of independence (1964 to 1974), shot an attacker twice in the chest at the airport in Lourenço Marques, now Maputo. The man kept coming, and Rousseau&apos;s third shot, aimed at the head, stopped him.</p>
        <p>Rousseau told Jeff Cooper, who named the drill and taught it at his school, Gunsite. Around 1980, LAPD SWAT officers began calling it the failure drill, and Cooper said to call it whatever they liked as long as it was taught.</p>
      </GuideSection>
    </GuidePage>
  );
}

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
          <li><b>Pick a distance.</b> One where you make the head shot every time.</li>
          <li><b>Two to the body.</b> Fire on the beep.</li>
          <li><b>Pause.</b> See whether they worked. It&apos;s part of the drill.</li>
          <li><b>One to the head.</b> Make it deliberate.</li>
          <li><b>Write it down.</b> Time, and whether all three hit.</li>
        </ol>
      </GuideSection>

      <GuideSection title="Common mistakes">
        <ul>
          <li><b>Rushing the head shot.</b> It&apos;s not one fast string.</li>
          <li><b>Counting a run with a missed head shot.</b> That&apos;s a fail.</li>
          <li><b>Starting too far back.</b> Get it clean up close first.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Where the Mozambique drill comes from">
        <ul>
          <li><b>1964 to 1974:</b> mercenary Mike Rousseau used it in Mozambique&apos;s war of independence.</li>
          <li><b>The name:</b> he told Jeff Cooper, who named it and taught it.</li>
          <li><b>Around 1980:</b> LAPD SWAT officers started calling it the failure drill.</li>
        </ul>
      </GuideSection>
    </GuidePage>
  );
}

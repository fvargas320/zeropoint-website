import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import { billDrill as guide } from "@/content/drills";

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <GuideSection title="Bill Drill setup">
        <GuideTable
          caption="The standard Bill Drill"
          head={["Part", "Standard"]}
          rows={[
            ["Rounds", "6"],
            ["Distance", "7 yards"],
            ["Target", "One IPSC or USPSA target"],
            ["Scoring zone", "A zone only"],
            ["Start", "Gun holstered; hands at your sides or up in surrender (sources differ)"],
            ["Common goal", "About 2 seconds, all A hits"],
            ["Reasonable goal", "About 3 seconds, all A hits"],
          ]}
          note="Distance, rounds and A-zone standard: pistol-training.com, Shooting Illustrated, Outdoor Life. Goals: Shooting Illustrated."
        />
      </GuideSection>

      <GuideSection title="How to run the Bill Drill">
        <ol>
          <li><b>Set up.</b> One target at 7 yards. Gun holstered.</li>
          <li><b>Draw on the beep.</b> Fire six shots at the A zone.</li>
          <li><b>Check every hole.</b> Six A hits is a clean run.</li>
          <li><b>Write it down.</b> Time, hits and date.</li>
        </ol>
        <p>Watch your draw time. It&apos;s often where the seconds are.</p>
      </GuideSection>

      <GuideSection title="How to score it">
        <ul>
          <li><b>Clean run:</b> all six in the A zone. Your time is your score.</li>
          <li><b>The A zone</b> is 5.91&quot; × 11.02&quot;. See <a href="/guides/uspsa-target-dimensions">USPSA target dimensions</a>.</li>
          <li><b>Log every run,</b> clean or not.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Common Bill Drill mistakes">
        <ul>
          <li><b>Chasing time with C hits.</b> Get it clean, then speed up.</li>
          <li><b>Outrunning your sights.</b> If you can&apos;t see them come back, slow down.</li>
          <li><b>Changing your start position.</b> Your times stop comparing.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Who created the Bill Drill?">
        <p>Usually credited to Bill Wilson of Wilson Combat. Some accounts say Bill Jordan or Bill Rogers.</p>
      </GuideSection>
    </GuidePage>
  );
}

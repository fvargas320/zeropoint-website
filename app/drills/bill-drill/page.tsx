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
          <li>Hang one target at 7 yards. Start holstered, hands in your chosen start position.</li>
          <li>On the beep, draw and fire six shots at the A zone as fast as you can keep them there.</li>
          <li>Note the time on the last shot and check every hole.</li>
          <li>Six A hits is a clean run. Anything else isn&apos;t, however fast.</li>
        </ol>
        <p>Track two numbers: your draw (beep to first shot) and your splits (time between shots). The draw is often where the time is.</p>
      </GuideSection>

      <GuideSection title="How to score it">
        <p>The standard is pass or fail: all six in the A zone, and your time. Write down the time and the hits for every run, clean or not, so you can see whether speed is costing you hits.</p>
        <p>Want to see the size of the zone you&apos;re aiming at? The lower A zone on a USPSA target is 15 × 28 cm (5.91&quot; × 11.02&quot;); see <a href="/guides/uspsa-target-dimensions">USPSA target dimensions</a>.</p>
      </GuideSection>

      <GuideSection title="Common Bill Drill mistakes">
        <ul>
          <li>Chasing time with C hits. Slow down until it&apos;s clean, then speed up.</li>
          <li>Shooting at a pace you can&apos;t see. If the shots go faster than your sights come back, hits wander.</li>
          <li>Changing the start position between runs, so times stop comparing.</li>
          <li>Skipping the misses in your log. Bad runs show what to fix.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Who created the Bill Drill?">
        <p>It&apos;s usually credited to Bill Wilson, founder of Wilson Combat. Some accounts name Bill Jordan or Bill Rogers instead, and there&apos;s no published date for when it started.</p>
      </GuideSection>
    </GuidePage>
  );
}

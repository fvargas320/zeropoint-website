import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import { CarryScoreCalculator } from "@/components/tools/carry-score-calculator";
import { hitsToPass, illinois as test, totalRounds } from "@/content/carry-tests";
import { illinoisCarryTest as guide } from "@/content/drills";

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <GuideSection title="What do you shoot?">
        <GuideTable
          caption="The Illinois test"
          head={["Distance", "Rounds"]}
          rows={[
            ...test.stages.map((s) => [`${s.yards} yards`, `${s.rounds}`]),
            ["Total", `${totalRounds(test)}, with ${hitsToPass(test)} hits to pass`],
          ]}
          note="This is the state minimum. Your instructor can ask for more."
        />
        <p>Need the target? <a href="/guides/b27-target">Print the B-27 rings at full size</a>, on six sheets of paper.</p>
      </GuideSection>

      <GuideSection id="score" title="Did you pass?">
        <p>Enter your hits at each distance.</p>
        <CarryScoreCalculator test={test} />
      </GuideSection>

      <GuideSection title="What can fail you besides misses?">
        <ul>
          <li>Not following the instructor&apos;s orders</li>
          <li>Handling a gun in a way the instructor thinks is dangerous</li>
        </ul>
      </GuideSection>

      <GuideSection title="How much training does Illinois require?">
        <GuideTable
          caption="Class hours"
          head={["", "First license", "Renewal"]}
          rows={[
            ["Class", "At least 16 hours, in person", "At least 3 hours"],
            ["Shooting test", "Yes", "Yes, the same 30 rounds"],
            ["License lasts", "5 years", "5 years"],
          ]}
        />
        <p>Military and honorably discharged veterans get credit for 8 of the 16 hours. They still take the law class and the test.</p>
      </GuideSection>
    </GuidePage>
  );
}

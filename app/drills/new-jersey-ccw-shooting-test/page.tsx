import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import { CarryScoreCalculator } from "@/components/tools/carry-score-calculator";
import { hitsToPass, newJersey as test, totalRounds } from "@/content/carry-tests";
import { newJerseyCarryTest as guide } from "@/content/drills";

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <GuideSection title="What do you shoot?">
        <GuideTable
          caption="The New Jersey test"
          head={["Distance", "Rounds", "How"]}
          rows={[
            ...test.stages.map((s) => [`${s.yards} yards`, `${s.rounds}`, "Draw and fire 5, holster, then do it again"]),
            ["Total", `${totalRounds(test)}`, `${hitsToPass(test)} hits to pass`],
          ]}
          note="Every string starts from a secure, concealed holster. You can reload when you need to."
        />
        <p>Need the target? <a href="/guides/fbi-q-target">Print the FBI Q at full size</a>, on six sheets of paper.</p>
      </GuideSection>

      <GuideSection id="score" title="Did you pass?">
        <p>Enter your hits at each distance.</p>
        <CarryScoreCalculator test={test} />
      </GuideSection>

      <GuideSection title="How is it scored?">
        <ul>
          <li>A hit is any shot inside the border of the Q silhouette. There are no rings to count.</li>
          <li>Safe handling counts too: loading, unloading, drawing and holstering.</li>
          <li>A revolver has to be fired double action the whole way.</li>
        </ul>
      </GuideSection>

      <GuideSection title="What else do you need for the permit?">
        <ol>
          <li><b>Do the online part.</b> New Jersey requires it.</li>
          <li><b>Take the in-person class.</b> It covers when the law lets you use force.</li>
          <li><b>Shoot the test.</b> A certified instructor runs it and fills in the state form.</li>
          <li><b>Upload the form.</b> It goes in with your application.</li>
        </ol>
      </GuideSection>
    </GuidePage>
  );
}

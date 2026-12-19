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
        <p>The shooting test is one part of the training. New Jersey also requires an online part and an in-person class, which covers when the law lets you use force.</p>
        <p>A certified instructor runs the test at an approved range and fills in the state form. You upload it with your application.</p>
      </GuideSection>
    </GuidePage>
  );
}

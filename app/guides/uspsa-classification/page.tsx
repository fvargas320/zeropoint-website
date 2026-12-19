import { GuideFigure, GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import { guideFigures } from "@/content/guide-art";
import { uspsaClassificationGuide as guide } from "@/content/guides";
import { uspsaRules } from "@/content/rules";

export const metadata = guideMetadata(guide);

// Sources (read 2026-12-18): uspsa.org/classification/about, uspsa.org/classifiers
// and USPSA's October 14, 2026 announcement on the 26 Series. The class table
// comes from content/rules.ts, the same numbers the calculator uses. The worked
// example (73.78%, then 84.9% for A) matches the calculator page and the graphic.

const bands = uspsaRules.classBands;

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <GuideSection title="USPSA classes and percentages">
        <GuideTable
          caption="USPSA classes"
          head={["Class", "Classifier average"]}
          rows={bands.map(([c, min], i) => [
            uspsaRules.classNames[c],
            i === 0 ? `${min}% and up` : i === bands.length - 1 ? `Under ${bands[i - 1][1]}%` : `${min}% to ${(bands[i - 1][1] - 0.1).toFixed(1)}%`,
          ])}
          note="Percent of the high hit factor. Classes are per division. Until you have one, you're unclassified."
        />
        <GuideFigure {...guideFigures["uspsa-classification"]} />
      </GuideSection>

      <GuideSection title="What is a USPSA classifier?">
        <p>A classifier is a standard stage, built the same way at every club. USPSA lists 68 of them, including five new ones made official in fall 2026 (26-01 to 26-05).</p>
        <p>Your score is your <a href="/tools/hit-factor-calculator">hit factor</a> divided by the high hit factor USPSA sets for that stage and division. A 5.80 on a stage with an 8.00 high hit factor is 72.5%. Scores are capped at 110%.</p>
      </GuideSection>

      <GuideSection title="How is your class worked out?">
        <ul>
          <li><b>First class:</b> at least 4 different classifiers. Your best 4 of the most recent 6 count.</li>
          <li><b>After that:</b> your best 6 of the most recent 8 count.</li>
          <li><b>When:</b> USPSA runs the numbers most Tuesday nights, once your club has uploaded the match.</li>
          <li><b>Other divisions:</b> no class can be more than one below your highest. If you&apos;re A in Open, a C in Limited is raised to B.</li>
        </ul>
        <p>Put your own scores in the <a href="/tools/uspsa-classification-calculator">USPSA classifier calculator</a>.</p>
      </GuideSection>

      <GuideSection title="Which classifier scores count?">
        <GuideTable
          caption="What happens to each score"
          head={["What happened", "What USPSA does"]}
          rows={[
            ["Same classifier twice in one day", "Averages the two into one score"],
            ["Same classifier on a later day", "Counts only the latest one"],
            ["One of your two lowest of the last 8", "Leaves it out of the average"],
            ["More than 20% above your class", "May leave it out; you can ask for a review"],
            ["Did not fire (DNF)", "Doesn't count it"],
          ]}
        />
      </GuideSection>

      <GuideSection title="How do you move up a class?">
        <ul>
          <li><b>Look at your oldest score.</b> Each new one pushes it out. In the example above, a 77.6% drops off, so the next score must be 84.9% to make A.</li>
          <li><b>Don&apos;t fear a bad run.</b> Your two lowest of the last 8 don&apos;t count, and your class never drops on its own.</li>
          <li><b>Use your reshoot.</b> If the match allows it, you get one per classifier. Both runs are averaged, so it only helps if it&apos;s better.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Do major matches count?">
        <p>Yes, if your division had at least 10 shooters and three Grandmasters at 90% or better. Your match percentage then counts as a classifier score. Finish 5% or more above the top of your class and you move up, though not to Grandmaster. Score 95% or better at a USPSA national championship and you&apos;re a Grandmaster.</p>
        <p>This part may change. A <a href="https://storage.uspsa.org/agenda/USPSA_Board_of_Directors_Meeting___July_2026_Agenda.pdf">July 2026 USPSA board agenda</a> proposed a new way to count major matches. USPSA&apos;s <a href="https://uspsa.org/classification/about">classification page</a> still listed the rules above on December 18, 2026.</p>
      </GuideSection>

      <GuideSection title="Where do you look up a classification?">
        <p>Search by member number on <a href="https://uspsa.org/classification">USPSA&apos;s classification lookup</a>. It shows each class and every classifier score.</p>
      </GuideSection>
    </GuidePage>
  );
}

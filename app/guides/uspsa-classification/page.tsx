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
        <p>A standard stage, built the same way at every club. USPSA lists 68 of them.</p>
        <ul>
          <li><b>Your score:</b> your <a href="/tools/hit-factor-calculator">hit factor</a> ÷ the high hit factor for that stage and division.</li>
          <li><b>Example:</b> 5.80 ÷ 8.00 = 72.5%.</li>
          <li><b>The most a score can count:</b> 110%.</li>
        </ul>
      </GuideSection>

      <GuideSection title="How is your class worked out?">
        <ul>
          <li><b>First class:</b> at least 4 different classifiers. Your best 4 of the most recent 6 count.</li>
          <li><b>After that:</b> your best 6 of the most recent 8 count.</li>
          <li><b>When:</b> most Tuesday nights, once your club uploads the match.</li>
          <li><b>Other divisions:</b> no class can be more than one below your highest. A in Open makes you at least B in Limited.</li>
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
          <li><b>Look at your oldest score.</b> Each new one pushes it out.</li>
          <li><b>Don&apos;t fear a bad run.</b> Your two lowest of the last 8 don&apos;t count, and your class never drops on its own.</li>
          <li><b>Use your reshoot.</b> If allowed, you get one per classifier, and the two runs are averaged.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Do major matches count?">
        <p>Yes, if your division had at least 10 shooters, with three Grandmasters at 90% or better.</p>
        <ul>
          <li>Your match percent counts as a classifier score.</li>
          <li>Finish 5% or more above the top of your class and you move up, though not to Grandmaster.</li>
          <li>Score 95% at a USPSA national championship and you&apos;re a Grandmaster.</li>
        </ul>
        <p>This may change: a <a href="https://storage.uspsa.org/agenda/USPSA_Board_of_Directors_Meeting___July_2026_Agenda.pdf">July 2026 board agenda</a> proposed new rules. <a href="https://uspsa.org/classification/about">USPSA&apos;s page</a> still listed these on December 18, 2026.</p>
      </GuideSection>

      <GuideSection title="Where do you look up a classification?">
        <p>Search by member number on <a href="https://uspsa.org/classification">USPSA&apos;s classification lookup</a>. It shows each class and every classifier score.</p>
      </GuideSection>
    </GuidePage>
  );
}

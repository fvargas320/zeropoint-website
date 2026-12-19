import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import { practiscoreGuide as guide } from "@/content/guides";
import { idpaRules } from "@/content/rules";

export const metadata = guideMetadata(guide);

export default function Page() {
  const pen = idpaRules.penaltySeconds;
  return (
    <GuidePage guide={guide}>
      <GuideSection title="Find a match on PractiScore">
        <ol>
          <li><b>Open Matches.</b> Filter by sport and state.</li>
          <li><b>Register.</b> Enter your member number, division, power factor and class.</li>
          <li><b>Pick a squad.</b> Only if the match uses them.</li>
        </ol>
      </GuideSection>

      <GuideSection title="Find your match results">
        <ol>
          <li><b>Open Scores.</b> Go to practiscore.com/results.</li>
          <li><b>Search.</b> Type the club or match name. The newest show first.</li>
          <li><b>Open the match.</b> Results usually go up the same day.</li>
        </ol>
        <p>Not on your dashboard? You may have registered with another email. Search under Scores instead.</p>
      </GuideSection>

      <GuideSection title="Overall vs division results">
        <ul>
          <li><b>Overall</b> puts everyone together.</li>
          <li><b>Division</b> is the one that counts in USPSA.</li>
          <li>Your percent changes between them, because the best shooter in each view is different.</li>
        </ul>
      </GuideSection>

      <GuideSection title="How to read USPSA results">
        <GuideTable
          caption="What the numbers mean"
          head={["Term", "What it is"]}
          rows={[
            ["Hit factor (HF)", "Points from your hits, minus penalties, divided by your time."],
            ["Stage points", "Your hit factor ÷ the best in your division, times the stage's maximum points."],
            ["Stage %", "Your stage points as a percent of the stage winner's."],
            ["Match points", "All your stage points added up. This sets your place in your division."],
            ["Match %", "Your match points as a percent of the division winner's."],
            ["A, C, D", "Your hits by zone. A is 5; C is 4 major / 3 minor; D is 2 major / 1 minor."],
            ["M, NS", "Misses and no-shoot hits, −10 each. Procedurals are −10 too."],
            ["PF", "Power factor you declared: major or minor."],
          ]}
          note="USPSA Competition Rules 2026-09, section 9.2. The rulebook ranks by stage points; percent is how PractiScore displays it."
        />
        <p><b>Example, on an 80-point stage:</b></p>
        <ul>
          <li>The winner shoots an 8.0 hit factor. You shoot a 6.0.</li>
          <li>6 ÷ 8 × 80 = 60 stage points.</li>
          <li>That&apos;s 75% of the stage.</li>
        </ul>
        <p>Try your own in the <a href="/tools/hit-factor-calculator">hit factor calculator</a>.</p>
      </GuideSection>

      <GuideSection title="How to read IDPA results">
        <GuideTable
          caption="IDPA results, column by column"
          head={["Column", "What it is"]}
          rows={[
            ["Raw", "Your time on the clock."],
            ["PD", "Points down. Each one adds 1 second; a miss is 5 down."],
            ["Penalties", `Procedural ${pen.procedural} s, hit on a non-threat ${pen.nonThreat} s, flagrant ${pen.flagrant} s, failure to do right ${pen.ftdr} s.`],
            ["Final", "Raw time + points down + penalties. Lowest final time wins."],
          ]}
          note={`IDPA Rulebook ${idpaRules.edition}. Column names vary a little by match.`}
        />
        <p>Check a stage by hand with the <a href="/tools/idpa-score-calculator">IDPA score calculator</a>.</p>
      </GuideSection>

      <GuideSection title="See where you lost points">
        <p>The results page doesn&apos;t say what cost you most. For each stage, add up:</p>
        <ul>
          <li>Points lost on C and D hits</li>
          <li>Misses, at 10 points each</li>
          <li>Penalties</li>
        </ul>
        <p>Or share your results to ZeroPoint, and it does this for you.</p>
      </GuideSection>
    </GuidePage>
  );
}

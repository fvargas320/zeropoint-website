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
          <li>Go to practiscore.com and open <b>Matches</b> to find upcoming matches. You can filter by match type (USPSA, IDPA, Steel Challenge and more) and state.</li>
          <li>Open a match and register with your member number, division, power factor and class. Then pick a squad if the match uses squads.</li>
          <li>Signed in, your dashboard lists the matches you registered for and the ones you shot.</li>
        </ol>
      </GuideSection>

      <GuideSection title="Find your match results">
        <ol>
          <li>Open <b>Scores</b> (practiscore.com/results) and search for the club or match name. The newest matches show first.</li>
          <li>Open the match. Results are posted by the match director, usually the same day.</li>
          <li>Not on your dashboard? A match links to your account by the email you registered with. If you signed up at the range, search under Scores.</li>
        </ol>
        <p>On your phone, the PractiScore Competitor app can also search posted results by match or shooter name and keep them for offline viewing.</p>
      </GuideSection>

      <GuideSection title="Overall vs division results">
        <p>A results page opens on everyone together. Switch the view to your division. USPSA ranks you within your division, and every number on the page (stage points and percent) is worked out against the best shooter in the view you&apos;re looking at, so the same run shows a different percent in each view.</p>
      </GuideSection>

      <GuideSection title="How to read USPSA results">
        <GuideTable
          caption="What the numbers mean"
          head={["Term", "What it is"]}
          rows={[
            ["Hit factor (HF)", "Stage points from your hits, minus penalties, divided by your time. Ranked to 4 decimals."],
            ["Stage points", "The best hit factor in your division gets the stage's maximum points. You get your hit factor ÷ the best, times that maximum."],
            ["Stage %", "Your stage points as a percent of the stage winner's."],
            ["Match points", "All your stage points added up. This sets your place in your division."],
            ["Match %", "Your match points as a percent of the division winner's."],
            ["A, C, D", "Your hits by zone. A is 5; C is 4 major / 3 minor; D is 2 major / 1 minor."],
            ["M, NS", "Misses and no-shoot hits, −10 each. Procedurals are −10 too."],
            ["PF", "Power factor you declared: major or minor."],
          ]}
          note="USPSA Competition Rules 2026-09, section 9.2. The rulebook ranks by stage points; percent is how PractiScore displays it."
        />
        <p>Example: on an 80-point stage the winner shoots 8.0000 and you shoot 6.0000. You get 6 ÷ 8 × 80 = 60 stage points, 75% of the stage. Work out a hit factor with the <a href="/tools/hit-factor-calculator">hit factor calculator</a>.</p>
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
        <p>The results page shows what happened, not what cost you the most. Add up the points you dropped on C and D hits, misses and penalties stage by stage, or share your results from PractiScore to ZeroPoint and it does that for you.</p>
        <p>ZeroPoint imports the match and shows the points per stage: <a href="/uspsa">USPSA</a> · <a href="/idpa">IDPA</a>.</p>
      </GuideSection>
    </GuidePage>
  );
}

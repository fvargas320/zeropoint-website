import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import { carryTests as guide } from "@/content/drills";

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <GuideSection title="What each state makes you shoot">
        <GuideTable
          caption="States with a fixed shooting test"
          head={["State", "To pass", "Rounds", "Distance", "Target"]}
          rows={[
            [<a key="nj" href="/drills/new-jersey-ccw-shooting-test">New Jersey</a>, "40 hits (80%)", "50", "10 each at 3, 5, 7, 10 and 15 yd", "FBI Q"],
            [<a key="il" href="/drills/illinois-concealed-carry-shooting-test">Illinois</a>, "21 hits (70%)", "30", "10 each at 5, 7 and 10 yd", "B-27"],
            ["Tennessee (enhanced permit)", "70 of 100 points", "50", "20 at 3 yd, 20 at 5 yd, 10 at 7 yd", "B-29"],
            ["Missouri", "15 hits (75%)", "20", "All at 7 yd", "B-27 or similar"],
            ["Nebraska", "70%", "30", "6 at 3 ft, 12 at 9 ft, 6 at 15 ft, 6 at 21 ft", "FBI Q"],
            ["Arkansas (enhanced license)", "35 hits (70%)", "50", "20 at 3 yd, 20 at 7 yd, 10 at 15 yd, timed", "B-27"],
          ]}
          note="In Tennessee, a hit from the 7 ring in is worth 2 points and any other hit on the silhouette is worth 1."
        />
      </GuideSection>

      <GuideSection title="How to practice for it">
        <ol>
          <li><b>Shoot your state&apos;s distances.</b> Use the same target and round count as the test.</li>
          <li><b>Start close.</b> Move back only when nearly every shot lands.</li>
          <li><b>Aim to beat the pass mark.</b> Nerves cost hits on the day, so practice for 90%.</li>
          <li><b>Write down each score.</b> Note the hits at each distance to see where you miss.</li>
        </ol>
        <p>If your range doesn&apos;t allow drawing from a holster, practice the shooting there and ask your instructor about the draw.</p>
      </GuideSection>

      <GuideSection title="My state isn't in the table">
        <ul>
          <li><b>Texas</b> has a fixed test. You need 70%, with three tries in 12 months. Ask your instructor for the current course.</li>
          <li><b>Michigan</b> asks for at least 30 rounds and three hours on the range.</li>
          <li><b>Ohio</b> asks for at least two hours of range time and live fire.</li>
          <li><b>Minnesota</b> requires a shooting test, but its law doesn&apos;t set the course.</li>
          <li><b>Florida</b> has no set course. An instructor has to see you handle and fire a gun safely.</li>
        </ul>
        <p>For any other state, ask an instructor or the agency that issues the permit.</p>
      </GuideSection>
    </GuidePage>
  );
}

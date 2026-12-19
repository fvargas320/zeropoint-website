import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import { StatePicker } from "@/components/tools/state-picker";
import { carryTests as guide } from "@/content/drills";

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide} hero={<StatePicker />}>
      <GuideSection title="Compare the states">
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
          <li><b>Shoot your state&apos;s distances.</b> Same target, same round count.</li>
          <li><b>Start close.</b> Move back only when nearly every shot lands.</li>
          <li><b>Aim to beat the pass mark.</b> Nerves cost hits, so practice for 90%.</li>
          <li><b>Write down each score.</b> Hits at each distance show where you miss.</li>
        </ol>
        <p>Range doesn&apos;t allow drawing? Practice the shooting there, and ask your instructor about the draw.</p>
      </GuideSection>
    </GuidePage>
  );
}

import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import styles from "@/components/guides/guides.module.css";
import { dotTortureDrill as guide } from "@/content/drills";
import { dotTorture, dotTortureGridSvg } from "@/lib/diagrams";
import local from "./diagram.module.css";

// One step per dot, or per pair: the sheet puts a pair's text under its first dot.
const steps = dotTorture.stages.flatMap((text, i) =>
  text.startsWith("With dot") ? [] : [{ dots: dotTorture.stages[i + 1]?.startsWith("With dot") ? `${i + 1} and ${i + 2}` : `${i + 1}`, text }],
);

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <GuideSection title="Dot Torture stages">
        <GuideTable
          caption="All 10 dots, 50 rounds"
          head={["Dot", "What you do", "Rounds"]}
          rows={[
            ["1", "5 shots, slow fire", "5"],
            ["2", "Draw, 1 shot. Do it 5 times", "5"],
            ["3 and 4", "Draw, 1 on 3, 1 on 4. Do it 4 times", "8"],
            ["5", "Draw, 5 shots, strong hand only", "5"],
            ["6 and 7", "Draw, 2 on 6, 2 on 7. Do it 4 times", "16"],
            ["8", "From ready, 5 shots, weak hand only", "5"],
            ["9 and 10", "Draw, 1 on 9, speed reload, 1 on 10. Do it 3 times", "6"],
            ["Total", "", "50"],
          ]}
          note="From the target sheet on pistol-training.com. Its drill page has you draw for dot 1 too; the sheet says slow fire."
        />
      </GuideSection>

      <GuideSection title="Dot Torture target">
        <figure className={`${styles.diagram} ${local.fig}`}>
          <div className={local.layout}>
            <div className={local.art} dangerouslySetInnerHTML={{ __html: dotTortureGridSvg() }} />
            <ol className={local.steps} aria-label="What to shoot at each dot">
              {steps.map((s) => (
                <li key={s.dots}><b>Dot {s.dots}:</b> {s.text}</li>
              ))}
            </ol>
          </div>
          <figcaption>Ten 2-inch dots, laid out as on the original target. <a href="/printables/dot-torture-target.pdf" download>Download the PDF</a> and print at 100% (actual size), not “fit to page”, or the dots shrink.</figcaption>
        </figure>
      </GuideSection>

      <GuideSection title="How to run and score Dot Torture">
        <ol>
          <li>Print the target at actual size and hang it at 3 yards.</li>
          <li>Shoot the dots in order, 1 to 10, as the table says.</li>
          <li>Take as long as you need. There&apos;s no time limit.</li>
          <li>Count the hits in the dots. Your score is hits out of 50.</li>
        </ol>
        <p>You pass only with 50 of 50. A single miss anywhere means you shoot it again. Log the score and the distance each time.</p>
      </GuideSection>

      <GuideSection title="Common mistakes">
        <ul>
          <li>Printing with “fit to page”, which makes the dots smaller than 2 inches.</li>
          <li>Rushing the draws. Speed isn&apos;t scored here; hits are.</li>
          <li>Losing count on the pairs (dots 3 and 4, 6 and 7). Say the count out loud.</li>
          <li>Moving the target back before you&apos;ve shot it clean.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Who made Dot Torture?">
        <p>David Blinder made the drill. Todd Louis Green of pistol-training.com drew the target most people print and made the drill widely known. A version for double-action/single-action pistols, by Sean Leffler, is also 50 rounds.</p>
      </GuideSection>
    </GuidePage>
  );
}

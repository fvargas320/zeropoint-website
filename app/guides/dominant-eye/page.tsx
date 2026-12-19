import { GuideFigure, GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import { guideFigures } from "@/content/guide-art";
import { dominantEyeGuide as guide } from "@/content/guides";

export const metadata = guideMetadata(guide);

// Sources (read 2026-12-15): Cleveland Clinic "Dominant eye" article, the
// American Academy of Ophthalmology eye-dominance pages, NRA Shooting
// Illustrated "Dealing With Cross-Eye Dominance" and NRA Family shotgun
// coaching tips. See docs/seo/fact-sources.md.

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <GuideSection title="How do you find your dominant eye?">
        <GuideTable
          caption="Two quick eye dominance tests"
          head={["Test", "How to do it", "Your dominant eye is"]}
          rows={[
            ["Triangle test (Miles or Porta test)", "Center a distant object in a small triangle made by your hands, then close one eye", "The open eye, if the object stays centered"],
            ["Pointing test", "Point at a distant object with both eyes open, then close each eye in turn", "The eye that keeps your finger on the object"],
          ]}
          note="Do each test 2 to 3 times."
        />
        <GuideFigure {...guideFigures["dominant-eye"]} />
        <ol>
          <li><b>Make a triangle.</b> Arms straight out, hands overlapped, small gap in the middle.</li>
          <li><b>Center an object.</b> Keep both eyes open and pick something far away.</li>
          <li><b>Close one eye.</b> Object stays centered? Your open eye is dominant. Jumps out? It&apos;s the closed one.</li>
        </ol>
      </GuideSection>

      <GuideSection title="What is cross-dominant?">
        <p>Your dominant eye and dominant hand are on opposite sides, like a right-handed shooter with a dominant left eye.</p>
        <ul>
          <li>About two in three people are right-eye dominant.</li>
          <li>Most of the rest are left-eye dominant.</li>
          <li>A few have no clear dominant eye.</li>
        </ul>
      </GuideSection>

      <GuideSection title="How do you shoot cross-dominant?">
        <GuideTable
          caption="Cross-dominant shooting"
          head={["Gun", "What most shooters do"]}
          rows={[
            ["Handgun, two-handed grip", "Keep your strong hand. Move the gun a little toward your dominant eye."],
            ["Rifle or shotgun", "Shoulder it on your dominant eye's side, or put a small piece of tape over that eye's lens."],
          ]}
        />
      </GuideSection>

      <GuideSection title="What if the tests disagree?">
        <ul>
          <li>Do each test 2 to 3 times.</li>
          <li>Still different, or one eye is weak? See an eye doctor.</li>
        </ul>
      </GuideSection>
    </GuidePage>
  );
}

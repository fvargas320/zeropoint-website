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
            ["Triangle test (Miles or Porta test)", "Arms straight, overlap your hands to make a small triangle, center a distant object in it with both eyes open, then close one eye", "The open eye, if the object stays centered. If it jumps out, it's the closed eye."],
            ["Pointing test", "Point at a distant object with both eyes open, then close each eye in turn", "The eye that keeps your finger on the object"],
          ]}
          note="Do each test 2 to 3 times."
        />
        <GuideFigure {...guideFigures["dominant-eye"]} />
        <ol>
          <li><b>Make a triangle.</b> Hold your arms straight out and overlap your hands to make a small triangle.</li>
          <li><b>Center an object.</b> With both eyes open, center a distant object in the triangle.</li>
          <li><b>Close one eye.</b> If the object stays centered, the open eye is dominant. If it jumps out, the closed eye is. Repeat with the other eye.</li>
        </ol>
      </GuideSection>

      <GuideSection title="What is cross-dominant?">
        <p>About two in three people are right-eye dominant. Most of the rest are left-eye dominant, and a few have no clear dominant eye.</p>
        <p>Your dominant eye is not always on the same side as your dominant hand. When they differ, such as a right-handed shooter with a dominant left eye, that is called cross-dominance.</p>
      </GuideSection>

      <GuideSection title="How do you shoot cross-dominant?">
        <GuideTable
          caption="Cross-dominant shooting"
          head={["Gun", "What most shooters do"]}
          rows={[
            ["Handgun, two-handed grip", "Keep your strong hand and bring the sights to your dominant eye: move the gun a little toward it."],
            ["Rifle or shotgun", "Shoulder the gun on your dominant eye's side, or block the dominant eye with a small piece of tape on that lens of your shooting glasses."],
          ]}
        />
      </GuideSection>

      <GuideSection title="What if the tests disagree?">
        <p>Do each test 2 to 3 times. If the tests give different answers, or one eye is weak, see an eye doctor. This guide is not medical advice.</p>
      </GuideSection>
    </GuidePage>
  );
}

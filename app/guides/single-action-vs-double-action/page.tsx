import { GuideFigure, GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import { guideFigures } from "@/content/guide-art";
import { triggerActionGuide as guide } from "@/content/guides";

export const metadata = guideMetadata(guide);

// Sources (read 2026-12-15): Beretta, SIG Sauer and CZ product pages, Glock's
// Safe Action page, NRA Family "Modern semi-automatic pistol triggers" and
// American Rifleman's DA/SA, DAO and striker-fired Q&A. No pull weights in
// pounds. The USPSA lines repeat app/guides/uspsa-divisions word for word.

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <GuideSection title="What is the difference?">
        <GuideTable
          caption="Single action vs double action"
          head={["Trigger type", "What the trigger does", "Pull", "Examples"]}
          rows={[
            ["Single action (SA)", "Releases a hammer that is already cocked", "Short and light", "1911-style pistols, single-action revolvers"],
            ["Double action (DA)", "Cocks the hammer, then releases it", "Long and heavier", "Double-action revolvers"],
            ["Double action only (DAO)", "Cocks and releases the hammer on every shot", "Long and heavier, every shot", "Hammerless revolvers such as the S&W 642"],
            ["DA/SA (traditional double action)", "First shot double action, then single action", "Long first pull, then short and light", "Beretta 92, SIG Sauer P226, CZ 75"],
          ]}
        />
        <GuideFigure {...guideFigures["single-action-vs-double-action"]} />
      </GuideSection>

      <GuideSection title="What is single action?">
        <ul>
          <li>The trigger only releases a hammer that&apos;s already cocked.</li>
          <li>You cock it with your thumb, or the slide does it as it cycles.</li>
          <li><b>Examples:</b> 1911-style pistols and single-action revolvers.</li>
        </ul>
      </GuideSection>

      <GuideSection title="What is double action?">
        <ul>
          <li>The trigger cocks the hammer, then releases it.</li>
          <li>Double action only (DAO) guns fire every shot this way.</li>
          <li>Most double-action revolvers can also be cocked by thumb.</li>
        </ul>
      </GuideSection>

      <GuideSection title="How does DA/SA work?">
        <ol>
          <li><b>First shot: double action.</b> A long, heavier pull.</li>
          <li><b>The slide cocks the hammer.</b> It does this on every shot.</li>
          <li><b>Next shots: single action.</b> Short and light.</li>
        </ol>
        <p>Most have a decocker, which lowers the hammer safely. Examples: Beretta 92, SIG Sauer P226 and CZ 75.</p>
      </GuideSection>

      <GuideSection title="Which triggers does USPSA allow?">
        <p>Two divisions limit the trigger type. More in our <a href="/guides/uspsa-divisions">USPSA divisions guide</a>.</p>
        <ul>
          <li><b>Production:</b> double action, DA/SA or striker-fired, from the approved list. Hammer guns start hammer down.</li>
          <li><b>Carry Optics:</b> double action, DA/SA or striker-fired.</li>
        </ul>
      </GuideSection>
    </GuidePage>
  );
}

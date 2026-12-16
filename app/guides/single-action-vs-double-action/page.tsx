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
        <ul>
          <li><b>Single action:</b> the hammer is cocked first. A short, light pull only releases it.</li>
          <li><b>Double action:</b> a long, heavier pull cocks the hammer, then releases it.</li>
          <li><b>DA/SA:</b> the first shot is double action, then single action.</li>
        </ul>
      </GuideSection>

      <GuideSection title="What is single action?">
        <p>The trigger does one thing: it releases a hammer that is already cocked. You cock it with your thumb, or on a semi-auto the slide cocks it as it cycles. The pull is short and light. 1911-style pistols and single-action revolvers work this way.</p>
      </GuideSection>

      <GuideSection title="What is double action?">
        <p>The trigger cocks the hammer and then releases it, so the pull is longer and heavier. Double-action-only (DAO) guns fire every shot this way. Most double-action revolvers can also be cocked with the thumb and fired single action.</p>
      </GuideSection>

      <GuideSection title="How does DA/SA work?">
        <p>A DA/SA pistol, also called traditional double action, fires the first shot double action. The slide then cocks the hammer, so later shots are single action. Most have a decocker to lower the hammer safely. The Beretta 92, SIG Sauer P226 and CZ 75 are DA/SA.</p>
      </GuideSection>

      <GuideSection title="Which triggers does USPSA allow?">
        <p>USPSA&apos;s Production and Carry Optics rules name the action types allowed. From our <a href="/guides/uspsa-divisions">USPSA divisions guide</a>:</p>
        <ul>
          <li><b>Production:</b> Approved-list guns only: double action, DA/SA or striker-fired. Hammer guns start hammer down.</li>
          <li><b>Carry Optics:</b> Double action, DA/SA and striker-fired only.</li>
        </ul>
      </GuideSection>
    </GuidePage>
  );
}

import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import { cleaningGuide as guide } from "@/content/guides";

export const metadata = guideMetadata(guide);

// The round counts in "Track it by round count" are the app's defaults, from
// lib/data/constants/maintenance_intervals.dart at the 1.5 release (96fc401d).

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <GuideSection title="What gun makers say">
        <GuideTable
          caption="Cleaning interval, from each owner's manual"
          head={["Maker", "When to clean", "Source"]}
          rows={[
            ["Glock", "Before first firing, after each time it's fired, after rain, dust or a drop; idle guns at least yearly (manual) or monthly (US website)", "Glock Instructions for Use (10-25) and us.glock.com"],
            ["SIG Sauer (P320)", "Every day it's fired, or at least every 500 rounds", "P320 Operator's Manual, rev. 15"],
            ["CZ (P-10)", "Each time you use it; at least yearly in a mild climate, up to monthly in harsh ones", "CZ P-10 manual, 03/2026"],
            ["Smith & Wesson (M&P M2.0)", "Before first use, after firing, and after sand, dust, humidity or water", "M&P M2.0 manual"],
            ["Ruger (American Pistol)", "At regular intervals, and after sand, dust, humidity or water", "Ruger American Pistol manual"],
            ["Springfield (Hellcat)", "Keep it clean; magazines every 3 to 4 months", "Hellcat manual"],
            ["AR-15 (any maker)", "After every range day, and after rain, dust or a drop", "Your rifle's manual"],
          ]}
          note="Manuals read December 10, 2026. Your own gun's manual wins."
        />
      </GuideSection>

      <GuideSection title="A simple schedule">
        <ul>
          <li><b>After every range day:</b> field strip, clean and lube.</li>
          <li><b>Carry gun:</b> the same, plus a full teardown about once a year.</li>
          <li><b>After rain, dust or a drop:</b> clean it that day.</li>
          <li><b>In the safe:</b> at least once a year, or monthly if it&apos;s damp or dusty.</li>
        </ul>
      </GuideSection>

      <GuideSection title="When to replace the recoil spring">
        <ul>
          <li>The manuals we checked don&apos;t give a round count.</li>
          <li>NRA publications say a good spring lasts at least 3,000 to 5,000 cycles.</li>
          <li>Replace it if brass lands somewhere new, or the gun stops feeding or closing fully.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Track it by round count">
        <p>Log each range day in ZeroPoint and it counts the rounds per gun, then tells you when cleaning is due. It starts you at:</p>
        <ul>
          <li>Handgun: 300 rounds</li>
          <li>Rifle: 500</li>
          <li>Shotgun: 250</li>
          <li>Rimfire: 750</li>
        </ul>
      </GuideSection>
    </GuidePage>
  );
}

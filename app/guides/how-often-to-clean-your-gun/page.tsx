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
          <li><b>After every range day:</b> field strip, clean and lube. That&apos;s what most makers ask for.</li>
          <li><b>Carry gun:</b> clean after every range trip, with a full teardown about once a year (NRA Shooting Illustrated).</li>
          <li><b>After weather or a drop:</b> clean it the same day.</li>
          <li><b>In the safe:</b> clean at least once a year, and up to monthly in damp or dusty conditions (Glock, CZ).</li>
          <li><b>Lots of rounds in one day:</b> SIG&apos;s 500-round mark for the P320 is the only maker number we found.</li>
        </ul>
      </GuideSection>

      <GuideSection title="When to replace the recoil spring">
        <p>None of the manuals we checked gives a general round count. NRA publications say a good spring should last at least 3,000 to 5,000 cycles, and that the better sign is how the gun runs: brass landing in a new place, or failures to feed or go into battery.</p>
      </GuideSection>

      <GuideSection title="Track it by round count">
        <p>The easy way to know when a gun is due: count the rounds. Log each range day in ZeroPoint and it adds the rounds to that gun and alerts you when maintenance is due. Its defaults: handgun 300 rounds, rifle 500, shotgun 250, rimfire 750.</p>
      </GuideSection>
    </GuidePage>
  );
}

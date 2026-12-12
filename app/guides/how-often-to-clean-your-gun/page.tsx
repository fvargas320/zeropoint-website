import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import { cleaningGuide as guide } from "@/content/guides";

export const metadata = guideMetadata(guide);

// Sources: docs/seo/facts/facts-practiscore-cleaning.md (maker manuals, read
// 2026-12-10). The interval table is the app's own defaults, from
// lib/data/constants/maintenance_intervals.dart at the 1.5 release (96fc401d).
const GLOCK_MANUAL = "https://eu-assets.contentstack.com/v3/assets/bltf7171cc1cfc1a31f/blt20f0aed102bfffd5/69f4e966d8e9145f380aab42/51959_Instructions-for-use_Relaunch_Standard_Gen6_14102025-EN-low.pdf";
const GLOCK_US = "https://us.glock.com/owners-resources/education/caring-for-your-pistol";
const SIG_P320_MANUAL = "https://www.sigsauer.com/media/sigsauer/resources/OPERATORS_MANUAL_P320_8501909-01_REV15_WEB.pdf";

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
          ]}
          note="Manuals read December 10, 2026. Your own gun's manual wins."
        />
      </GuideSection>

      <GuideSection title="How often to clean a pistol">
        <p>Clean a pistol after every range day, and the same day if it gets wet, dusty or dropped. Glock, SIG Sauer, CZ and Smith &amp; Wesson all say so in their manuals.</p>
        <p>If you shoot a lot in one day, the only maker round count we found is SIG&apos;s for the P320: clean it every day it&apos;s fired, or at least every 500 rounds (<a href={SIG_P320_MANUAL}>P320 manual</a>).</p>
        <p>A carry pistol needs cleaning even when you don&apos;t shoot it, because sweat and lint get in. ZeroPoint reminds you every 30 days for a carry gun.</p>
      </GuideSection>

      <GuideSection title="How often to clean a Glock">
        <p>Glock says to clean the pistol before you first fire it, after each time it&apos;s fired, and after rain, snow, sweat, salt water, dirt, dust or lint, or a drop (<a href={GLOCK_MANUAL}>Glock manual</a>).</p>
        <p>A Glock you don&apos;t shoot needs a clean at least once a year by the printed manual, or at least once a month by <a href={GLOCK_US}>Glock&apos;s US website</a>.</p>
        <p>Glock gives no round count, for cleaning or for the recoil spring. Its manual suggests a Glock armorer inspect a duty or heavy-use pistol about once a year.</p>
      </GuideSection>

      <GuideSection title="How often to clean an AR-15">
        <p>Clean an AR-15 after a range day, and after rain, dust or a drop. Dozens of companies build AR-15s, so there is no single maker rule: check your rifle&apos;s own manual.</p>
        <p>Most AR-15s are direct impingement: gas from the barrel is piped back into the bolt carrier. Carbon builds up on the bolt, the carrier and inside the upper receiver, so those are the parts to clean and lube each time.</p>
        <p>ZeroPoint&apos;s default reminder for a rifle is every 500 rounds. With a suppressor it&apos;s every 250, because a suppressor blows more carbon back into the action.</p>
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

      <GuideSection title="Cleaning intervals by round count">
        <p>The easy way to know when a gun is due: count the rounds. Log each range day in ZeroPoint and it adds the rounds to that gun and alerts you when maintenance is due. These are its default intervals.</p>
        <GuideTable
          caption="ZeroPoint's default cleaning reminders"
          head={["Firearm", "Reminder"]}
          rows={[
            ["Handgun", "Every 300 rounds"],
            ["Rifle", "Every 500 rounds"],
            ["Shotgun", "Every 250 rounds"],
            ["Rimfire (.22 LR, .22 WMR, .17 HMR)", "Every 750 rounds, rifle or handgun"],
            ["Other", "Every 500 rounds"],
          ]}
          note="Carry guns: three quarters of the interval (225 rounds for a handgun) plus a reminder every 30 days. Suppressed: half the interval. Hunting: an extra reminder every 6 months. You can set your own interval for any gun."
        />
      </GuideSection>
    </GuidePage>
  );
}

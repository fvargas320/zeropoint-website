import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import { logAppsGuide as guide } from "@/content/guides";
import { money, pricing } from "@/content/site";

export const metadata = guideMetadata(guide);

const Y = "Yes";
const N = "Not stated";

// From each app's own App Store / Google Play listing and site, read
// 2026-12-10 (docs/seo/facts/facts-competitors.md). "Not stated" means the
// listing doesn't say, not that the app lacks it.
const apps: { name: string; platforms: string; price: string; updated: string; log: string; ammo: string; maint: string; drills: string; photos: string; matches: string; export: string; bestFor: string }[] = [
  { name: "ZeroPoint", platforms: "iOS, Android, web (Pro)", price: `Free; Pro ${money(pricing.monthly)}/mo or ${money(pricing.yearly)}/yr`, updated: "2026", log: Y, ammo: "Yes, comes off stock as you log", maint: "Yes, by rounds logged", drills: "Yes, with personal bests", photos: "Target photos", matches: "USPSA, IDPA, Steel Challenge", export: "CSV and JSON, free", bestFor: "Range days and match results in one app." },
  { name: "Range Stats", platforms: "iOS", price: "Free; Pro $9.99 once", updated: "Dec 4, 2026", log: Y, ammo: Y, maint: "Yes, by date or round count", drills: N, photos: "Photos with automatic shot detection", matches: N, export: "CSV, JSON, PDF", bestFor: "A private, on-device journal with photo target scoring." },
  { name: "RoundKeep", platforms: "iOS, Mac, Android", price: "Free (3 firearms); $1.99/mo, $24.99/yr, $69.99 lifetime", updated: "Nov 19, 2026", log: Y, ammo: "Yes, deducted per session", maint: "Yes, by time or round count", drills: "Drill scores within a session", photos: "Photos with shot-hole detection", matches: N, export: "CSV", bestFor: "Ammo, round counts and maintenance updated from each trip." },
  { name: "Zeroed Log", platforms: "iOS, Android", price: "Free (limited); $2.99/mo or $22.99/yr", updated: "May 23, 2026", log: Y, ammo: "Yes, deducted per shot logged", maint: "Tracked; reminders not stated", drills: "Yes, times and splits", photos: "Photos", matches: N, export: "PDF and Excel (Pro)", bestFor: "Inventory, sessions and a drill library in one diary." },
  { name: "Range Pocket", platforms: "iOS, Android", price: "Free (limited); $1.99/mo or $19.99/yr", updated: "Nov 28, 2026", log: Y, ammo: "Yes, barcode scan", maint: "Yes, by rounds, interval or date", drills: "Training plans", photos: "Photos; optional AI analysis", matches: "NRA ARC and Bullseye tools", export: "PDF visit report", bestFor: "Reloaders and NRA/Bullseye shooters." },
  { name: "GUNTRACK", platforms: "iOS, Android, web, desktop", price: "Mobile app free; web and desktop plans", updated: "Sep 11, 2026", log: Y, ammo: Y, maint: "History; reminders not stated", drills: N, photos: N, matches: N, export: "PDF and Excel", bestFor: "Collectors syncing inventory across phone, web and desktop." },
  { name: "myArmsCache", platforms: "iPhone, iPad, Mac", price: "Free; $3.99/mo or $19.99/yr", updated: "Oct 18, 2026", log: Y, ammo: "Yes, subtracted per range report", maint: "Yes, maintenance queue", drills: N, photos: "Photos", matches: N, export: "CSV", bestFor: "Apple-only owners who want a long-running collection manager." },
  { name: "Range Buddy", platforms: "iOS, Android, watch", price: "Free; $7.99/mo or $49.99/yr", updated: "Nov 21, 2026", log: "Drill and score tracker", ammo: N, maint: N, drills: "Yes, 380+ drills, shot timer", photos: "Scored video", matches: N, export: "Video", bestFor: "Drills and a shot timer rather than an inventory log." },
];

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <GuideSection title="Shooting log apps compared">
        <GuideTable
          caption="Features, as each listing states them (December 10, 2026)"
          head={["App", "Platforms", "Price (US)", "Range log", "Ammo inventory", "Maintenance", "Drills", "Targets", "Match results", "Export"]}
          rows={apps.map((a) => [a.name, a.platforms, a.price, a.log, a.ammo, a.maint, a.drills, a.photos, a.matches, a.export])}
          note="Sources: each app's App Store and Google Play listing and official site. “Not stated” means the listing doesn't say; the app may still do it. Prices are US App Store prices and change. ZeroPoint is our app."
        />
      </GuideSection>

      <GuideSection title="Which one fits you">
        <ul>
          {apps.map((a) => <li key={a.name}><b>{a.name}:</b> {a.bestFor} <span>Last updated {a.updated}.</span></li>)}
        </ul>
      </GuideSection>

      <GuideSection title="What to look for">
        <ul>
          <li><b>Logging speed.</b> If a session takes more than a minute, you&apos;ll stop logging.</li>
          <li><b>Ammo that tracks itself.</b> Rounds should come off your stock and onto the gun&apos;s count in one step.</li>
          <li><b>Maintenance by round count.</b> Reminders by rounds fired, not just by date. See <a href="/guides/how-often-to-clean-your-gun">how often to clean your gun</a>.</li>
          <li><b>Works with no signal.</b> Ranges often have none.</li>
          <li><b>Your data out.</b> Check there&apos;s an export before you log years of sessions.</li>
          <li><b>Matches.</b> If you shoot USPSA, IDPA or Steel Challenge, see the <a href="/guides/match-results-apps">match results apps</a>.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Not included">
        <ul>
          <li><b>Not updated in over two years:</b> Range Log (Bruzilla) and Gun Range Log by Train Factor.</li>
          <li><b>Not a range log:</b> Range Day by T.REX ARMS (drills and courses) and PractiScore Log (practice runs).</li>
        </ul>
      </GuideSection>
    </GuidePage>
  );
}

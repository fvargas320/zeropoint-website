import { GuidePage, GuideSection, GuideTable, guideMetadata } from "@/components/guides/guide-page";
import { resultsAppsGuide as guide } from "@/content/guides";
import { money, pricing } from "@/content/site";

export const metadata = guideMetadata(guide);

const N = "Not stated";

// From each app's own App Store / Google Play listing and site, read
// 2026-12-10 (docs/seo/facts/facts-competitors.md).
const apps: { name: string; platforms: string; price: string; updated: string; uspsa: string; idpa: string; steel: string; stages: string; cls: string; log: string; bestFor: string }[] = [
  { name: "ZeroPoint", platforms: "iOS, Android, web (Pro)", price: `Free import; Pro ${money(pricing.monthly)}/mo`, updated: "2026", uspsa: "Yes, import", idpa: "Yes, import", steel: "Yes, import", stages: "Yes, where points or seconds went", cls: "Projected class", log: "Yes: range log, ammo, firearms", bestFor: "Match results plus your range log and ammo in one app." },
  { name: "PractiScore Competitor", platforms: "iOS, Android", price: "$9.99; Pro $1.99/mo or $14.99/yr", updated: "Nov 14, 2026", uspsa: "Yes, search any posted match", idpa: "Yes", steel: "Yes", stages: "Yes, stage results and filters", cls: "Classification info and classifier history (Android listing)", log: N, bestFor: "Looking up any posted match across the most sports, offline." },
  { name: "USPSA app", platforms: "iOS, Android", price: "Free (ads on Android)", updated: "Jun 16, 2026", uspsa: "Yes, official results", idpa: N, steel: "Yes", stages: N, cls: "Official classification", log: N, bestFor: "Your official USPSA and Steel Challenge classification." },
  { name: "Alpha Charlie", platforms: "iOS, Android", price: "Free; $4.99/mo or $49.99/yr", updated: "Dec 9, 2026", uspsa: "Yes", idpa: "Yes", steel: N, stages: "Yes, plus head to head", cls: N, log: N, bestFor: "Stage analysis and head to head, kept on your device." },
  { name: "GM Path", platforms: "iOS, Android, web editor", price: "Free (90 days of history); $9.99/mo or $59.99/yr", updated: "Dec 9, 2026", uspsa: "Yes, import", idpa: "Place, percent and stage times", steel: "Place, percent and stage times", stages: "Yes (USPSA, PCSL, IPSC)", cls: "Estimate and planner", log: N, bestFor: "USPSA analysis with a classifier planner and video tools." },
  { name: "Reshoot", platforms: "iOS", price: "Free; $6.99/mo or $49.99/yr", updated: "Dec 3, 2026", uspsa: "Yes, import", idpa: N, steel: N, stages: "Yes", cls: N, log: N, bestFor: "Dry fire and video shot timing, with match import." },
  { name: "PewScore", platforms: "iOS, Android, web", price: "Free; Premium $9.99/mo, Pro $19.99/mo", updated: "Dec 6, 2026", uspsa: "Yes, rated results", idpa: "Yes (per its site)", steel: "Coming (per its site)", stages: "Yes (paid insights)", cls: "Its own rating, not a classification", log: N, bestFor: "An independent skill rating and coaching." },
];

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <GuideSection title="Match results apps compared">
        <GuideTable
          caption="Features, as each listing states them (December 10, 2026)"
          head={["App", "Platforms", "Price (US)", "USPSA", "IDPA", "Steel Challenge", "Stage breakdown", "Classification", "Range log & ammo"]}
          rows={apps.map((a) => [a.name, a.platforms, a.price, a.uspsa, a.idpa, a.steel, a.stages, a.cls, a.log])}
          note="Sources: each app's App Store and Google Play listing and official site. “Not stated” means the listing doesn't say; the app may still do it. Prices are US App Store prices and change. ZeroPoint is our app."
        />
      </GuideSection>

      <GuideSection title="Which one fits you">
        <ul>
          {apps.map((a) => <li key={a.name}><b>{a.name}:</b> {a.bestFor} <span>Last updated {a.updated}.</span></li>)}
        </ul>
        <p>Only shoot Steel Challenge? Steel Challenge Score Tracker covers SCSA match history and the times you need for the next class.</p>
        <p>What ZeroPoint shows for each sport: <a href="/uspsa">USPSA</a> · <a href="/idpa">IDPA</a>.</p>
      </GuideSection>

      <GuideSection title="Results apps vs the scoring app">
        <p>PractiScore 2 is the app match staff score with. The apps above are for competitors: they read the results once they&apos;re posted. To read a results page yourself, see <a href="/guides/practiscore-results">how to read your PractiScore results</a>.</p>
      </GuideSection>
    </GuidePage>
  );
}

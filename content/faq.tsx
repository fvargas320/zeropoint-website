import { money, pricing, site, stores } from "./site";

export type Faq = { q: string; a: React.ReactNode };

const email = <a href={`mailto:${site.email}`}>{site.email}</a>;

/** `matchesLive` comes from lib/release.ts (the live App Store version). */
export function homeFaq(matchesLive: boolean, lifetime = false): Faq[] {
  return [
    {
      q: "Is ZeroPoint free?",
      a: `Yes. Sessions, up to 3 firearms, your ammo inventory, reminders, the calendar, drills and crews are free. Pro (${money(pricing.monthly)} a month or ${money(pricing.yearly)} a year in the US${lifetime ? `, or ${money(pricing.lifetime)} once for Founders Lifetime` : ""}) adds unlimited firearms, your log on a computer, video backup, spending and cost-per-round stats, custom drills, goals and no ads.`,
    },
    {
      q: "Can I bring in my match results?",
      a: `${matchesLive ? "Yes." : "Yes, in the next update."} Share your results from your scoring app to ZeroPoint, or add a .psc match file or a saved results page. USPSA, IDPA and Steel Challenge. Importing and head to head are free; the deeper analysis is part of Pro.`,
    },
    {
      q: "Is it on iPhone, Android and computer?",
      a: (
        <>
          Yes. Download ZeroPoint from the <a href={stores.appStore}>App Store</a> or{" "}
          <a href={stores.playStore}>Google Play</a>. With Pro, the same log opens on any computer in the{" "}
          <a href="https://app.zeropointlog.com">web app</a>, always in sync with your phone.
        </>
      ),
    },
    {
      q: "Who can see my firearms and ammo?",
      a: "You. Friends and crews only see what you choose to share, like firearms you add to your profile showcase, a range-day plan or a chat message. Your data is never sold.",
    },
    {
      q: "Does it work without signal at the range?",
      a: "Yes. Sessions are saved on your phone. On iPhone, your log and up to 1 GB of photos back up free once you’re back online. Videos need Pro. On Android, backup is part of Pro for now.",
    },
    {
      q: "Can I get a copy of my data, or delete it?",
      a: (
        <>
          Yes, both, and both are free. In the app, open Settings, Your data, then Export my data: you get
          spreadsheets, a JSON copy and the photos and videos on your phone. You can delete your account and its
          cloud data from Settings too. See <a href="/your-data">your data</a>.
        </>
      ),
    },
    {
      q: "What can I track?",
      a: "Range sessions with rounds, cost, firearm, caliber, distance, position, range, weather, buddies, notes and target photos; your firearms; ammo on hand; cleaning; drills, scores and personal bests; and range days with your crew.",
    },
    {
      q: "Where can I get help?",
      a: (
        <>
          Visit the <a href="/support">support page</a> or email {email}.
        </>
      ),
    },
  ];
}

// Picked by question so reordering homeFaq can't swap them.
const getQuestions = [
  "Is ZeroPoint free?",
  "Can I bring in my match results?",
  "Who can see my firearms and ammo?",
  "Does it work without signal at the range?",
];
export function getFaq(matchesLive: boolean, lifetime = false): Faq[] {
  const all = homeFaq(matchesLive, lifetime);
  return getQuestions.map((q) => all.find((f) => f.q === q)!).filter(Boolean);
}

// One place for the facts the site repeats. Every claim here was checked
// against the app code on 2026-10-26 (see docs/architecture.md).

export const site = {
  name: "ZeroPoint",
  url: "https://www.zeropointlog.com",
  email: "support@zeropointlog.com",
  // The web log view (live 2026-10-28). The header shows "Log in" only when
  // this is set; null hides it.
  appUrl: "https://app.zeropointlog.com" as string | null,
  // Matches show as the current update. 1.5.0 ships 2026-10-29, so this is
  // forced on a day early on Fernando's call; Lifetime still waits for the
  // App Store itself (lib/release.ts).
  matchesLive: true,
  // Founders Lifetime ships in 1.5.0 and shows once that's live (same check).
  // Set false if the app's "founders-lifetime" PostHog switch turns it off.
  foundersLifetime: true,
};

export const stores = {
  appStoreId: "6757300865",
  appStore: "https://apps.apple.com/us/app/zeropoint-shooting-range-log/id6757300865",
  playStore: "https://play.google.com/store/apps/details?id=com.zeropoint.zeropoint",
  /** Apple's provider token (`pt`), shown in App Store Connect › App Analytics ›
      Campaigns. App Analytics only counts a campaign (`ct`) that comes with it. */
  appleProviderToken: "128412466",
};

/** App Store custom product pages (ppid) a page may send people to. /dl
    only adds a ppid that is listed here. */
export const appStorePpids = {
  /** The IDPA page (IDPA screens and promo text): /idpa, the IDPA guides and
      calculators, and /dl for IDPA traffic. */
  idpa: "00d52416-a23d-4705-8cc8-a1ba87cbedfb",
  /** The Competition page: /uspsa and the USPSA, Steel Challenge and
      both-sport guides, calculators and drills. */
  competition: "e801fc94-262b-4eb7-9161-92087af8ea5c",
} as const;
export type ProductPage = keyof typeof appStorePpids;

/** Where the header's Get the app goes on a page with no download section: a
    phone opens its own store with the page's campaign, a computer opens /get. */
export const getAppHref = (campaign: string, ppid?: string) =>
  `/dl?via=header&c=${encodeURIComponent(campaign)}${ppid ? `&ppid=${ppid}` : ""}`;

/** The App Store link with a campaign and, for a page with its own custom
    product page, its `ppid`. A campaign is the token (`ct`) plus the provider
    token (`pt`) and `mt=8`, the form App Analytics counts. The click handler
    (lib/analytics.ts withCampaign) keeps this campaign unless the visit came
    with its own utm_campaign. */
export function appStoreLink(campaign?: string, ppid?: string): string {
  if (!campaign && !ppid) return stores.appStore;
  const url = new URL(stores.appStore);
  if (ppid) url.searchParams.set("ppid", ppid);
  if (campaign) {
    url.searchParams.set("pt", stores.appleProviderToken);
    url.searchParams.set("ct", campaign.slice(0, 40));
    url.searchParams.set("mt", "8");
  }
  return url.toString();
}

// Real App Store figures. Update when they change; never round up.
export const rating = { value: "5.0", count: 5, source: "App Store" };

export const pricing = {
  monthly: 6.99,
  yearly: 49.99,
  /** Founders Lifetime: one payment, no subscription (app 1.5.0). */
  lifetime: 149.99,
  /** Black Friday price for Lifetime. Must match the temporary price in App
      Store Connect, as founders_lifetime.dart's sale window does. */
  lifetimeSale: { price: 99.99, startsAt: "2026-11-26T00:00:00", endsAt: "2026-12-02T00:00:00" },
  trialDays: 7,
  note: "US prices; your store shows the price in your currency.",
};

export const money = (n: number) => `$${n.toFixed(2)}`;
/** How the sale is shown. Dates read in the visitor's local time, as the app does. */
export type SalePhase = "before" | "on" | "over";
export function salePhase(now: Date): SalePhase {
  if (now < new Date(pricing.lifetimeSale.startsAt)) return "before";
  return now < new Date(pricing.lifetimeSale.endsAt) ? "on" : "over";
}
/** Whether to show the sale. It can be announced ahead of release, but once
    it's on it needs a Lifetime people can actually buy (`lifetimeLive`). */
export const saleShown = (phase: SalePhase, lifetimeLive: boolean) =>
  site.foundersLifetime && (phase === "before" || (phase === "on" && lifetimeLive));
/** The last day of the sale; endsAt is the midnight after it. */
export const saleDates = { start: "Nov 26", end: "Dec 1" };
export const lifetimeSaleSaving = `$${Math.floor(pricing.lifetime - pricing.lifetimeSale.price)}`;
/** What yearly saves against twelve months, rounded down so we never overstate it. */
export const yearlySavingPct = Math.floor((1 - pricing.yearly / (pricing.monthly * 12)) * 100);
export const yearlyPerMonth = money(Math.ceil((pricing.yearly / 12) * 100) / 100);

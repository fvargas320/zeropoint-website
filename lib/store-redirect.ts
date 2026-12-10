import { appStoreLink, stores } from "@/content/site";

// One link for "get the app" in emails, QR codes and ads: the phone's own
// store, or a web page for everyone else. Kept pure so it is easy to check.

/** Campaign tokens are short slugs, e.g. "idpa-email". Anything else is dropped. */
export function cleanCampaign(raw: string | null): string | undefined {
  const c = (raw ?? "").trim().toLowerCase();
  return /^[a-z0-9-]{1,40}$/.test(c) ? c : undefined;
}

/** Only our own pages, never another site ("//evil.com" or "https://…"). */
export function cleanFallback(raw: string | null): string {
  const to = (raw ?? "").trim();
  return /^\/(?!\/)[A-Za-z0-9/_-]*$/.test(to) ? to : "/get";
}

export type Platform = "ios" | "android" | "other";

/** iPadOS reports a Mac by default, so a desktop-looking iPad gets the web page, which has both stores. */
export function platformFrom(userAgent: string): Platform {
  if (/iPhone|iPad|iPod/i.test(userAgent)) return "ios";
  if (/Android/i.test(userAgent)) return "android";
  return "other";
}

export function googlePlayLink(campaign?: string): string {
  if (!campaign) return stores.playStore;
  const url = new URL(stores.playStore);
  url.searchParams.set("referrer", `utm_source=${campaign}&utm_medium=redirect&utm_campaign=${campaign}`);
  return url.toString();
}

export function storeRedirect(userAgent: string, campaign: string | undefined, fallback: string): string {
  const platform = platformFrom(userAgent);
  if (platform === "ios") return appStoreLink(campaign);
  if (platform === "android") return googlePlayLink(campaign);
  if (!campaign) return fallback;
  return `${fallback}?utm_source=${campaign}&utm_medium=redirect&utm_campaign=${campaign}`;
}

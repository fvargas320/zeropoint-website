// Cookieless analytics: events go straight to PostHog's capture API. No SDK,
// no cookies, no recordings. The visit (one tab) keeps a random id and its
// first touch in sessionStorage, which the browser drops when the tab closes.

import { stores } from "@/content/site";
import { channelFor, isOwnDomain, referringDomain, type Channel } from "./channel";

const KEY = "phc_vQ69py6Bu5g4xZ2S7tszh8TpXt7ZrhfyyFVZHwYRt8pH";
const ENDPOINT = "https://us.i.posthog.com/i/v0/e/";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
export const WEB_APP_HOST = "app.zeropointlog.com";

// Only production counts: localhost and Vercel preview deploys log to the console instead.
const isLocal = () => !/(^|\.)zeropointlog\.com$/.test(location.hostname);

function stored<T>(key: string, make: () => T): T {
  try {
    const saved = sessionStorage.getItem(key);
    if (saved) return JSON.parse(saved) as T;
    const value = make();
    sessionStorage.setItem(key, JSON.stringify(value));
    return value;
  } catch {
    return make();
  }
}

/** A UUIDv7 (time-ordered), the form PostHog expects for $session_id. */
function uuidv7(): string {
  const b = crypto.getRandomValues(new Uint8Array(16));
  const ms = Date.now();
  for (let i = 0; i < 6; i++) b[i] = Math.floor(ms / 2 ** (8 * (5 - i))) & 0xff;
  b[6] = (b[6] & 0x0f) | 0x70;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

const anonId = () => stored("zp-aid", () => crypto.randomUUID());
const sessionId = () => stored("zp-sid", uuidv7);

export type Touch = { channel: Channel; landing_page: string; landing_referring_domain: string } & Partial<Record<(typeof UTM_KEYS)[number], string>>;

/** How this visit arrived: set on its first page, kept while the tab is open. */
export function firstTouch(): Touch {
  return stored("zp-touch", () => {
    const query = new URLSearchParams(location.search);
    const domain = referringDomain(document.referrer);
    return {
      channel: channelFor(query, domain),
      landing_page: location.pathname,
      landing_referring_domain: domain && !isOwnDomain(domain) ? domain : "$direct",
      ...utmFrom(query),
    };
  });
}

function utmFrom(query: URLSearchParams) {
  return Object.fromEntries(UTM_KEYS.flatMap((k) => (query.get(k) ? [[k, query.get(k)!.slice(0, 100)]] : [])));
}

/** This page's campaign tags, else the ones the visit arrived with. */
export function utm(): Record<string, string> {
  const here = utmFrom(new URLSearchParams(location.search));
  if (Object.keys(here).length) return here;
  const { channel: _c, landing_page: _l, landing_referring_domain: _r, ...first } = firstTouch();
  return first as Record<string, string>;
}

export function page(): string {
  return location.pathname.replace(/\/+$/, "").split("/")[1] || "home";
}

export function capture(event: string, props: Record<string, unknown> = {}) {
  const domain = referringDomain(document.referrer);
  const properties = {
    $process_person_profile: false,
    $session_id: sessionId(),
    $current_url: location.origin + location.pathname,
    $host: location.host,
    $pathname: location.pathname,
    $referrer: document.referrer || "$direct",
    $referring_domain: domain || "$direct",
    // Our events skip the PostHog SDK, so PostHog only sees our endpoint's
    // user agent; the browser's own lets its bot filter tell people from bots.
    $raw_user_agent: navigator.userAgent,
    page: page(),
    platform: document.documentElement.dataset.platform,
    ...firstTouch(),
    ...utm(),
    ...props,
  };
  if (isLocal()) {
    console.debug("[analytics]", event, properties);
    return;
  }
  const body = JSON.stringify({ api_key: KEY, event, distinct_id: anonId(), properties });
  const sent = navigator.sendBeacon?.(ENDPOINT, new Blob([body], { type: "text/plain" }));
  if (!sent) fetch(ENDPOINT, { method: "POST", body, keepalive: true }).catch(() => {});
}

/** The campaign a store URL already carries: the one its page set at build
    time (StoreButtons), read from the App Store `ct` or the Play referrer. */
export function storeTags(href: string, store: string): { source?: string; medium?: string; campaign?: string } {
  const url = new URL(href);
  if (store !== "google_play") return { campaign: url.searchParams.get("ct") || undefined };
  const referrer = new URLSearchParams(url.searchParams.get("referrer") ?? "");
  return { source: referrer.get("utm_source") || undefined, medium: referrer.get("utm_medium") || undefined, campaign: referrer.get("utm_campaign") || undefined };
}

/** The store URL with a campaign attached: the visit's own tags (an ad,
    email or partner link) first, then the link's own (the page's campaign),
    then the site and the page name. */
export function withCampaign(href: string, store: string): string {
  const tags = utm();
  const own = storeTags(href, store);
  return tagStoreUrl(href, store, {
    source: tags.utm_source || own.source || "zeropointlog.com",
    medium: tags.utm_medium || own.medium || "website",
    campaign: tags.utm_campaign || own.campaign || page(),
  });
}

/** A web-app link that carries how the visit arrived, so the web app's
    sign-ups can be counted by source: the visit's own UTMs, or the site as
    the source and the page as the campaign, plus the channel (zp_ch). */
export function withWebAppSource(href: string): string {
  const url = new URL(href);
  const tags = utm();
  url.searchParams.set("utm_source", tags.utm_source || "zeropointlog.com");
  url.searchParams.set("utm_medium", tags.utm_medium || "website");
  url.searchParams.set("utm_campaign", tags.utm_campaign || page());
  url.searchParams.set("zp_ch", firstTouch().channel);
  return url.toString();
}

/** Adds a campaign to a store URL: the install referrer on Google Play, the
    provider and campaign tokens on the App Store. Safe on the server too. */
export function tagStoreUrl(href: string, store: string, tags: { source: string; medium: string; campaign: string }): string {
  const url = new URL(href);
  if (store === "google_play") {
    const referrer = new URLSearchParams({ utm_source: tags.source, utm_medium: tags.medium, utm_campaign: tags.campaign });
    url.searchParams.set("referrer", referrer.toString());
  } else {
    url.searchParams.set("pt", stores.appleProviderToken);
    url.searchParams.set("ct", tags.campaign.slice(0, 40));
    url.searchParams.set("mt", "8");
  }
  return url.toString();
}

/** PostHog's capture call from the server (the /dl redirect), same key.
    Pass the request's user agent as `$raw_user_agent` for bot filtering. */
export async function captureServer(event: string, properties: Record<string, unknown>) {
  const body = JSON.stringify({ api_key: KEY, event, distinct_id: crypto.randomUUID(), properties: { $process_person_profile: false, ...properties } });
  await fetch(ENDPOINT, { method: "POST", body, signal: AbortSignal.timeout(800) }).catch(() => {});
}

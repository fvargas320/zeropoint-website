// Which channel a visit came from, Shopify-style: one value per visit,
// worked out from the first page's referrer and campaign tags. Pure, so the
// web app can copy it as is (zeropoint-web-app lib/channel.ts).

export type Channel = "paid" | "email" | "ai_search" | "organic_search" | "social" | "qr" | "referral" | "direct";

const AI = /(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|bard\.google\.com|copilot\.microsoft\.com|you\.com|phind\.com|meta\.ai|grok\.com|deepseek\.com|mistral\.ai)$/;
const SEARCH = /(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|search\.yahoo\.com|yahoo\.com|ecosia\.org|search\.brave\.com|yandex\.[a-z.]+|baidu\.com|startpage\.com|kagi\.com|qwant\.com)$/;
const SOCIAL = /(^|\.)(facebook\.com|fb\.com|instagram\.com|t\.co|x\.com|twitter\.com|reddit\.com|youtube\.com|youtu\.be|tiktok\.com|linkedin\.com|lnkd\.in|pinterest\.[a-z.]+|threads\.net|threads\.com|snapchat\.com|discord\.com)$/;
const EMAIL = /(^|\.)(mail\.google\.com|outlook\.live\.com|outlook\.office\.com|mail\.yahoo\.com)$/;
const PAID_MEDIUM = /^(cpc|ppc|paid|paidsearch|paid_search|paidsocial|paid_social|cpm|cpv|display|ads?|banner|retargeting)$/i;
const PAID_CLICK_IDS = ["gclid", "gbraid", "wbraid", "msclkid", "ttclid", "dclid", "twclid", "li_fat_id"];

/** The referrer's host without "www.", or "" when there is none. */
export function referringDomain(referrer: string): string {
  try {
    return referrer ? new URL(referrer).hostname.replace(/^www\./, "") : "";
  } catch {
    return "";
  }
}

/** Our own hosts: a hop between them is not a new visit. */
export const isOwnDomain = (domain: string) => /(^|\.)zeropointlog\.com$/.test(domain) || /^(localhost|127\.0\.0\.1)$/.test(domain);

export function channelFor(query: URLSearchParams, domain: string): Channel {
  const medium = (query.get("utm_medium") ?? "").toLowerCase();
  const source = (query.get("utm_source") ?? "").toLowerCase();
  if (PAID_MEDIUM.test(medium) || PAID_CLICK_IDS.some((k) => query.has(k))) return "paid";
  if (medium === "email" || medium === "newsletter" || /mail|resend|newsletter/.test(source) || EMAIL.test(domain)) return "email";
  if (medium === "qr") return "qr";
  // ChatGPT adds utm_source=chatgpt.com to the links it cites.
  if (AI.test(source) || AI.test(domain)) return "ai_search";
  if (medium === "organic" || SEARCH.test(domain)) return "organic_search";
  if (medium === "social" || SOCIAL.test(domain) || query.has("fbclid")) return "social";
  if (domain && !isOwnDomain(domain)) return "referral";
  if (source || medium) return "referral";
  return "direct";
}

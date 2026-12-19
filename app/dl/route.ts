import { NextResponse, type NextRequest } from "next/server";
import { appStorePpids, stores } from "@/content/site";
import { captureServer, tagStoreUrl } from "@/lib/analytics";

// One link for every device: a phone goes straight to its own store with the
// campaign attached; anything else lands on /get, campaign kept. The QR code
// on /get sends ?c=<campaign>; an ad or partner link sends the usual utm_*.
// The header's Get the app button adds ?via=header.
export const dynamic = "force-dynamic";

const clean = (value: string | null, fallback: string) => (value ?? "").replace(/[^\w.-]/g, "").slice(0, 40) || fallback;

export async function GET(request: NextRequest) {
  const ua = request.headers.get("user-agent") ?? "";
  const store = /iPhone|iPad|iPod/.test(ua) ? "app_store" : /Android/.test(ua) ? "google_play" : null;
  const query = request.nextUrl.searchParams;
  const tagged = query.has("utm_campaign") || query.has("utm_source");
  const header = query.get("via") === "header";
  const tags = {
    source: clean(query.get("utm_source"), "zeropointlog.com"),
    medium: clean(query.get("utm_medium"), tagged ? "link" : header ? "website" : "qr"),
    campaign: clean(query.get("utm_campaign") ?? query.get("c"), "get"),
  };
  const placement = header ? "header" : tags.medium === "qr" ? "qr" : "link";
  await captureServer(placement === "qr" ? "qr_open" : "store_redirect", {
    store: store ?? "none", campaign: tags.campaign, placement, page: "dl", $raw_user_agent: ua,
    ...(tagged && { utm_source: tags.source, utm_medium: tags.medium, utm_campaign: tags.campaign }),
  });
  // A page's custom product page (?ppid=, from its QR code), only if it is one of ours.
  // IDPA traffic (the IDPA email and site placements send utm_source=idpa) gets the IDPA page by default.
  const ppid = query.get("ppid") ?? (tags.source === "idpa" ? appStorePpids.idpa : null);
  const appStore = ppid && (Object.values(appStorePpids) as string[]).includes(ppid) ? `${stores.appStore}?ppid=${ppid}` : stores.appStore;
  if (store) return NextResponse.redirect(tagStoreUrl(store === "app_store" ? appStore : stores.playStore, store, tags), 302);
  // Computers: IDPA traffic goes to the IDPA page (QR code + IDPA pitch); everything else to /get.
  const page = new URL(tags.source === "idpa" ? "/idpa" : "/get", request.url);
  if (tagged) for (const [key, value] of Object.entries(tags)) page.searchParams.set(`utm_${key}`, value);
  return NextResponse.redirect(page, 302);
}

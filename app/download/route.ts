import { NextResponse, type NextRequest } from "next/server";
import { cleanCampaign, cleanFallback, storeRedirect } from "@/lib/store-redirect";

// /download?c=idpa-email&to=/idpa
// iPhone/iPad: App Store (ct=c). Android: Google Play (referrer=c).
// Anything else, desktop included: the page in `to` (default /get).
// Read per request: the answer depends on the visitor's device, so it is never cached.
export const dynamic = "force-dynamic";

export function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const target = storeRedirect(req.headers.get("user-agent") ?? "", cleanCampaign(q.get("c")), cleanFallback(q.get("to")));
  const res = NextResponse.redirect(new URL(target, req.nextUrl.origin), 302);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("Vary", "User-Agent");
  res.headers.set("X-Robots-Tag", "noindex");
  return res;
}

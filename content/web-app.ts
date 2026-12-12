import { site } from "./site";

// The web log view (zeropoint-web-app repo). Facts from its README,
// 2026-10-28: Pro only, same account and data as the phone; Pro is sold in
// the phone app for now; /sample is public.
export const webApp = {
  url: site.appUrl ?? "https://app.zeropointlog.com",
  host: "app.zeropointlog.com",
  sample: `${site.appUrl ?? "https://app.zeropointlog.com"}/sample`,
  eyebrow: "On every screen",
  title: "Your whole log on the big screen.",
  lede: "Log at the range, then open the same log on your computer.",
  note: "Included with ZeroPoint Pro.",
  /** Under every download band's store buttons. */
  signIn: "Already on Pro? Open your log on the web",
};

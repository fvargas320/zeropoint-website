import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FaqJsonLd, LandingJsonLd } from "@/components/seo/app-json-ld";
import { FaqList } from "@/components/sections/faq-list";
import { AppScreens } from "@/components/sections/idpa/app-screens";
import { ClassTimes } from "@/components/sections/idpa/class-times";
import { ExplodedMetrics } from "@/components/sections/idpa/exploded-metrics";
import { FreePro } from "@/components/sections/idpa/free-pro";
import { IdpaClosing } from "@/components/sections/idpa/idpa-closing";
import { IdpaHero } from "@/components/sections/idpa/idpa-hero";
import { IdpaSteps } from "@/components/sections/idpa/idpa-steps";
import { MatchFeatures } from "@/components/sections/idpa/match-features";
import { Scoring } from "@/components/sections/idpa/scoring";
import { StickyStoreBar } from "@/components/sections/sticky-store-bar";
import { DesktopQrDock } from "@/components/ui/desktop-qr-dock";
import { QrInstall } from "@/components/ui/qr-install";
import { idpa, idpaFaq, idpaHero } from "@/content/idpa";
import { site } from "@/content/site";
import { matchesLive } from "@/lib/release";

export const metadata: Metadata = {
  title: idpa.title,
  description: idpa.description,
  alternates: { canonical: "/idpa" },
  // A page's openGraph replaces the layout's, so repeat type and siteName.
  openGraph: { type: "website", siteName: site.name, title: idpa.shareTitle, description: idpa.description, url: "/idpa" },
  twitter: { card: "summary_large_image", title: idpa.shareTitle, description: idpa.description },
};

// Re-check the App Store hourly, as /uspsa does, so the FAQ follows the live release.
export const revalidate = 3600;

// Where the idpa.com ad and the IDPA email land. Two acts: a dark opening
// (the app, the flip board, five real screens), then a paper sheet rising
// over it (02 metrics, 03 score/place/gap, 04 steps, 05 scoring, 06 class
// times, 07 pricing, 08 questions), and a dark sheet for the close. Phones
// get the short cut (about 9 screens): no flip board, no 03 (its figures sit
// in 02), compact steps; see docs/design/idpa-email/findings.md.
// Each section opens on its heading alone. The App Store link
// carries ct=idpa and the custom product page (ppid); phones also get "Open in the app" (zeropoint://sport/idpa).
export default async function IdpaPage() {
  const faq = idpaFaq(await matchesLive());
  return (
    <>
      {/* Phones: the header scrolls away with the hero and the slim store bar
          takes its place, so only one sticky action is ever on screen. */}
      <SiteHeader dark landing />
      <main id="main">
        <IdpaHero />
        <AppScreens />
        <ExplodedMetrics />
        <MatchFeatures />
        <IdpaSteps />
        <Scoring />
        <ClassTimes />
        <FreePro />
        <FaqList items={faq} title="IDPA questions, answered." eyebrow="" />
        <IdpaClosing />
      </main>
      <SiteFooter dark />
      <StickyStoreBar watchId="idpa-stores" campaign={idpa.campaign} ppid={idpa.appStorePpid} top />
      {/* 24 of 31 visitors from the idpa.com tile were on a computer: keep a QR in reach. */}
      <DesktopQrDock watchId="idpa-stores" hideNearId="download"><QrInstall campaign={idpa.campaign} ppid={idpa.appStorePpid} /></DesktopQrDock>
      <FaqJsonLd items={faq} />
      <LandingJsonLd path="/idpa" name={idpa.title} crumb="IDPA" description={idpa.description} features={idpaHero.board.map((b) => b.label)} />
    </>
  );
}

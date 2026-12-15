import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ToolLinks } from "@/components/tools/tool-links";
import { BenchArt } from "@/components/sections/bench-art";
import { ClosingCta } from "@/components/sections/closing-cta";
import { FaqList } from "@/components/sections/faq-list";
import { FeatureList } from "@/components/sections/feature-list";
import { Hero } from "@/components/sections/hero";
import { Steps } from "@/components/sections/steps";
import { StickyStoreBar } from "@/components/sections/sticky-store-bar";
import { FaqJsonLd, LandingJsonLd } from "@/components/seo/app-json-ld";
import { OpenInApp } from "@/components/ui/open-in-app";
import { ProofStrip } from "@/components/sections/uspsa/proof-strip";
import { SheetCompare } from "@/components/sections/uspsa/sheet-compare";
import { uspsa, uspsaCompare, uspsaFaq, uspsaFeatures, uspsaSteps } from "@/content/uspsa";
import { foundersLive, matchesLive } from "@/lib/release";

export const metadata: Metadata = {
  title: uspsa.title,
  description: uspsa.description,
  alternates: { canonical: "/uspsa" },
  openGraph: { title: `ZeroPoint for USPSA shooters: ${uspsa.h1}`, description: uspsa.description, url: "/uspsa" },
};

// Re-check the App Store hourly, as Home does, so the FAQ and the Pro
// prices follow the live release.
export const revalidate = 3600;

// The page a USPSA club or uspsa.org could link to: the pitch, one real match
// in numbers, the results sheet vs ZeroPoint, five real USPSA screens, how it
// works, a short FAQ and the store buttons. Sibling of /idpa.
export default async function UspsaPage() {
  const [live, founders] = await Promise.all([matchesLive(), foundersLive()]);
  const faq = uspsaFaq(live, founders);
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero
          eyebrow={uspsa.eyebrow}
          title={uspsa.h1}
          lede={uspsa.lede}
          placement="uspsa-hero"
          storesId="uspsa-stores"
          campaign={uspsa.campaign}
          ppid={uspsa.appStorePpid}
          afterStores={<OpenInApp href={uspsa.deepLink} />}
          art={<BenchArt back="target" front="casings" screens={["uspsaMatch", "uspsaLive", "uspsaCompete"]} />}
        />
        <ProofStrip />
        <SheetCompare />
        <FeatureList items={uspsaFeatures} />
        <Steps title="How it works." items={uspsaSteps} />
        <FaqList items={faq} title="Good to know." />
        <ClosingCta
          title={uspsa.closing}
          lede={<>Free to start on iPhone and Android. <a href="/">See everything ZeroPoint does</a>.</>}
          prop="target"
          campaign={uspsa.campaign}
          ppid={uspsa.appStorePpid}
        />
      </main>
      <ToolLinks sport="uspsa" />
      <SiteFooter />
      <StickyStoreBar watchId="uspsa-stores" campaign={uspsa.campaign} ppid={uspsa.appStorePpid} />
      <FaqJsonLd items={faq} />
      <LandingJsonLd path="/uspsa" name={uspsa.title} crumb="USPSA" description={uspsa.description} features={uspsaCompare.zeropoint} />
    </>
  );
}

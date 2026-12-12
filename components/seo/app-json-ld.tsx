import { isValidElement, type ReactNode } from "react";
import type { Faq } from "@/content/faq";
import { site, stores } from "@/content/site";

/** schema.org ZeroPoint as an organization, a site and an app. No store
    rating: the site shows none while the app has under ~50 ratings, and
    Google wants review markup to come from reviews on our own site. */
export function AppJsonLd() {
  const org = `${site.url}/#organization`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: site.name,
        alternateName: ["ZeroPoint app", "ZeroPoint shooting log"],
        url: `${site.url}/`,
        logo: `${site.url}/icon.png`,
        sameAs: [stores.appStore, stores.playStore],
        contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: site.email, url: `${site.url}/support` },
      },
      { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, alternateName: "ZeroPoint app", url: `${site.url}/`, publisher: { "@id": org } },
      {
        "@type": "MobileApplication",
        name: "ZeroPoint - Shooting Range Log",
        operatingSystem: "iOS, Android",
        applicationCategory: "SportsApplication",
        description: "A shooting range log: sessions, firearms, ammo inventory with low-stock alerts, costs, drills and crews.",
        url: `${site.url}/`,
        installUrl: stores.appStore,
        publisher: { "@id": org },
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** schema.org data for a landing page: the app it is about (a top-level
    MobileApplication, without a store rating; see AppJsonLd), the page and
    its breadcrumb. */
export function LandingJsonLd({ path, name, crumb, description, features }: { path: string; name: string; crumb: string; description: string; features?: string[] }) {
  const url = `${site.url}${path}`;
  const app = `${url}#app`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MobileApplication",
        "@id": app,
        name: "ZeroPoint - Shooting Range Log",
        operatingSystem: "iOS, Android",
        applicationCategory: "SportsApplication",
        description,
        url,
        installUrl: stores.appStore,
        downloadUrl: [stores.appStore, stores.playStore],
        ...(features?.length ? { featureList: features.join(", ") } : {}),
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: `${site.url}/` },
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        isPartOf: { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: `${site.url}/` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        about: { "@id": app },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: crumb, item: url },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** An answer's words, without the links some of them hold. */
function plainText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(plainText).join("");
  if (isValidElement(node)) return plainText((node.props as { children?: ReactNode }).children);
  return "";
}

/** schema.org FAQPage from the questions shown on the page. */
export function FaqJsonLd({ items }: { items: Faq[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** schema.org for a free calculator page: the page and its breadcrumb
    (ZeroPoint › Tools › the tool). Not a WebApplication: Google reads that as
    a SoftwareApplication, which must carry a rating or reviews, and a free web
    calculator has neither (the Semrush "@graph/0" error). */
export function ToolJsonLd({ path, name, description }: { path: string; name: string; description: string }) {
  const url = `${site.url}${path}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        isAccessibleForFree: true,
        inLanguage: "en-US",
        isPartOf: { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: `${site.url}/` },
        publisher: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: `${site.url}/` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Tools", item: `${site.url}/tools` },
          { "@type": "ListItem", position: 3, name, item: url },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** schema.org for a guide: the Article (with the rules edition it was
    checked against) and its breadcrumb (ZeroPoint › Guides › the guide, or
    ZeroPoint › Drills › the drill for /drills/*, as the page shows it). */
export function ArticleJsonLd({ path, headline, description, published, updated, image, about }: { path: string; headline: string; description: string; published: string; updated: string; image?: string; about?: string }) {
  const url = `${site.url}${path}`;
  const org = { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: `${site.url}/`, logo: `${site.url}/icon.png` };
  const section = path.startsWith("/drills/") ? { name: "Drills", path: "/drills" } : { name: "Guides", path: "/guides" };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline,
        description,
        url,
        mainEntityOfPage: url,
        datePublished: published,
        dateModified: updated,
        ...(image ? { image: `${site.url}${image}` } : {}),
        ...(about ? { about: { "@type": "Thing", name: about } } : {}),
        inLanguage: "en-US",
        author: org,
        publisher: org,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: section.name, item: `${site.url}${section.path}` },
          { "@type": "ListItem", position: 3, name: headline, item: url },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** schema.org ItemList for a hub page (the tools or the guides). */
export function ItemListJsonLd({ path, name, items }: { path: string; name: string; items: { name: string; path: string; description?: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    url: `${site.url}${path}`,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: `${site.url}${it.path}`, ...(it.description ? { description: it.description } : {}) })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getAppHref } from "@/content/site";
import styles from "@/components/guides/guides.module.css";
import Image from "next/image";
import { ItemListJsonLd } from "@/components/seo/app-json-ld";
import { guideArt } from "@/content/guide-art";
import { guides, guidesHub } from "@/content/guides";

export const metadata: Metadata = {
  title: guidesHub.title,
  description: guidesHub.description,
  alternates: { canonical: "/guides" },
  openGraph: { title: guidesHub.title, description: guidesHub.description, url: "/guides" },
};

export default function GuidesHub() {
  return (
    <>
      <SiteHeader ctaHref={getAppHref("guides")} />
      <main id="main">
        <div className={`wrap ${styles.page}`}>
          <header className={styles.head}>
            <div className={styles.hubIntro}>
              <p className="eyebrow">Guides</p>
              <h1>{guidesHub.h1}</h1>
              <p className="lede">{guidesHub.lede}</p>
            </div>
            <div className={styles.art}>
              <Image src={guideArt["guides-hub"].src} alt={guideArt["guides-hub"].alt} sizes="(min-width: 960px) 34vw, 80vw" priority />
            </div>
          </header>
          <ul className={styles.hub}>
            {guides.map((g) => (
              <li key={g.slug}>
                <a href={`/guides/${g.slug}`}>
                  <small>{g.eyebrow}</small>
                  <h2>{g.h1}</h2>
                  <span>{g.card}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className={styles.disclaimer}>Free calculators: <a href="/tools">hit factor, power factor and classification</a>. <a href="/drills">Pistol drills</a> with par times. Not affiliated with USPSA, IDPA, SCSA or PractiScore.</p>
        </div>
      </main>
      <SiteFooter />
      <ItemListJsonLd path="/guides" name={guidesHub.title} items={guides.map((g) => ({ name: g.h1, path: `/guides/${g.slug}`, description: g.card }))} />
    </>
  );
}

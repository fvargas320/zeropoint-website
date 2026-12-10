import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ClosingCta } from "@/components/sections/closing-cta";
import { guides } from "@/content/guides";
import styles from "@/components/pages/guide-page.module.css";

export const metadata: Metadata = {
  title: "Shooting guides: USPSA, IDPA and range logs",
  description: "Plain answers for shooters: USPSA hit factor and classification, IDPA scoring, getting results out of PractiScore, and what to write in a shooting log.",
  alternates: { canonical: "/guides" },
  openGraph: { title: "Shooting guides from ZeroPoint", url: "/guides" },
};

export default function GuidesIndex() {
  return (
    <>
      <SiteHeader ctaHref="#download" />
      <main id="main">
        <div className={`wrap ${styles.page}`}>
          <header className={styles.header}>
            <p className="eyebrow">Guides</p>
            <h1>Plain answers for shooters.</h1>
            <p className={styles.answer}>Scoring, classification, match results and range logs, explained with real numbers.</p>
          </header>
          <div className={styles.related}>
            <ul>
              {guides.map((g) => (
                <li key={g.slug}>
                  <a href={`/guides/${g.slug}`}><b>{g.h1}</b><span>{g.description}</span></a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ClosingCta campaign="guides" />
      </main>
      <SiteFooter />
    </>
  );
}

import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import styles from "@/components/tools/tools.module.css";
import { tools, toolsHub } from "@/content/tools";

export const metadata: Metadata = {
  title: toolsHub.title,
  description: toolsHub.description,
  alternates: { canonical: "/tools" },
  openGraph: { title: toolsHub.title, description: toolsHub.description, url: "/tools" },
};

export default function ToolsHub() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className={`wrap ${styles.page}`}>
          <div className={styles.intro}>
            <p className="eyebrow">Tools</p>
            <h1>{toolsHub.h1}</h1>
            <p className="lede">{toolsHub.lede}</p>
          </div>
          <ul className={styles.hub}>
            {tools.map((t) => (
              <li key={t.slug}>
                <a href={`/tools/${t.slug}`}>
                  <small>{t.sport.toUpperCase()}</small>
                  <h2>{t.h1}</h2>
                  <span>{t.card}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

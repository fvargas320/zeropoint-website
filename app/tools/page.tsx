import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getAppHref } from "@/content/site";
import styles from "@/components/tools/tools.module.css";
import { ItemListJsonLd } from "@/components/seo/app-json-ld";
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
      <SiteHeader ctaHref={getAppHref("tools")} />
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
                  <small>{t.sport === "all" ? "USPSA · IDPA" : t.sport === "safety" ? "New gun owners" : t.sport.toUpperCase()}</small>
                  <h2>{t.h1}</h2>
                  <span>{t.card}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
      <ItemListJsonLd path="/tools" name={toolsHub.title} items={tools.map((t) => ({ name: t.h1, path: `/tools/${t.slug}`, description: t.card }))} />
    </>
  );
}

import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import { Children } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { LazyImage } from "@/components/media/lazy-image";
import { FaqList } from "@/components/sections/faq-list";
import { ArticleJsonLd, FaqJsonLd } from "@/components/seo/app-json-ld";
import { AppCard } from "@/components/sections/app-card/app-card";
import { HandoffCard } from "@/components/sections/handoff-card/handoff-card";
import { guideCards } from "@/content/app-cards";
import { guideArt, guideFigures } from "@/content/guide-art";
import { allGuides, guidePath, type Guide } from "@/content/guides";
import { appStorePpids, getAppHref } from "@/content/site";
import { AfterDownload } from "./after-download";
import { QrInstall } from "@/components/ui/qr-install";
import { StoreButtons } from "@/components/ui/store-buttons";
import styles from "./guides.module.css";

export function guideMetadata(guide: Guide): Metadata {
  const path = guidePath(guide);
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: path },
    openGraph: { type: "article", title: guide.title, description: guide.description, url: path, publishedTime: guide.published, modifiedTime: guide.updated },
  };
}

const dateLabel = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

/** A guide: the answer in one sentence, three quick facts, one printable and
    one calculator, the body (tables and steps first), one hand-off to the
    app, the sources, then the FAQ. */
export function GuidePage({ guide, hero, children }: { guide: Guide; /** Beside the title when the page has no photo: its diagram or tool. */ hero?: React.ReactNode; children: React.ReactNode }) {
  const art = guideArt[guide.art ?? guide.slug];
  const path = guidePath(guide);
  const drill = guide.section === "drills";
  // Store links carry the page as their campaign (App Store ct, Play referrer)
  // and open the page's custom product page, if it has one.
  const store = {
    campaign: drill ? (guide.slug ? `drill-${guide.slug}` : "drills") : `guide-${guide.slug}`,
    medium: drill ? "drill" : "guide",
    ppid: guide.productPage && appStorePpids[guide.productPage],
  };
  const related = (guide.related ?? []).map((s) => allGuides.find((g) => (g.art ?? g.slug) === s)).filter((g): g is Guide => Boolean(g));
  return (
    <>
      <SiteHeader ctaHref={getAppHref(store.campaign, store.ppid)} />
      <main id="main">
        <article className={`wrap ${styles.page}`}>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            {drill && guide.slug ? <a href="/drills">Drills</a> : <a href="/guides">Guides</a>}<span aria-hidden="true">/</span><span>{guide.crumb}</span>
          </nav>
          <header className={styles.head}>
            <div className={styles.intro}>
              <p className="eyebrow">{guide.eyebrow}</p>
              <h1>{guide.h1}</h1>
              <p className={styles.answer}>{guide.answer}</p>
              <ul className={styles.points}>{guide.points.map((p) => <li key={p}>{p}</li>)}</ul>
              {(guide.tool || guide.download) && (
                <div className={styles.actions}>
                  {guide.download && (
                    <a className={styles.download} href={guide.download.href} download>
                      <DownloadIcon /> {guide.download.label}
                    </a>
                  )}
                  {guide.tool && <a className={styles.toolLink} href={guide.tool.href}>{guide.tool.label} →</a>}
                </div>
              )}
            </div>
            {hero && <div className={styles.hero}>{hero}</div>}
            {art && !hero && (
              <div className={styles.art}>
                <Image src={art.src} alt={art.alt} sizes="(min-width: 960px) 34vw, 80vw" priority />
              </div>
            )}
          </header>
          <div className={styles.body}>{withCard(children, guide.section === "drills" ? `drills/${guide.slug || "hub"}` : guide.slug, store)}</div>
          <HandoffCard content={guide.handoff} placement={`${drill ? "drill" : "guide"}_${guide.slug || "hub"}`} track="guide_handoff" {...store} />
          {related.length > 0 && (
            <nav className={styles.more} aria-label={drill ? "More drills" : "More guides"}>
              {related.map((g) => <a key={guidePath(g)} href={guidePath(g)}>{g.crumb}</a>)}
              <a href="/tools">Free calculators</a>
            </nav>
          )}
          <p className={styles.rules}>
            {guide.disclaimer ? "Sources:" : drill ? "Sources as of" : "Rules as of"} {guide.rules}. Updated <time dateTime={guide.updated}>{dateLabel(guide.updated)}</time>.
          </p>
          <p className={styles.disclaimer}>{guide.disclaimer ?? (drill ? "Not affiliated with USPSA, IDPA, SCSA or PractiScore. Follow your range's rules." : "Not affiliated with USPSA, IDPA, SCSA or PractiScore. Always check the current rulebook before a match.")}</p>
        </article>
        <FaqList items={guide.faq} title="Questions." eyebrow="" />
      </main>
      <AfterDownload>
        <StoreButtons placement="after_download" label="free" ownStore {...store} />
        <QrInstall campaign={store.campaign} ppid={store.ppid} />
      </AfterDownload>
      <SiteFooter />
      <ArticleJsonLd path={path} headline={guide.h1} description={guide.description} published={guide.published} updated={guide.updated} image={(art ?? guideFigures[guide.art ?? guide.slug])?.src.src} about={guide.about} />
      <FaqJsonLd items={guide.faq} />
    </>
  );
}

/** The guide's children with the app card placed after its section. */
function withCard(children: React.ReactNode, slug: string, store: { campaign: string; medium: string; ppid?: string }) {
  const card = guideCards[slug];
  if (!card) return children;
  const list = Children.toArray(children);
  const at = Math.min(card.after + 1, list.length);
  list.splice(at, 0, <AppCard key="app-card" content={card} placement="guide_card" section="guide_card" {...store} />);
  return list;
}

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" />
    </svg>
  );
}

/** A section with a question heading, for the guide body. Write an <ol> as
    steps: each item opens with a short <b> title, then one line. */
export function GuideSection({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className={styles.section} data-track-view={`guide:${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/** A plain data table. Four columns and up scroll sideways on a phone; pass
    `fit` when the cells are short enough to fit. */
export function GuideTable({ caption, head, rows, note, fit }: { caption: string; head: string[]; rows: React.ReactNode[][]; note?: React.ReactNode; fit?: boolean }) {
  return (
    <figure className={styles.tableWrap}>
      <table className={styles.table} data-wide={head.length > 4 || undefined} data-cols={fit ? undefined : head.length}>
        <caption>{caption}</caption>
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}</tr>
          ))}
        </tbody>
      </table>
      {note && <figcaption>{note}</figcaption>}
    </figure>
  );
}

/** A tall infographic in the guide body: full body width up to about 560px,
    centred, with a one-line caption. The page repeats its text in HTML. */
export function GuideFigure({ src, alt, caption }: { src: StaticImageData; alt: string; caption: string }) {
  return (
    <figure className={styles.figure}>
      <LazyImage src={src} alt={alt} sizes="(min-width: 640px) 560px, calc(100vw - 40px)" frameClassName={styles.figureFrame} className={styles.figureImage} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/** A target drawing on a white card, for the hero slot. */
export function HeroDiagram({ svg }: { svg: string }) {
  return <div className={styles.heroDiagram} dangerouslySetInnerHTML={{ __html: svg }} />;
}

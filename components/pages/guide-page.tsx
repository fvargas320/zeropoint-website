import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ClosingCta } from "@/components/sections/closing-cta";
import { FaqJsonLd, GuideJsonLd } from "@/components/seo/app-json-ld";
import { guideBySlug, type Guide } from "@/content/guides";
import styles from "./guide-page.module.css";

export function guideMetadata(guide: Guide): Metadata {
  const path = `/guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: path },
    openGraph: { type: "article", title: guide.title, description: guide.description, url: path, modifiedTime: guide.updated },
  };
}

const dateLabel = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

/** A guide: the answer up top, a question per section, the FAQ, then what
    the app does with it and the download band. */
export function GuidePage({ guide }: { guide: Guide }) {
  const related = guide.related.map(guideBySlug).filter((g): g is Guide => !!g);
  return (
    <>
      <SiteHeader ctaHref="#download" />
      <main id="main">
        <article className={`wrap ${styles.page}`}>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <a href="/guides">Guides</a> <span aria-hidden="true">/</span> <span>{guide.eyebrow}</span>
          </nav>
          <header className={styles.header}>
            <p className="eyebrow">{guide.eyebrow}</p>
            <h1>{guide.h1}</h1>
            <p className={styles.answer}>{guide.lede}</p>
            <p className={styles.updated}>Updated <time dateTime={guide.updated}>{dateLabel(guide.updated)}</time></p>
          </header>

          <nav className={styles.toc} aria-label="On this page">
            <ul>
              {guide.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.h2}</a></li>)}
            </ul>
          </nav>

          <div className={styles.prose}>
            {guide.sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`}>{s.h2}</h2>
                {s.body}
              </section>
            ))}

            <section aria-labelledby="questions-h">
              <h2 id="questions-h">Questions</h2>
              {guide.faq.map((f) => (
                <div key={f.q} className={styles.qa}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </section>
          </div>

          <a className={styles.next} href={guide.next.href}>{guide.next.label} <span aria-hidden="true">→</span></a>

          {related.length > 0 && (
            <aside className={styles.related} aria-labelledby="related-h">
              <h2 id="related-h">Keep reading</h2>
              <ul>
                {related.map((g) => (
                  <li key={g.slug}>
                    <a href={`/guides/${g.slug}`}><b>{g.h1}</b><span>{g.description}</span></a>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </article>
        <ClosingCta campaign="guides" />
      </main>
      <SiteFooter />
      <GuideJsonLd path={`/guides/${guide.slug}`} title={guide.title} description={guide.description} updated={guide.updated} crumb={guide.eyebrow} />
      <FaqJsonLd items={guide.faq} />
    </>
  );
}

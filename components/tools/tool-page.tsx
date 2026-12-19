import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FaqList } from "@/components/sections/faq-list";
import { FaqJsonLd, ToolJsonLd } from "@/components/seo/app-json-ld";
import { AppCard } from "@/components/sections/app-card/app-card";
import { HandoffCard } from "@/components/sections/handoff-card/handoff-card";
import { toolCards } from "@/content/app-cards";
import { appStorePpids, getAppHref } from "@/content/site";
import { tools, type Tool } from "@/content/tools";
import styles from "./tools.module.css";

export function toolMetadata(tool: Tool): Metadata {
  const path = `/tools/${tool.slug}`;
  return {
    title: tool.title,
    description: tool.description,
    alternates: { canonical: path },
    openGraph: { title: tool.title, description: tool.description, url: path },
  };
}

const sportPage: Record<Tool["sport"], { href: string; label: string }> = {
  uspsa: { href: "/uspsa", label: "ZeroPoint for USPSA" },
  idpa: { href: "/idpa", label: "ZeroPoint for IDPA" },
  scsa: { href: "/guides/steel-challenge", label: "Steel Challenge guide" },
  all: { href: "/guides", label: "Guides for match shooters" },
  safety: { href: "/shooting-log-app", label: "The shooting log app" },
};

/** What a tool's store links carry: the tool as their campaign and its custom
    product page: IDPA for IDPA tools, Competition for the other match tools,
    and the default page for new gun owners. */
export const toolStore = (tool: Tool) => ({
  campaign: `tool-${tool.slug}`,
  medium: "tool",
  ppid: tool.sport === "safety" ? undefined : appStorePpids[tool.sport === "idpa" ? "idpa" : "competition"],
});

/** A free calculator: the tool first, a short explainer beside it, a
    worked example, an optional reference table, one hand-off to the app, then the FAQ. */
export function ToolPage({ tool, children, table }: { tool: Tool; children: React.ReactNode; table?: React.ReactNode }) {
  const others = tools.filter((t) => t.slug !== tool.slug);
  const store = toolStore(tool);
  return (
    <>
      <SiteHeader ctaHref={getAppHref(store.campaign, store.ppid)} />
      <main id="main">
        <div className={`wrap ${styles.page}`}>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <a href="/tools">Tools</a><span aria-hidden="true">/</span><span>{tool.h1}</span>
          </nav>
          <div className={styles.intro}>
            <p className="eyebrow">{tool.eyebrow}</p>
            <h1>{tool.h1}</h1>
            <p className="lede">{tool.lede}</p>
          </div>
          <div className={styles.layout}>
            <div data-tool={tool.slug} className={styles.toolCol}>
              {children}
              {toolCards[tool.slug] && (
                <div className={styles.resultCard}>
                  <AppCard content={toolCards[tool.slug]} placement="tool_result_card" section="tool_result_card" {...store} />
                </div>
              )}
            </div>
            <div className={styles.explain}>
              {tool.explain.map((e) => (
                <section key={e.q}>
                  <h2>{e.q}</h2>
                  <p>{e.a}</p>
                </section>
              ))}
            </div>
          </div>
          {tool.example && (
            <section className={styles.example} aria-labelledby="worked-example">
              <h2 id="worked-example">{tool.example.title}</h2>
              <ol>{tool.example.steps.map((step) => <li key={step}>{step}</li>)}</ol>
              <p><strong>{tool.example.result}</strong></p>
            </section>
          )}
          {table}
          <HandoffCard content={tool.handoff} placement={`tool_${tool.slug}`} track="tool_handoff" {...store} />
          <nav className={styles.more} aria-label="More tools">
            {others.map((t) => <a key={t.slug} href={`/tools/${t.slug}`}>{t.h1}</a>)}
            {tool.guide && <a href={tool.guide.href}>{tool.guide.label}</a>}
            <a href={sportPage[tool.sport].href}>{sportPage[tool.sport].label}</a>
          </nav>
        </div>
        <FaqList items={tool.faq} title="Good to know." eyebrow="" />
      </main>
      <SiteFooter />
      <ToolJsonLd path={`/tools/${tool.slug}`} name={tool.h1} description={tool.description} />
      <FaqJsonLd items={[...tool.explain.map((e) => ({ q: e.q, a: e.a })), ...tool.faq]} />
    </>
  );
}

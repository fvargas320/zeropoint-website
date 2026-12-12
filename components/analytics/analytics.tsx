"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { capture, storeTags, WEB_APP_HOST, withCampaign, withWebAppSource } from "@/lib/analytics";

/**
 * Cookieless events to PostHog (lib/analytics.ts):
 * - $pageview on every route change and $pageleave when the page is left
 *   (with how long it was open and how far it was scrolled), which is what
 *   PostHog's Web analytics needs for bounce rate and time on page;
 * - scroll_depth at 25, 50, 75 and 100 % of the page, once each;
 * - section_view the first time a [data-track-view] block reaches the middle
 *   of the screen, so a funnel shows how far down a page visitors get;
 * - tool_used the first time someone types in a calculator ([data-tool]);
 * - store_click, web_app_click, printable_download, and link_click for every
 *   other link (where it was: header, menu, footer, body), so drop-off and
 *   next steps show up page by page.
 */
export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    capture("$pageview");
    const start = Date.now();
    let maxDepth = 0;
    const marks = new Set<number>();
    const onScroll = () => {
      const doc = document.documentElement;
      const depth = Math.min(100, Math.round(((window.scrollY + window.innerHeight) / doc.scrollHeight) * 100));
      maxDepth = Math.max(maxDepth, depth);
      for (const m of [25, 50, 75, 100]) {
        if (depth >= m && !marks.has(m)) {
          marks.add(m);
          capture("scroll_depth", { depth: m });
        }
      }
    };
    let left = false;
    const leave = () => {
      if (left) return;
      left = true;
      capture("$pageleave", { $pathname: pathname, $current_url: location.origin + pathname, $prev_pageview_pathname: pathname, $prev_pageview_duration: Math.round((Date.now() - start) / 1000), $prev_pageview_max_scroll_percentage: maxDepth / 100 });
    };
    const onHide = () => document.visibilityState === "hidden" && leave();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pagehide", leave);
    document.addEventListener("visibilitychange", onHide);
    const tools = new Set<string>();
    const onInput = (e: Event) => {
      const tool = (e.target as Element | null)?.closest<HTMLElement>("[data-tool]")?.dataset.tool;
      if (!tool || tools.has(tool)) return;
      tools.add(tool);
      capture("tool_used", { tool });
    };
    document.addEventListener("input", onInput, true);
    document.addEventListener("change", onInput, true);
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const section = (e.target as HTMLElement).dataset.trackView!;
          if (!e.isIntersecting || seen.has(section)) continue;
          seen.add(section);
          io.unobserve(e.target);
          capture("section_view", { section });
        }
      },
      { rootMargin: "0px 0px -45% 0px" },
    );
    document.querySelectorAll("[data-track-view]").forEach((el) => io.observe(el));
    return () => {
      leave();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", leave);
      document.removeEventListener("visibilitychange", onHide);
      document.removeEventListener("input", onInput, true);
      document.removeEventListener("change", onInput, true);
    };
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
      if (anchor?.hostname === WEB_APP_HOST) {
        const placement =
          anchor.closest<HTMLElement>("[data-placement]")?.dataset.placement ??
          (anchor.closest("footer") ? "footer" : anchor.closest("header") ? "header" : anchor.closest("section")?.id || "page");
        anchor.href = withWebAppSource(anchor.href);
        capture("web_app_click", { placement, target: anchor.pathname });
        return;
      }
      if (!anchor) return;
      const where =
        anchor.closest<HTMLElement>("[data-placement]")?.dataset.placement ??
        (anchor.closest("[id='mobile-menu']") ? "menu" : anchor.closest("header") ? "header" : anchor.closest("footer") ? "footer" : "body");
      if (anchor.pathname.startsWith("/printables/")) {
        capture("printable_download", { file: anchor.pathname.split("/").pop(), placement: where });
        return;
      }
      const link = anchor.closest<HTMLAnchorElement>("a[data-store]");
      if (!link) {
        const external = anchor.host !== location.host;
        capture("link_click", { placement: where, target: external ? anchor.hostname : anchor.pathname, external, text: anchor.textContent?.trim().slice(0, 60) });
        return;
      }
      const store = link.dataset.store!;
      link.href = withCampaign(link.href, store);
      const placement = link.closest<HTMLElement>("[data-placement]")?.dataset.placement ?? "page";
      capture("store_click", { store, placement, campaign: storeTags(link.href, store).campaign });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}

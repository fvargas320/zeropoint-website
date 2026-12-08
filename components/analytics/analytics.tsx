"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { capture, page, utm, WEB_APP_HOST, withCampaign, withWebAppSource } from "@/lib/analytics";

/**
 * Page views on every route change, web_app_click for any link to the web
 * app (its source is added to the URL at tap time), store_click for any link marked
 * data-store (the campaign is added to the store URL at tap time), and
 * section_view the first time a [data-track-view] block reaches the middle
 * of the screen (tall blocks count too),
 * so a funnel can show how far down a page visitors get.
 */
export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    capture("$pageview");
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
    return () => io.disconnect();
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
      const link = anchor?.closest<HTMLAnchorElement>("a[data-store]");
      if (!link) return;
      const store = link.dataset.store!;
      link.href = withCampaign(link.href, store);
      const placement = link.closest<HTMLElement>("[data-placement]")?.dataset.placement ?? "page";
      capture("store_click", { store, placement, campaign: utm().utm_campaign || page() });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}

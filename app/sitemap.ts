import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { drills } from "@/content/drills";
import { guidePath, guides } from "@/content/guides";
import { tools } from "@/content/tools";

// Every indexable page, with the date its content last changed. Bump the
// date when a page's copy or facts change; leave it when only styling does.
const pages: [path: string, updated: string, priority: number][] = [
  ["/", "2026-12-10", 1],
  ["/idpa", "2026-12-07", 0.8],
  ["/uspsa", "2026-12-10", 0.8],
  ["/tools", "2026-12-10", 0.7],
  ...tools.map((t): [string, string, number] => [`/tools/${t.slug}`, t.updated ?? "2026-12-07", 0.7]),
  ["/guides", "2026-12-10", 0.7],
  ...guides.map((g): [string, string, number] => [`/guides/${g.slug}`, g.updated, 0.7]),
  ["/drills", "2026-12-10", 0.7],
  ...drills.map((g): [string, string, number] => [guidePath(g), g.updated, 0.7]),
  ["/shooting-log-app", "2026-12-10", 0.6],
  ["/ammo-inventory-app", "2026-12-07", 0.6],
  ["/get", "2026-12-10", 0.5],
  ["/support", "2026-12-10", 0.4],
  ["/privacy", "2026-12-07", 0.3],
  ["/terms", "2026-10-26", 0.3],
  ["/your-data", "2026-10-26", 0.3],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(([p, updated, priority]) => ({ url: `${site.url}${p}`, lastModified: updated, changeFrequency: "monthly", priority }));
}

import type { MetadataRoute } from "next";
import { guides } from "@/content/guides";
import { site } from "@/content/site";

const pages = ["", "/get", "/shooting-log-app", "/ammo-inventory-app", "/uspsa", "/idpa", "/guides", "/support", "/privacy", "/terms", "/your-data"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.6 })),
    ...guides.map((g) => ({ url: `${site.url}/guides/${g.slug}`, lastModified: g.updated, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}

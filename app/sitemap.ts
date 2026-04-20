import type { MetadataRoute } from "next";
import { href, type RouteKey } from "@/lib/paths";
import { absoluteUrl } from "@/lib/site";

const ROUTE_KEYS: RouteKey[] = [
  "home",
  "solutions",
  "markets",
  "clients",
  "group",
  "contact",
  "insights",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const key of ROUTE_KEYS) {
    const ptUrl = absoluteUrl(href("pt-br", key));
    const esUrl = absoluteUrl(href("es-cl", key));
    const enUrl = absoluteUrl(href("en", key));
    const isHome = key === "home";

    const languages = {
      "pt-BR": ptUrl,
      "es-CL": esUrl,
      en: enUrl,
      "x-default": ptUrl,
    };

    for (const url of [ptUrl, esUrl, enUrl]) {
      entries.push({
        url,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: isHome ? 1 : 0.85,
        alternates: { languages },
      });
    }
  }

  return entries;
}

import type { Locale } from "@/lib/i18n";
import { href, type RouteKey } from "@/lib/paths";
import { alternatesForRoute } from "@/lib/seo-alternates";
import { absoluteUrl } from "@/lib/site";
import type { Metadata } from "next";

/** Open Graph `locale` — formato usado pelo Next/metadata. */
const ogLocale: Record<Locale, string> = {
  "pt-br": "pt_BR",
  "es-cl": "es_CL",
  en: "en_US",
};

function ogAlternateLocales(locale: Locale): string[] {
  const all: Locale[] = ["pt-br", "es-cl", "en"];
  return all.filter((l) => l !== locale).map((l) => ogLocale[l]);
}

/** Metadata por página com alternates tri-lingue, canonical e Open Graph localizado. */
export function buildPageMetadata(input: {
  locale: Locale;
  routeKey: RouteKey;
  title: string;
  description: string;
  ogTitle: string;
}): Metadata {
  const path = href(input.locale, input.routeKey);
  return {
    title: input.title,
    description: input.description,
    alternates: alternatesForRoute(input.locale, input.routeKey),
    openGraph: {
      title: input.ogTitle,
      description: input.description,
      url: absoluteUrl(path),
      type: "website",
      locale: ogLocale[input.locale],
      alternateLocale: ogAlternateLocales(input.locale),
    },
  };
}

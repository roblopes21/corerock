import type { Locale } from "@/lib/i18n";
import { href, type RouteKey } from "@/lib/paths";
import { absoluteUrl } from "@/lib/site";

/** Alternates + canonical para metadata Next (hreflang tri + x-default). */
export function alternatesForRoute(currentLocale: Locale, routeKey: RouteKey) {
  const canonical = absoluteUrl(href(currentLocale, routeKey));
  return {
    canonical,
    languages: {
      "pt-BR": absoluteUrl(href("pt-br", routeKey)),
      "es-CL": absoluteUrl(href("es-cl", routeKey)),
      en: absoluteUrl(href("en", routeKey)),
      "x-default": absoluteUrl(href("pt-br", routeKey)),
    },
  };
}

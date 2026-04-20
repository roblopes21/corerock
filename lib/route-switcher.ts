import { defaultLocale, isLocale, type Locale } from "@/lib/i18n";
import type { RouteKey } from "@/lib/paths";
import { href, segment } from "@/lib/paths";

const ROUTE_KEYS: RouteKey[] = [
  "home",
  "solutions",
  "markets",
  "clients",
  "group",
  "contact",
  "insights",
];

/**
 * Interpreta pathname (ex.: `/pt-br/solucoes`) para locale + página lógica.
 * Usado pelo seletor de idioma para manter equivalência entre PT / ES / EN.
 */
export function parseRoute(pathname: string | null): { locale: Locale; key: RouteKey } {
  if (!pathname) return { locale: defaultLocale, key: "home" };
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return { locale: defaultLocale, key: "home" };

  const first = parts[0];
  if (!isLocale(first)) return { locale: defaultLocale, key: "home" };

  const locale = first;
  if (parts.length === 1) return { locale, key: "home" };

  const seg = parts[1];
  for (const key of ROUTE_KEYS) {
    if (key === "home") continue;
    if (segment(locale, key) === seg) return { locale, key };
  }

  return { locale, key: "home" };
}

export function equivalentHref(targetLocale: Locale, pathname: string | null): string {
  const { key } = parseRoute(pathname);
  return href(targetLocale, key);
}

import type { Locale } from "./i18n";

/** Slugs per locale for shared route keys */
export type RouteKey =
  | "home"
  | "solutions"
  | "markets"
  | "clients"
  | "group"
  | "contact"
  | "insights";

const pt: Record<RouteKey, string> = {
  home: "",
  solutions: "solucoes",
  markets: "mercados",
  clients: "clientes",
  group: "grupo-petrec",
  contact: "contato",
  insights: "insights",
};

const es: Record<RouteKey, string> = {
  home: "",
  solutions: "soluciones",
  markets: "mercados",
  clients: "clientes",
  group: "grupo-petrec",
  contact: "contacto",
  insights: "insights",
};

const en: Record<RouteKey, string> = {
  home: "",
  solutions: "solutions",
  markets: "markets",
  clients: "clients",
  group: "petrec-group",
  contact: "contact",
  insights: "insights",
};

const byLocale: Record<Locale, Record<RouteKey, string>> = {
  "pt-br": pt,
  "es-cl": es,
  en,
};

export function segment(locale: Locale, key: RouteKey): string {
  return byLocale[locale][key];
}

export function href(locale: Locale, key: RouteKey): string {
  const base = `/${locale}`;
  const seg = segment(locale, key);
  if (!seg) return base;
  return `${base}/${seg}`;
}

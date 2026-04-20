export const locales = ["pt-br", "es-cl", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt-br";

export const localeToHreflang: Record<Locale, string> = {
  "pt-br": "pt-BR",
  "es-cl": "es-CL",
  en: "en",
};

export function isLocale(s: string): s is Locale {
  return locales.includes(s as Locale);
}

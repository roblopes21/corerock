import { navEsCl } from "@/content/es-cl/nav";
import { navEn } from "@/content/en/nav";
import { navPtBr } from "@/content/pt-br/nav";
import type { NavConfig } from "@/components/site/Navbar";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";

export function getNav(locale: Locale): NavConfig {
  const base =
    locale === "pt-br" ? navPtBr : locale === "es-cl" ? navEsCl : navEn;
  return {
    items: [...base.items],
    cta: base.cta,
    ctaHref: href(locale, "contact"),
  };
}

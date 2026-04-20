import type { Locale } from "@/lib/i18n";

export type NavItem = { label: string; href: string };

export type SiteCopy = {
  locale: Locale;
  nav: {
    items: NavItem[];
    cta: string;
  };
  footer: {
    tagline: string;
    colNav: string;
    colContact: string;
    rights: string;
  };
};

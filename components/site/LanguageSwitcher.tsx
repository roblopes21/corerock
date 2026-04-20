"use client";

import { localeToHreflang, locales, type Locale } from "@/lib/i18n";
import { equivalentHref } from "@/lib/route-switcher";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const SHORT: Record<Locale, string> = {
  "pt-br": "PT",
  "es-cl": "ES",
  en: "EN",
};

export function LanguageSwitcher({
  currentLocale,
  className,
  onNavigate,
}: {
  currentLocale: Locale;
  className?: string;
  /** Ex.: fechar menu mobile após trocar idioma */
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[color:rgba(20,20,22,0.85)] p-0.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
        className,
      )}
      role="navigation"
      aria-label="Idioma"
    >
      {locales.map((loc) => {
        const target = equivalentHref(loc, pathname);
        const active = loc === currentLocale;
        return (
          <Link
            key={loc}
            href={target}
            hrefLang={localeToHreflang[loc]}
            onClick={() => onNavigate?.()}
            className={cn(
              "min-w-[2rem] rounded-full px-2 py-1 text-center text-[11px] font-semibold uppercase tracking-[0.06em] transition-[color,background,box-shadow,transform] duration-200",
              active
                ? "bg-[image:var(--gold-gradient)] text-[#0b0b0c] shadow-[0_6px_20px_rgba(0,0,0,0.35)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]",
            )}
            aria-current={active ? "true" : undefined}
          >
            {SHORT[loc]}
          </Link>
        );
      })}
    </div>
  );
}

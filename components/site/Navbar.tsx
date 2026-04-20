"use client";

import { BrandLogo } from "@/components/site/BrandLogo";
import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export type NavConfig = {
  items: { label: string; href: string }[];
  cta: string;
  ctaHref: string;
};

export function Navbar({
  locale,
  nav,
}: {
  locale: Locale;
  nav: NavConfig;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[100] border-b border-[var(--border-subtle)] bg-[color:rgba(11,11,12,0.72)] backdrop-blur-xl transition-[background,border-color] duration-300">
      <div className="mx-auto flex h-[76px] w-[min(1200px,calc(100%-48px))] max-w-[1200px] items-center justify-between gap-6">
        <BrandLogo
          href={`/${locale}`}
          variant="on-dark"
          priority
        />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {nav.items.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative text-[13px] font-medium tracking-wide text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]",
                  active && "text-[var(--text-primary)]",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute -bottom-2 left-0 right-0 h-px origin-left scale-x-0 bg-[image:var(--gold-gradient)] transition-transform duration-300",
                    active && "scale-x-100",
                  )}
                />
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher
            currentLocale={locale}
            className="hidden md:inline-flex"
            onNavigate={() => setOpen(false)}
          />
          <Button href={nav.ctaHref} variant="primary" className="hidden px-5 py-2.5 text-[13px] sm:inline-flex md:inline-flex">
            {nav.cta}
          </Button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-btn)] border border-[var(--border-strong)] text-[var(--text-primary)] md:hidden"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="text-lg leading-none">{open ? "×" : "≡"}</span>
          </button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] md:hidden">
          <nav className="mx-auto flex w-[min(1200px,calc(100%-48px))] max-w-[1200px] flex-col gap-1 py-4">
            <div className="pb-3">
              <LanguageSwitcher currentLocale={locale} onNavigate={() => setOpen(false)} />
            </div>
            {nav.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={nav.ctaHref}
              className="mt-2 py-3 text-sm font-semibold text-[var(--gold-light)]"
              onClick={() => setOpen(false)}
            >
              {nav.cta}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

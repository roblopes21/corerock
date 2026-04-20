import { BrandLogo } from "@/components/site/BrandLogo";
import { Container } from "@/components/ui/Container";
import { getNav } from "@/lib/navigation";
import type { Locale } from "@/lib/i18n";
import { getFooterCopy } from "@/lib/locale-ui";
import Link from "next/link";

export function Footer({ locale }: { locale: Locale }) {
  const nav = getNav(locale);
  const year = new Date().getFullYear();
  const f = getFooterCopy(locale);

  return (
    <footer className="relative z-10 border-t border-[var(--border-subtle)] bg-[#070708]">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <BrandLogo
              href={`/${locale}`}
              variant="on-dark"
              className="h-10 w-auto md:h-11"
              width={260}
              height={68}
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-muted)]">
              {f.tagline}
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
              © {year} CoreRock
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
              {f.navCol}
            </p>
            <ul className="mt-4 space-y-2">
              {nav.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
              {f.contactCol}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <a href="mailto:contato@corerock.com.br" className="hover:text-[var(--text-primary)]">
                  contato@corerock.com.br
                </a>
              </li>
              <li>
                <Link href={nav.ctaHref} className="hover:text-[var(--text-primary)]">
                  {nav.cta}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}

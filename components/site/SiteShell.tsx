import { FloatingDock } from "@/components/site/FloatingDock";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { getNav } from "@/lib/navigation";
import { organizationJsonLd, websiteJsonLd } from "@/lib/schema";
import type { Locale } from "@/lib/i18n";
import type { ReactNode } from "react";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function SiteShell({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const nav = getNav(locale);

  return (
    <div className="grain flex min-h-screen flex-col">
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={websiteJsonLd(locale)} />
      <Navbar locale={locale} nav={nav} />
      <main className="relative z-10 flex-1">{children}</main>
      <Footer locale={locale} />
      <FloatingDock locale={locale} />
    </div>
  );
}

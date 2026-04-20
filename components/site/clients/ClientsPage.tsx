import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { InnerHero } from "@/components/site/inner/InnerHero";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { clientsPageEn } from "@/content/en/clients";
import { clientsPageEsCl } from "@/content/es-cl/clients";
import { clientsPagePtBr } from "@/content/pt-br/clients";
import type { Locale } from "@/lib/i18n";
import { getClientsLabels } from "@/lib/locale-ui";
import { href } from "@/lib/paths";
import { webPageJsonLd } from "@/lib/schema";

const copy = {
  "pt-br": clientsPagePtBr,
  "es-cl": clientsPageEsCl,
  en: clientsPageEn,
};

export function ClientsPage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const labels = getClientsLabels(locale);
  const path = href(locale, "clients");

  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          locale,
          path,
          title: c.hero.title,
          description: c.hero.subtitle,
        })}
      />
      <InnerHero
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        subtitle={c.hero.subtitle}
      />
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-[var(--section-y)]">
        <Container>
          <h2 className="font-[family-name:var(--font-sora)] text-2xl font-semibold text-[var(--text-primary)]">
            {labels.common}
          </h2>
          <ul className="mt-6 space-y-3">
            {c.challenges.map((item) => (
              <Reveal key={item}>
                <li className="flex gap-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[image:var(--gold-gradient)]" />
                  {item}
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      <section className="py-[var(--section-y)]">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {c.fit.map((item) => (
              <Reveal key={item.title}>
                <Card className="p-8">
                  <h3 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {item.text}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12">
            <Button href={href(locale, "contact")} variant="primary">
              {labels.cta}
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

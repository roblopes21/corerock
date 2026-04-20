import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { InnerHero } from "@/components/site/inner/InnerHero";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { marketsPageEn } from "@/content/en/markets";
import { marketsPageEsCl } from "@/content/es-cl/markets";
import { marketsPagePtBr } from "@/content/pt-br/markets";
import type { Locale } from "@/lib/i18n";
import { getMarketsLabels } from "@/lib/locale-ui";
import { href } from "@/lib/paths";
import { webPageJsonLd } from "@/lib/schema";

const copy = {
  "pt-br": marketsPagePtBr,
  "es-cl": marketsPageEsCl,
  en: marketsPageEn,
};

export function MarketsPage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const labels = getMarketsLabels(locale);
  const path = href(locale, "markets");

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
      <section className="py-[var(--section-y)]">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {c.blocks.map((b) => (
              <Reveal key={b.title}>
                <Card className="h-full p-8">
                  <h2 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-[var(--text-primary)]">
                    {b.title}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {b.text}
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

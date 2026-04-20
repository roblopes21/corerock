import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { InnerHero } from "@/components/site/inner/InnerHero";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { insightsPageEn } from "@/content/en/insights";
import { insightsPageEsCl } from "@/content/es-cl/insights";
import { insightsPagePtBr } from "@/content/pt-br/insights";
import type { Locale } from "@/lib/i18n";
import { getInsightsLabels } from "@/lib/locale-ui";
import { href } from "@/lib/paths";
import { webPageJsonLd } from "@/lib/schema";

const copy = {
  "pt-br": insightsPagePtBr,
  "es-cl": insightsPageEsCl,
  en: insightsPageEn,
};

export function InsightsPage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const labels = getInsightsLabels(locale);
  const path = href(locale, "insights");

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
            {c.posts.map((post) => (
              <Reveal key={post.slug}>
                <Card className="h-full p-8 transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-xl">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">
                    {labels.badge}
                  </p>
                  <h2 className="mt-3 font-[family-name:var(--font-sora)] text-xl font-semibold text-[var(--text-primary)]">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {post.excerpt}
                  </p>
                  <p className="mt-5 text-sm font-semibold text-[var(--gold-light)]">
                    {labels.soon}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

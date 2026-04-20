import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { InnerHero } from "@/components/site/inner/InnerHero";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { solutionsPageEn } from "@/content/en/solutions";
import { solutionsPageEsCl } from "@/content/es-cl/solutions";
import { solutionsPagePtBr } from "@/content/pt-br/solutions";
import type { Locale } from "@/lib/i18n";
import { getSolutionsLabels } from "@/lib/locale-ui";
import { href } from "@/lib/paths";
import { serviceJsonLd, webPageJsonLd } from "@/lib/schema";

const copy = {
  "pt-br": solutionsPagePtBr,
  "es-cl": solutionsPageEsCl,
  en: solutionsPageEn,
};

export function SolutionsPage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const labels = getSolutionsLabels(locale);
  const path = href(locale, "solutions");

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
      <JsonLd
        data={serviceJsonLd({
          locale,
          path,
          name: c.hero.title,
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
          <Reveal>
            <p className="max-w-[820px] text-lg leading-relaxed text-[var(--text-secondary)]">
              {c.intro}
            </p>
          </Reveal>

          <div className="mt-14 space-y-10">
            {c.solutions.map((s) => (
              <Reveal key={s.title}>
                <Card className="p-9">
                  <h2 className="font-[family-name:var(--font-sora)] text-2xl font-semibold text-[var(--text-primary)]">
                    {s.title}
                  </h2>
                  <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                        {labels.colPain}
                      </p>
                      <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                        {s.pain}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                        {labels.colHow}
                      </p>
                      <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                        {s.how}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                        {labels.colValue}
                      </p>
                      <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                        {s.value}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                        {labels.colWhere}
                      </p>
                      <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                        {s.where}
                      </p>
                    </div>
                    <div className="md:col-span-2">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                        {labels.colImpact}
                      </p>
                      <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                        {s.impact}
                      </p>
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-[var(--section-y)]">
        <Container>
          <Reveal>
            <SectionHeading title={labels.benefitsTitle} description={labels.benefitsDesc} />
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {c.benefits.map((b) => (
              <Reveal key={b}>
                <div className="rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--surface-primary)] px-6 py-5 text-[15px] text-[var(--text-secondary)]">
                  {b}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-[var(--section-y)]">
        <Container>
          <Reveal>
            <div className="rounded-[var(--radius-panel)] border border-[var(--border-subtle)] bg-gradient-to-br from-[#141416] to-[#0b0b0c] p-10 md:p-12">
              <h2 className="max-w-[760px] font-[family-name:var(--font-sora)] text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                {c.cta.title}
              </h2>
              <p className="mt-4 max-w-[720px] text-lg leading-relaxed text-[var(--text-secondary)]">
                {c.cta.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href={href(locale, "contact")} variant="primary">
                  {labels.ctaPrimary}
                </Button>
                <Button href={`mailto:contato@corerock.com.br`} variant="secondary">
                  contato@corerock.com.br
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { InnerHero } from "@/components/site/inner/InnerHero";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { groupPageEn } from "@/content/en/group";
import { groupPageEsCl } from "@/content/es-cl/group";
import { groupPagePtBr } from "@/content/pt-br/group";
import type { Locale } from "@/lib/i18n";
import { getGroupLabels } from "@/lib/locale-ui";
import { href } from "@/lib/paths";
import { webPageJsonLd } from "@/lib/schema";

const copy = {
  "pt-br": groupPagePtBr,
  "es-cl": groupPageEsCl,
  en: groupPageEn,
};

export function GroupPage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const labels = getGroupLabels(locale);
  const path = href(locale, "group");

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
          <div className="max-w-[860px] space-y-6 text-lg leading-relaxed text-[var(--text-secondary)]">
            {c.body.map((p, idx) => (
              <Reveal key={idx}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {c.points.map((p) => (
              <Reveal key={p}>
                <Card className="p-7">
                  <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {p}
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

import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/site/ContactForm";
import { InnerHero } from "@/components/site/inner/InnerHero";
import { Container } from "@/components/ui/Container";
import { contactEn } from "@/content/en/contact";
import { contactEsCl } from "@/content/es-cl/contact";
import { contactPtBr } from "@/content/pt-br/contact";
import type { Locale } from "@/lib/i18n";
import { getContactPageLabels } from "@/lib/locale-ui";
import { href } from "@/lib/paths";
import { faqJsonLd, webPageJsonLd } from "@/lib/schema";

const copy = {
  "pt-br": contactPtBr,
  "es-cl": contactEsCl,
  en: contactEn,
};

export function ContactPage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const labels = getContactPageLabels(locale);
  const path = href(locale, "contact");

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
        data={faqJsonLd(
          c.faq.map((item) => ({ question: item.q, answer: item.a })),
        )}
      />
      <InnerHero
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        subtitle={c.hero.subtitle}
      />
      <section className="py-[var(--section-y)]">
        <Container className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <ContactForm locale={locale} />
          </Reveal>
          <div>
            <h2 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-[var(--text-primary)]">
              {labels.faqTitle}
            </h2>
            <div className="mt-6 space-y-6">
              {c.faq.map((item) => (
                <div
                  key={item.q}
                  className="border-b border-[var(--border-subtle)] pb-6 last:border-0"
                >
                  <p className="font-medium text-[var(--text-primary)]">{item.q}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

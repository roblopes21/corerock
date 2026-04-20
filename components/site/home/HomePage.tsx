import { HeroStagger, Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { VideoPlaylistBackground } from "@/components/site/home/VideoPlaylistBackground";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeEsCl } from "@/content/es-cl/home";
import { homeEn } from "@/content/en/home";
import { homePtBr } from "@/content/pt-br/home";
import type { Locale } from "@/lib/i18n";

const copy = {
  "pt-br": homePtBr,
  "es-cl": homeEsCl,
  en: homeEn,
};

const PRE_FOOTER_IMAGE_SRC = "/images/home/pre-footer-mining-cinematic.png";

/**
 * Playlist do hero (ordem fixa; double-buffer + crossfade em `VideoPlaylistBackground`).
 * `?v=` evita cache agressivo do browser para `/videos/*` após trocar ficheiros.
 */
const HERO_VIDEO_PLAYLIST = [
  "/videos/corerock-hero-01.mp4?v=core-hero-1",
  "/videos/corerock-hero-02.mp4?v=core-hero-1",
  "/videos/corerock-hero-03.mp4?v=core-hero-1",
  "/videos/corerock-hero-04.mp4?v=core-hero-1",
] as const;

const fleetModuleCopy = {
  "pt-br": {
    panels: [
      {
        number: "01",
        title: "Integração de dados",
        text: "Conectamos dados geológicos, geofísicos, laboratoriais e operacionais em uma estrutura preparada para contexto, rastreabilidade e leitura técnica.",
        image: "/images/home/fleet-panel-01-core-storage.png",
        imagePosition: "56% center",
      },
      {
        number: "02",
        title: "Transformação digital",
        text: "Estruturamos fluxos técnicos mais consistentes, auditáveis e escaláveis para apoiar decisões com mais velocidade e menos retrabalho.",
        image: "/images/home/fleet-panel-02-core-topview.png",
        imagePosition: "54% center",
      },
      {
        number: "03",
        title: "Inteligência aplicada",
        text: "Unimos geociência, software e operação para transformar informação dispersa em suporte mais confiável para decisões críticas.",
        image: "/images/home/fleet-panel-03-core-elevated.png",
        imagePosition: "58% center",
      },
    ],
    panoramaImage: "/images/home/pre-footer-mining-cinematic.png",
  },
  "es-cl": {
    panels: [
      {
        number: "01",
        title: "Integración de datos",
        text: "Conectamos datos geológicos, geofísicos, de laboratorio y operacionales en una estructura preparada para contexto, trazabilidad y lectura técnica.",
        image: "/images/home/fleet-panel-01-core-storage.png",
        imagePosition: "56% center",
      },
      {
        number: "02",
        title: "Transformación digital",
        text: "Estructuramos flujos técnicos más consistentes, auditables y escalables para apoyar decisiones con más velocidad y menos retrabajo.",
        image: "/images/home/fleet-panel-02-core-topview.png",
        imagePosition: "54% center",
      },
      {
        number: "03",
        title: "Inteligencia aplicada",
        text: "Unimos geociencia, software y operación para transformar información dispersa en un soporte más confiable para decisiones críticas.",
        image: "/images/home/fleet-panel-03-core-elevated.png",
        imagePosition: "58% center",
      },
    ],
    panoramaImage: "/images/home/pre-footer-mining-cinematic.png",
  },
  en: {
    panels: [
      {
        number: "01",
        title: "Data integration",
        text: "We connect geological, geophysical, laboratory and operational data in a structure built for context, traceability and technical reading.",
        image: "/images/home/fleet-panel-01-core-storage.png",
        imagePosition: "56% center",
      },
      {
        number: "02",
        title: "Digital transformation",
        text: "We structure technical workflows that are more consistent, auditable and scalable — supporting faster decisions with less rework.",
        image: "/images/home/fleet-panel-02-core-topview.png",
        imagePosition: "54% center",
      },
      {
        number: "03",
        title: "Applied intelligence",
        text: "We bring together geoscience, software and operations to turn scattered information into more reliable support for critical decisions.",
        image: "/images/home/fleet-panel-03-core-elevated.png",
        imagePosition: "58% center",
      },
    ],
    panoramaImage: "/images/home/pre-footer-mining-cinematic.png",
  },
} as const;

export function HomePage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const fleetModule = fleetModuleCopy[locale];

  return (
    <>
      <section
        className="relative overflow-hidden border-b border-[var(--border-subtle)]"
        data-hero-playlist="corerock-4up"
      >
        <div className="absolute inset-0">
          {/* Mídia: reduz highlights e saturação para a copy ganhar prioridade visual */}
          <div className="absolute inset-0 brightness-[0.79] saturate-[0.88] contrast-[1.05]">
            <VideoPlaylistBackground
              className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-center"
              sources={HERO_VIDEO_PLAYLIST}
              crossfadeMs={760}
            />
          </div>
          {/* ① Overlay global — levemente mais claro que antes, mantém leitura */}
          <div className="absolute inset-0 bg-black/[0.44]" aria-hidden />
          {/* ② Gradiente horizontal — proteção à esquerda / centro-esquerda (copy) */}
          <div
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.5)_34%,rgba(0,0,0,0.2)_58%,rgba(0,0,0,0.05)_82%,transparent_100%)]"
            aria-hidden
          />
          {/* ③ Gradiente de baixo — base + CTAs + bloco de confiança */}
          <div
            className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.62)_0%,rgba(0,0,0,0.22)_38%,transparent_62%)]"
            aria-hidden
          />
          {/* ④ Diagonal (canto inferior-esquerdo) */}
          <div
            className="absolute inset-0 bg-[linear-gradient(to_top_right,rgba(0,0,0,0.48)_0%,transparent_54%)]"
            aria-hidden
          />
          {/* ⑤ Radial na zona do título / parágrafo */}
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_95%_75%_at_14%_38%,rgba(0,0,0,0.34),transparent_62%)]"
            aria-hidden
          />
          {/* ⑥ Vinheta no topo — céu/janelas claras */}
          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.3)_0%,transparent_42%)]"
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(200,135,29,0.06),_transparent_55%)]"
            aria-hidden
          />
        </div>
        <Container className="relative z-10 py-[clamp(5.5rem,12vw,9.5rem)]">
          <HeroStagger className="max-w-[720px]">
            <StaggerItem>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--gold-light)] drop-shadow-[0_1px_12px_rgba(0,0,0,0.65)]">
                {c.hero.eyebrow}
              </p>
            </StaggerItem>
            <StaggerItem>
              <h1 className="mt-5 font-[family-name:var(--font-sora)] text-[clamp(2.35rem,5.2vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)] drop-shadow-[0_2px_36px_rgba(0,0,0,0.55)]">
                {c.hero.title}
              </h1>
            </StaggerItem>
            <StaggerItem>
              <p className="mt-6 max-w-[640px] text-lg leading-relaxed text-[#f0eee8] drop-shadow-[0_1px_20px_rgba(0,0,0,0.45)]">
                {c.hero.body}
              </p>
            </StaggerItem>
            <StaggerItem>
              <div className="mt-9 flex flex-wrap gap-4">
                <Button href={c.hero.primaryCta.href} variant="primary">
                  {c.hero.primaryCta.label}
                </Button>
                <Button
                  href={c.hero.secondaryCta.href}
                  variant="secondary"
                  className="border-white/35 bg-black/35 text-[#faf9f6] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md hover:border-white/50 hover:bg-black/48"
                >
                  {c.hero.secondaryCta.label}
                </Button>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="mt-10 grid gap-3 rounded-[var(--radius-panel)] border border-white/[0.14] bg-[rgba(4,4,6,0.82)] p-6 shadow-[0_12px_48px_rgba(0,0,0,0.45)] backdrop-blur-lg sm:grid-cols-3">
                {c.hero.support.map((line) => (
                  <p
                    key={line}
                    className="text-[13px] font-medium leading-snug text-[rgba(255,255,255,0.92)]"
                  >
                    {line}
                  </p>
                ))}
              </div>
            </StaggerItem>
          </HeroStagger>
        </Container>
      </section>

      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-[var(--section-y)]">
        <Container>
          <Reveal>
            <SectionHeading title={c.trust.title} description={c.trust.body} />
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {c.trust.items.map((item) => (
              <Reveal key={item}>
                <div className="flex gap-4 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--surface-primary)] px-6 py-5">
                  <span
                    className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[image:var(--gold-gradient)]"
                    aria-hidden
                  />
                  <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {item}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-[var(--border-subtle)] bg-[#0a0a0b]">
        <div className="w-full px-4 py-[clamp(3rem,6vw,5rem)] md:px-7 xl:px-12">
          <Stagger className="grid gap-4 md:grid-cols-3 md:gap-5" stagger={0.12}>
            {fleetModule.panels.map((panel) => (
              <StaggerItem key={panel.number}>
                <article className="group relative isolate min-h-[440px] overflow-hidden border border-white/10 bg-black md:min-h-[560px]">
                  <div
                    className="absolute inset-0 scale-[1.01] bg-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    style={{
                      backgroundImage: `url(${panel.image})`,
                      backgroundPosition: panel.imagePosition,
                    }}
                    aria-hidden
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,6,0.28)_0%,rgba(5,5,6,0.76)_58%,rgba(5,5,6,0.93)_100%)]" />

                  <div className="relative flex min-h-[440px] items-end p-7 md:min-h-[560px] md:p-9">
                    <div className="max-w-[320px]">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/55 text-[11px] font-semibold tracking-[0.18em] text-[var(--text-primary)]">
                        {panel.number}
                      </span>
                      <h3 className="mt-5 font-[family-name:var(--font-sora)] text-[1.9rem] font-semibold leading-[1.08] tracking-[-0.015em] text-[var(--text-primary)] md:text-[2rem]">
                        {panel.title}
                      </h3>
                      <p className="mt-4 text-[15px] leading-relaxed text-[#f0ece4]">
                        {panel.text}
                      </p>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="h-3 w-full bg-[image:var(--gold-gradient)]" delay={0.08}>
            <span className="sr-only">Barra de destaque</span>
          </Reveal>
        </div>
        <Reveal
          className="h-[44vw] min-h-[300px] w-full max-h-[640px] border-t border-white/10 bg-cover bg-center"
          style={{ backgroundImage: `url(${fleetModule.panoramaImage})` }}
          delay={0.12}
        >
          <span className="sr-only">Imagem panorâmica de mineração</span>
        </Reveal>
      </section>

      <section className="py-[var(--section-y)]">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={c.about.tag}
              title={c.about.title}
              description={c.about.body}
            />
          </Reveal>
          <Reveal className="mt-8 max-w-[760px] text-lg leading-relaxed text-[var(--text-secondary)]">
            <p>{c.about.body2}</p>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {c.about.bullets.map((b) => (
              <Reveal key={b}>
                <Card className="h-full p-7">
                  <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {b}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-[var(--section-y)]">
        <Container>
          <Reveal>
            <SectionHeading title={c.problems.title} description={c.problems.intro} />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {c.problems.cards.map((card) => (
              <Reveal key={card.title}>
                <Card className="h-full">
                  <h3 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-[var(--text-primary)]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {card.text}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-[var(--section-y)]">
        <Container>
          <Reveal>
            <SectionHeading title={c.solutions.title} description={c.solutions.intro} />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {c.solutions.cards.map((card) => (
              <Reveal key={card.title}>
                <Card className="h-full">
                  <h3 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-[var(--text-primary)]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {card.text}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-[var(--section-y)]">
        <Container>
          <Reveal>
            <SectionHeading title={c.applications.title} description={c.applications.intro} />
          </Reveal>
          <ul className="mt-10 space-y-4">
            {c.applications.items.map((item) => (
              <Reveal key={item}>
                <li className="flex gap-4 border-b border-[var(--border-subtle)] pb-4 text-[15px] leading-relaxed text-[var(--text-secondary)] last:border-0">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--core-green)]" />
                  {item}
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-[var(--section-y)]">
        <Container>
          <Reveal>
            <SectionHeading title={c.markets.title} description={c.markets.intro} />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {c.markets.cards.map((card) => (
              <Reveal key={card.title}>
                <Card className="h-full">
                  <h3 className="font-[family-name:var(--font-sora)] text-xl font-semibold text-[var(--text-primary)]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                    {card.text}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-[var(--section-y)]">
        <Container>
          <Reveal>
            <SectionHeading title={c.clients.title} description={c.clients.intro} />
          </Reveal>
          <div className="mt-10 grid gap-3 md:grid-cols-2">
            {c.clients.items.map((item) => (
              <Reveal key={item}>
                <div className="rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--surface-primary)] px-6 py-4 text-[15px] text-[var(--text-secondary)]">
                  {item}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-[var(--section-y)]">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={c.group.tag}
              title={c.group.title}
              description={c.group.body}
            />
          </Reveal>
          <Reveal className="mt-8 max-w-[760px] text-lg leading-relaxed text-[var(--text-secondary)]">
            <p>{c.group.body2}</p>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {c.group.points.map((p) => (
              <Reveal key={p}>
                <Card className="p-7">
                  <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">{p}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-[var(--section-y)]">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={c.global.tag}
              title={c.global.title}
              description={c.global.body}
            />
          </Reveal>
          <div className="mt-10 flex flex-wrap gap-3">
            {c.global.regions.map((r) => (
              <Reveal key={r}>
                <span className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-primary)] px-4 py-2 text-[13px] font-medium text-[var(--text-secondary)]">
                  {r}
                </span>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-[var(--section-y)]">
        <Container>
          <Reveal>
            <div className="rounded-[var(--radius-panel)] border border-[var(--border-subtle)] bg-gradient-to-br from-[#141416] to-[#0b0b0c] p-10 md:p-14">
              <h2 className="max-w-[720px] font-[family-name:var(--font-sora)] text-3xl font-semibold tracking-tight text-[var(--text-primary)] md:text-4xl">
                {c.finalCta.title}
              </h2>
              <p className="mt-5 max-w-[640px] text-lg leading-relaxed text-[var(--text-secondary)]">
                {c.finalCta.body}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href={c.finalCta.primary.href} variant="primary">
                  {c.finalCta.primary.label}
                </Button>
                <Button href={c.finalCta.secondary.href} variant="secondary">
                  {c.finalCta.secondary.label}
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-[var(--border-subtle)] bg-[#09090a]">
        <Container className="pb-8 pt-[clamp(2.75rem,6vw,4.25rem)] md:pb-10 md:pt-[clamp(3rem,6vw,4.75rem)]">
          <Reveal>
            <p className="text-center font-[family-name:var(--font-sora)] text-[clamp(1.35rem,3.2vw,2rem)] font-semibold leading-snug tracking-[-0.02em] text-[var(--text-primary)]">
              {c.preFooterTagline}
            </p>
          </Reveal>
        </Container>
        <Reveal
          className="relative h-[46vw] min-h-[300px] w-full max-h-[640px] md:min-h-[360px]"
          style={{
            backgroundImage: `url(${PRE_FOOTER_IMAGE_SRC})`,
            backgroundSize: "cover",
            backgroundPosition: "56% 42%",
          }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,9,0.10)_0%,rgba(8,8,9,0.18)_58%,rgba(8,8,9,0.44)_100%)]" />
        </Reveal>
      </section>
    </>
  );
}

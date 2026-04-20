import { Container } from "@/components/ui/Container";
import type { ReactNode } from "react";

export function InnerHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-[clamp(3.5rem,8vw,5.5rem)]">
      <Container>
        {eyebrow ? (
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-4 max-w-[900px] font-[family-name:var(--font-sora)] text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-5 max-w-[720px] text-lg leading-relaxed text-[var(--text-secondary)]">
            {subtitle}
          </p>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </Container>
    </section>
  );
}

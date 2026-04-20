import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn(
        "max-w-[760px]",
        align === "center" && "mx-auto text-center",
      )}
    >
      {eyebrow ? (
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-[family-name:var(--font-sora)] text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-[2.6rem] md:leading-[1.12]">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-lg leading-relaxed text-[var(--text-secondary)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}


import Image from "next/image";
import Link from "next/link";

const SRC = {
  "on-dark": "/logos/corerock-on-dark.png",
  "on-light": "/logos/corerock-on-light.png",
} as const;

export type BrandLogoVariant = keyof typeof SRC;

type Props = {
  /** Fundo escuro (navbar/footer) ou claro (ex.: papel off-white). */
  variant?: BrandLogoVariant;
  href?: string;
  className?: string;
  /** Largura intrínseca para `next/image` (proporção preservada pelo CSS). */
  width?: number;
  height?: number;
  priority?: boolean;
};

const defaultAlt =
  "CoreRock — Smarter Mining. Deeper Insights.";

export function BrandLogo({
  variant = "on-dark",
  href,
  className = "h-9 w-auto md:h-10",
  width = 240,
  height = 64,
  priority = false,
}: Props) {
  const img = (
    <Image
      src={SRC[variant]}
      alt={defaultAlt}
      width={width}
      height={height}
      className={className}
      priority={priority}
      sizes="(max-width: 768px) 200px, 240px"
    />
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold-main)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]">
        {img}
      </Link>
    );
  }

  return <span className="inline-flex shrink-0 items-center">{img}</span>;
}

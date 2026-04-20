import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  children,
  className,
  href,
  variant = "primary",
  type = "button",
  ...rest
}: Props) {
  const base =
    "inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold tracking-wide transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--gold-main)]";

  const styles =
    variant === "primary"
      ? "rounded-[var(--radius-btn)] bg-[image:var(--gold-gradient)] text-[#0b0b0c] shadow-[0_1px_0_rgba(255,255,255,0.12)_inset] hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
      : variant === "secondary"
        ? "rounded-[var(--radius-btn)] border border-[var(--border-strong)] bg-transparent text-[var(--text-primary)] hover:border-[rgba(255,255,255,0.28)] hover:-translate-y-0.5"
        : "rounded-[var(--radius-btn)] border border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]";

  if (href) {
    return (
      <Link href={href} className={cn(base, styles, className)}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={cn(base, styles, className)} {...rest}>
      {children}
    </button>
  );
}

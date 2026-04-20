import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-[min(1200px,calc(100%-48px))] max-w-[1200px]",
        className,
      )}
    >
      {children}
    </div>
  );
}

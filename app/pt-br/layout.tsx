import { SiteShell } from "@/components/site/SiteShell";
import type { ReactNode } from "react";

export default function PtBrLayout({ children }: { children: ReactNode }) {
  return <SiteShell locale="pt-br">{children}</SiteShell>;
}

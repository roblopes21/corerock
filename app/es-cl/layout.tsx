import { SiteShell } from "@/components/site/SiteShell";
import type { ReactNode } from "react";

export default function EsClLayout({ children }: { children: ReactNode }) {
  return <SiteShell locale="es-cl">{children}</SiteShell>;
}

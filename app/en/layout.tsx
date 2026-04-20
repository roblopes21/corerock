import { SiteShell } from "@/components/site/SiteShell";
import type { ReactNode } from "react";

export default function EnLayout({ children }: { children: ReactNode }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}

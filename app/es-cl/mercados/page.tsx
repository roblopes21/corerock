import { MarketsPage } from "@/components/site/markets/MarketsPage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "es-cl",
  routeKey: "markets",
  title: "Mercados",
  description:
    "Brasil, América Latina y mercados mineros estratégicos: donde CoreRock genera valor con integración de datos y transformación digital.",
  ogTitle: "Mercados | CoreRock",
});

export default function Page() {
  return <MarketsPage locale="es-cl" />;
}

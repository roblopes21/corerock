import { MarketsPage } from "@/components/site/markets/MarketsPage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "pt-br",
  routeKey: "markets",
  title: "Mercados",
  description:
    "Brasil, América Latina e mercados minerais estratégicos: onde a CoreRock gera valor com integração de dados e transformação digital.",
  ogTitle: "Mercados | CoreRock",
});

export default function Page() {
  return <MarketsPage locale="pt-br" />;
}

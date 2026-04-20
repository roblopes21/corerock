import { MarketsPage } from "@/components/site/markets/MarketsPage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "en",
  routeKey: "markets",
  title: "Markets",
  description:
    "Brazil, Latin America and strategic mining markets worldwide — where CoreRock supports data integration and digital transformation agendas.",
  ogTitle: "Markets | CoreRock",
});

export default function Page() {
  return <MarketsPage locale="en" />;
}

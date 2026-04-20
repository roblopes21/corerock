import { InsightsPage } from "@/components/site/insights/InsightsPage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "pt-br",
  routeKey: "insights",
  title: "Insights",
  description:
    "Insights sobre transformação digital na mineração, integração de dados geocientíficos, governança e decisão — CoreRock.",
  ogTitle: "Insights | CoreRock",
});

export default function Page() {
  return <InsightsPage locale="pt-br" />;
}

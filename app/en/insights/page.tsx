import { InsightsPage } from "@/components/site/insights/InsightsPage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "en",
  routeKey: "insights",
  title: "Insights",
  description:
    "Articles and notes on digital transformation in mining, geoscientific data integration, governance and decision-making — CoreRock.",
  ogTitle: "Insights | CoreRock",
});

export default function Page() {
  return <InsightsPage locale="en" />;
}

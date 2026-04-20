import { InsightsPage } from "@/components/site/insights/InsightsPage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "es-cl",
  routeKey: "insights",
  title: "Insights",
  description:
    "Insights sobre transformación digital en minería, integración de datos geocientíficos, gobernanza y decisión — CoreRock.",
  ogTitle: "Insights | CoreRock",
});

export default function Page() {
  return <InsightsPage locale="es-cl" />;
}

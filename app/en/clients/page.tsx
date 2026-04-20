import { ClientsPage } from "@/components/site/clients/ClientsPage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "en",
  routeKey: "clients",
  title: "Clients",
  description:
    "Who CoreRock is built for: miners, technical teams, leaders and partners who need to turn complex data into actionable intelligence.",
  ogTitle: "Clients | CoreRock",
});

export default function Page() {
  return <ClientsPage locale="en" />;
}

import { HomePage } from "@/components/site/home/HomePage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "en",
  routeKey: "home",
  title: "Technology applied to mining",
  description:
    "CoreRock is a PETREC Group company created to integrate geological, geophysical, laboratory and operational data into solutions that reduce uncertainty, strengthen traceability and support more reliable decisions for clients in Brazil and in strategic mining markets worldwide.",
  ogTitle: "CoreRock | Technology applied to mining",
});

export default function Page() {
  return <HomePage locale="en" />;
}

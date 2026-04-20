import { HomePage } from "@/components/site/home/HomePage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "pt-br",
  routeKey: "home",
  title: "Tecnologia aplicada à mineração",
  description:
    "A CoreRock integra dados geológicos, geofísicos, laboratoriais e operacionais para elevar decisões na mineração no Brasil e em mercados estratégicos.",
  ogTitle: "CoreRock | Tecnologia aplicada à mineração",
});

export default function Page() {
  return <HomePage locale="pt-br" />;
}

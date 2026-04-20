import { HomePage } from "@/components/site/home/HomePage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "es-cl",
  routeKey: "home",
  title: "Tecnología aplicada a la minería",
  description:
    "CoreRock integra datos geológicos, geofísicos, de laboratorio y operacionales para elevar decisiones en minería en Brasil y mercados estratégicos.",
  ogTitle: "CoreRock | Tecnología aplicada a la minería",
});

export default function Page() {
  return <HomePage locale="es-cl" />;
}

import { SolutionsPage } from "@/components/site/solutions/SolutionsPage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "es-cl",
  routeKey: "solutions",
  title: "Soluciones",
  description:
    "Soluciones tecnológicas CoreRock para integración de datos geológicos, transformación digital, consultoría y software a medida para minería.",
  ogTitle: "Soluciones | CoreRock",
});

export default function Page() {
  return <SolutionsPage locale="es-cl" />;
}

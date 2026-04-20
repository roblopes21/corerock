import { SolutionsPage } from "@/components/site/solutions/SolutionsPage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "pt-br",
  routeKey: "solutions",
  title: "Soluções",
  description:
    "Soluções tecnológicas CoreRock para integração de dados geológicos, transformação digital, consultoria e software customizado para mineração.",
  ogTitle: "Soluções | CoreRock",
});

export default function Page() {
  return <SolutionsPage locale="pt-br" />;
}

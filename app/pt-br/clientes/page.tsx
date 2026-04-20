import { ClientsPage } from "@/components/site/clients/ClientsPage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "pt-br",
  routeKey: "clients",
  title: "Clientes",
  description:
    "Perfis atendidos pela CoreRock: mineradoras, áreas técnicas, lideranças e parceiros que precisam integrar dados e elevar a qualidade da decisão.",
  ogTitle: "Clientes | CoreRock",
});

export default function Page() {
  return <ClientsPage locale="pt-br" />;
}

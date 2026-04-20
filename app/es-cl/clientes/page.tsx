import { ClientsPage } from "@/components/site/clients/ClientsPage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "es-cl",
  routeKey: "clients",
  title: "Clientes",
  description:
    "Perfiles atendidos por CoreRock: mineras, áreas técnicas, liderazgos y socios que necesitan integrar datos y elevar la calidad de la decisión.",
  ogTitle: "Clientes | CoreRock",
});

export default function Page() {
  return <ClientsPage locale="es-cl" />;
}

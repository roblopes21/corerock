import { ContactPage } from "@/components/site/contact/ContactPage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "pt-br",
  routeKey: "contact",
  title: "Contato",
  description:
    "Fale com a CoreRock sobre integração de dados, transformação digital e software para mineração. Retorno do time com profundidade técnica.",
  ogTitle: "Contato | CoreRock",
});

export default function Page() {
  return <ContactPage locale="pt-br" />;
}

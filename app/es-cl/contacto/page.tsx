import { ContactPage } from "@/components/site/contact/ContactPage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "es-cl",
  routeKey: "contact",
  title: "Contacto",
  description:
    "Hable con CoreRock sobre integración de datos, transformación digital y software para minería. Respuesta del equipo con profundidad técnica.",
  ogTitle: "Contacto | CoreRock",
});

export default function Page() {
  return <ContactPage locale="es-cl" />;
}

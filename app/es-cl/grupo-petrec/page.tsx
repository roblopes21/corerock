import { GroupPage } from "@/components/site/group/GroupPage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "es-cl",
  routeKey: "group",
  title: "Grupo PETREC",
  description:
    "CoreRock es una empresa del Grupo PETREC: base técnica e institucional para escalar soluciones premium en minería con identidad propia.",
  ogTitle: "Grupo PETREC | CoreRock",
});

export default function Page() {
  return <GroupPage locale="es-cl" />;
}

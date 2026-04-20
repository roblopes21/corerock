import { GroupPage } from "@/components/site/group/GroupPage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "pt-br",
  routeKey: "group",
  title: "Grupo PETREC",
  description:
    "CoreRock é uma empresa do Grupo PETREC: base técnica e institucional para escalar soluções premium em mineração com identidade própria.",
  ogTitle: "Grupo PETREC | CoreRock",
});

export default function Page() {
  return <GroupPage locale="pt-br" />;
}

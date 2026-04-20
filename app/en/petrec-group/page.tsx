import { GroupPage } from "@/components/site/group/GroupPage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "en",
  routeKey: "group",
  title: "PETREC Group",
  description:
    "CoreRock is a PETREC Group company — a mature technical and institutional foundation to scale premium mining solutions with a distinct brand.",
  ogTitle: "PETREC Group | CoreRock",
});

export default function Page() {
  return <GroupPage locale="en" />;
}

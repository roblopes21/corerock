import { SolutionsPage } from "@/components/site/solutions/SolutionsPage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "en",
  routeKey: "solutions",
  title: "Solutions",
  description:
    "CoreRock combines geoscience, software and digital transformation to structure technical foundations, strengthen traceability and support more reliable decisions in mining.",
  ogTitle: "Solutions | CoreRock",
});

export default function Page() {
  return <SolutionsPage locale="en" />;
}

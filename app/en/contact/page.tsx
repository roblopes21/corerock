import { ContactPage } from "@/components/site/contact/ContactPage";
import { buildPageMetadata } from "@/lib/page-metadata";

export const metadata = buildPageMetadata({
  locale: "en",
  routeKey: "contact",
  title: "Contact",
  description:
    "Speak with CoreRock about data integration, digital transformation and mining software — a response with technical depth and clarity.",
  ogTitle: "Contact | CoreRock",
});

export default function Page() {
  return <ContactPage locale="en" />;
}

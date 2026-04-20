import { href } from "@/lib/paths";

export const navEn = {
  items: [
    { label: "Home", href: href("en", "home") },
    { label: "Solutions", href: href("en", "solutions") },
    { label: "Markets", href: href("en", "markets") },
    { label: "Clients", href: href("en", "clients") },
    { label: "PETREC Group", href: href("en", "group") },
    { label: "Contact", href: href("en", "contact") },
    { label: "Insights", href: href("en", "insights") },
  ],
  cta: "Talk to our team",
} as const;

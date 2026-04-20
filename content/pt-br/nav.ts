import { href } from "@/lib/paths";

export const navPtBr = {
  items: [
    { label: "Início", href: href("pt-br", "home") },
    { label: "Soluções", href: href("pt-br", "solutions") },
    { label: "Mercados", href: href("pt-br", "markets") },
    { label: "Clientes", href: href("pt-br", "clients") },
    { label: "Grupo PETREC", href: href("pt-br", "group") },
    { label: "Contato", href: href("pt-br", "contact") },
    { label: "Insights", href: href("pt-br", "insights") },
  ],
  cta: "Fale com nosso time",
} as const;

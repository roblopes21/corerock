import { href } from "@/lib/paths";

export const navEsCl = {
  items: [
    { label: "Inicio", href: href("es-cl", "home") },
    { label: "Soluciones", href: href("es-cl", "solutions") },
    { label: "Mercados", href: href("es-cl", "markets") },
    { label: "Clientes", href: href("es-cl", "clients") },
    { label: "Grupo PETREC", href: href("es-cl", "group") },
    { label: "Contacto", href: href("es-cl", "contact") },
    { label: "Insights", href: href("es-cl", "insights") },
  ],
  cta: "Hable con nuestro equipo",
} as const;

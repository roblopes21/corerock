"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Sincroniza `document.documentElement.lang` com a rota (pt-br / es-cl / en)
 * sem depender de `headers()` no layout raiz (evita dynamic + edge cases).
 */
export function HtmlLang() {
  const pathname = usePathname();

  useEffect(() => {
    let lang = "pt-BR";
    if (pathname?.startsWith("/es-cl")) lang = "es-CL";
    else if (pathname?.startsWith("/en")) lang = "en";
    document.documentElement.lang = lang;
  }, [pathname]);

  return null;
}

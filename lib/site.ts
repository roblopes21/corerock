const FALLBACK_SITE_URL = "https://www.corerock.com.br";

/**
 * URL inválida ou vazia em `NEXT_PUBLIC_SITE_URL` quebra `new URL()` no metadata
 * e impede o app de subir — comum em `.env` local mal preenchido.
 */
function normalizeSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return FALLBACK_SITE_URL;
  try {
    const withProto = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    const u = new URL(withProto);
    return u.origin;
  } catch {
    return FALLBACK_SITE_URL;
  }
}

export const siteConfig = {
  name: "CoreRock",
  url: normalizeSiteUrl(),
  organization: "Grupo PETREC",
  twitterHandle: "@corerock",
} as const;

export function absoluteUrl(path: string) {
  const base = siteConfig.url.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

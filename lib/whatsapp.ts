import type { Locale } from "@/lib/i18n";

/** Número só dígitos, com código do país (ex.: 5511999999999). */
export function getWhatsAppNumberDigits(): string {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  return raw.replace(/\D/g, "");
}

const defaultMessages: Record<Locale, string> = {
  "pt-br": "Olá, gostaria de falar com a CoreRock sobre uma oportunidade.",
  "es-cl": "Hola, me gustaría hablar con CoreRock sobre una oportunidad.",
  en: "Hello, I’d like to speak with CoreRock about an opportunity.",
};

/**
 * Link wa.me com texto inicial localizado.
 * Override opcional: NEXT_PUBLIC_WHATSAPP_DEFAULT_MESSAGE
 */
export function getWhatsAppHref(locale: Locale): string | null {
  const n = getWhatsAppNumberDigits();
  if (!n) return null;

  const fromEnv = process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT_MESSAGE?.trim();
  const text = fromEnv || defaultMessages[locale];
  const params = new URLSearchParams();
  if (text) params.set("text", text);
  const q = params.toString();
  return `https://wa.me/${n}${q ? `?${q}` : ""}`;
}

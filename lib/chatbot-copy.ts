import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/paths";

export function getChatbotCopy(locale: Locale) {
  const m = {
    "pt-br": {
      title: "CoreRock Assistant",
      welcome:
        "Olá. Sou o assistente CoreRock. Posso orientar você sobre soluções, mercados e próximos passos. Como prefere começar?",
      placeholder: "Digite sua mensagem…",
      send: "Enviar",
      hint: "Respostas orientadas — integração com IA pode ser conectada depois em lib/chatbot/handler.ts.",
      quick: [
        { label: "Conhecer soluções", href: href("pt-br", "solutions") },
        { label: "Falar com comercial", href: href("pt-br", "contact") },
        { label: "Ver mercados atendidos", href: href("pt-br", "markets") },
        { label: "Saber mais sobre o Grupo PETREC", href: href("pt-br", "group") },
      ],
      autoReply:
        "Obrigado pela mensagem. Para um atendimento completo, recomendo falar com nosso time pelo contato ou agendar uma conversa. Posso também sugerir a página de soluções.",
    },
    "es-cl": {
      title: "CoreRock Assistant",
      welcome:
        "Hola. Soy el asistente CoreRock. Puedo orientarle sobre soluciones, mercados y próximos pasos. ¿Cómo desea comenzar?",
      placeholder: "Escriba su mensaje…",
      send: "Enviar",
      hint: "Respuestas guiadas — la integración con IA puede conectarse después en lib/chatbot/handler.ts.",
      quick: [
        { label: "Conocer soluciones", href: href("es-cl", "solutions") },
        { label: "Hablar con el equipo comercial", href: href("es-cl", "contact") },
        { label: "Ver mercados atendidos", href: href("es-cl", "markets") },
        { label: "Saber más sobre el Grupo PETREC", href: href("es-cl", "group") },
      ],
      autoReply:
        "Gracias por su mensaje. Para un acompañamiento completo, le recomiendo contactar a nuestro equipo o agendar una conversación. También puedo sugerirle la página de soluciones.",
    },
    en: {
      title: "CoreRock Assistant",
      welcome:
        "Hello. I’m the CoreRock assistant. I can guide you on solutions, markets and next steps. How would you like to begin?",
      placeholder: "Type your message…",
      send: "Send",
      hint: "Guided responses — AI integration can be wired later in lib/chatbot/handler.ts.",
      quick: [
        { label: "Explore solutions", href: href("en", "solutions") },
        { label: "Talk to sales", href: href("en", "contact") },
        { label: "View target markets", href: href("en", "markets") },
        { label: "Learn more about PETREC Group", href: href("en", "group") },
      ],
      autoReply:
        "Thank you for your message. For a full conversation, I recommend reaching our team via contact or booking a call. I can also point you to the solutions section.",
    },
  } as const;
  return m[locale];
}

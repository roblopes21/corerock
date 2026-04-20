/**
 * Ponto de integração futura para motor de chat / IA.
 *
 * Hoje o componente `FloatingDock` usa respostas locais em `getChatbotCopy`.
 * Para conectar um backend:
 *
 * 1. Implemente `postChatMessage` chamando sua API (OpenAI, Vertex, etc.).
 * 2. Em `components/site/FloatingDock.tsx`, substitua o `setMessages` simulado
 *    por `await postChatMessage({ locale, history, text })`.
 *
 * Contrato sugerido:
 */
export type ChatMessage = { role: "user" | "assistant"; content: string };

export async function postChatMessage(_input: {
  locale: string;
  messages: ChatMessage[];
}): Promise<string> {
  throw new Error("postChatMessage: connect your AI provider here.");
}

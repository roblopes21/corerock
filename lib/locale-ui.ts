import type { Locale } from "@/lib/i18n";

/** Rótulos de UI compartilhados (evita ternários pt/es/en espalhados). */
export function getSolutionsLabels(locale: Locale) {
  const m = {
    "pt-br": {
      colPain: "Dor / desafio",
      colHow: "Como funciona",
      colValue: "Valor gerado",
      colWhere: "Onde se aplica",
      colImpact: "Impacto na decisão",
      benefitsTitle: "Benefícios diretos",
      benefitsDesc:
        "Resultados que se traduzem em mais segurança técnica e melhor ritmo de decisão.",
      ctaPrimary: "Agendar conversa",
    },
    "es-cl": {
      colPain: "Dolor / desafío",
      colHow: "Cómo funciona",
      colValue: "Valor generado",
      colWhere: "Dónde aplica",
      colImpact: "Impacto en la decisión",
      benefitsTitle: "Beneficios directos",
      benefitsDesc:
        "Resultados que se traducen en más seguridad técnica y mejor ritmo de decisión.",
      ctaPrimary: "Agendar conversación",
    },
    en: {
      colPain: "Pain / challenge",
      colHow: "How it works",
      colValue: "Value delivered",
      colWhere: "Where it applies",
      colImpact: "Decision impact",
      benefitsTitle: "Direct benefits",
      benefitsDesc: "Outcomes that increase technical confidence and decision cadence.",
      ctaPrimary: "Book a conversation",
    },
  } as const;
  return m[locale];
}

export function getMarketsLabels(locale: Locale) {
  const m = {
    "pt-br": { cta: "Fale com nosso time" },
    "es-cl": { cta: "Hable con nuestro equipo" },
    en: { cta: "Talk to our team" },
  } as const;
  return m[locale];
}

export function getGroupLabels(locale: Locale) {
  const m = {
    "pt-br": { cta: "Fale com nosso time" },
    "es-cl": { cta: "Hable con nuestro equipo" },
    en: { cta: "Talk to our team" },
  } as const;
  return m[locale];
}

export function getContactPageLabels(locale: Locale) {
  const m = {
    "pt-br": { faqTitle: "Perguntas frequentes" },
    "es-cl": { faqTitle: "Preguntas frecuentes" },
    en: { faqTitle: "Frequently asked questions" },
  } as const;
  return m[locale];
}

export function getInsightsLabels(locale: Locale) {
  const m = {
    "pt-br": {
      badge: "Editorial",
      soon: "Conteúdo completo em breve",
    },
    "es-cl": {
      badge: "Editorial",
      soon: "Contenido completo próximamente",
    },
    en: {
      badge: "Editorial",
      soon: "Full content coming soon",
    },
  } as const;
  return m[locale];
}

export function getClientsLabels(locale: Locale) {
  const m = {
    "pt-br": {
      common: "Desafios comuns",
      cta: "Agendar conversa",
    },
    "es-cl": {
      common: "Desafíos comunes",
      cta: "Agendar conversación",
    },
    en: {
      common: "Common challenges",
      cta: "Book a conversation",
    },
  } as const;
  return m[locale];
}

export function getFooterCopy(locale: Locale) {
  const m = {
    "pt-br": {
      tagline:
        "Empresa do Grupo PETREC. Soluções tecnológicas para mineração com profundidade técnica e clareza de decisão.",
      navCol: "Navegação",
      contactCol: "Contato",
    },
    "es-cl": {
      tagline:
        "Empresa del Grupo PETREC. Soluciones tecnológicas para minería con profundidad técnica y claridad de decisión.",
      navCol: "Navegación",
      contactCol: "Contacto",
    },
    en: {
      tagline:
        "A PETREC Group company. Technology solutions for mining with technical depth and decision clarity.",
      navCol: "Navigation",
      contactCol: "Contact",
    },
  } as const;
  return m[locale];
}

export function getContactFormCopy(locale: Locale) {
  const m = {
    "pt-br": {
      fullName: "Nome completo",
      role: "Cargo",
      company: "Empresa",
      email: "E-mail corporativo",
      phone: "Telefone / WhatsApp",
      topic: "Tema de interesse",
      message: "Descreva seu contexto",
      select: "Selecione",
      submit: "Enviar mensagem",
      sending: "Enviando...",
      success: "Recebemos seu contato. Nosso time retornará em breve.",
      error:
        "Não foi possível enviar sua mensagem agora. Tente novamente em instantes.",
      topics: [
        "Integração de dados",
        "Transformação digital",
        "Software sob medida",
        "Consultoria técnica",
        "Outro",
      ],
    },
    "es-cl": {
      fullName: "Nombre completo",
      role: "Cargo",
      company: "Empresa",
      email: "Correo corporativo",
      phone: "Teléfono / WhatsApp",
      topic: "Tema de interés",
      message: "Describa su contexto",
      select: "Seleccione",
      submit: "Enviar mensaje",
      sending: "Enviando...",
      success: "Hemos recibido su contacto. Nuestro equipo responderá pronto.",
      error:
        "No fue posible enviar su mensaje ahora. Intente nuevamente en unos minutos.",
      topics: [
        "Integración de datos",
        "Transformación digital",
        "Software a medida",
        "Consultoría técnica",
        "Otro",
      ],
    },
    en: {
      fullName: "Full name",
      role: "Role",
      company: "Company",
      email: "Corporate email",
      phone: "Phone / WhatsApp",
      topic: "Topic of interest",
      message: "Describe your context",
      select: "Select",
      submit: "Send message",
      sending: "Sending...",
      success: "We’ve received your message. Our team will get back to you shortly.",
      error: "We couldn’t send your message right now. Please try again in a moment.",
      topics: [
        "Data integration",
        "Digital transformation",
        "Bespoke software",
        "Technical consulting",
        "Other",
      ],
    },
  } as const;
  return m[locale];
}

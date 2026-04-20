import { href } from "@/lib/paths";

export const homeEn = {
  hero: {
    eyebrow: "Technology applied to mining",
    title: "We connect data, people and processes to elevate decision-making in mining",
    body:
      "CoreRock is a PETREC Group company created to integrate geological, geophysical, laboratory and operational data into solutions that reduce uncertainty, strengthen traceability and support more reliable decisions for clients in Brazil and in strategic mining markets worldwide.",
    primaryCta: { label: "Talk to our team", href: href("en", "contact") },
    secondaryCta: { label: "Explore solutions", href: href("en", "solutions") },
    support: [
      "A PETREC Group company",
      "Brazil-based with international reach",
      "Geoscience, software and digital transformation",
    ],
  },
  trust: {
    title: "A strong foundation for high-complexity programmes",
    body:
      "CoreRock is built on geoscientific depth, software experience, visualisation and applied innovation — supporting technical and strategic mining challenges with an integrated, scalable approach designed for high-impact decisions.",
    items: [
      "Strong technical and institutional base",
      "Customization capability",
      "Proximity to the Brazilian market",
      "Readiness for international agendas",
    ],
  },
  about: {
    tag: "About CoreRock",
    title: "A new company with the strength of an established technical group",
    body:
      "CoreRock is a PETREC Group company created to turn geoscientific depth, software, visualisation and applied innovation into technology solutions for mining. With a solid base in Brazil and a voice ready for international work, we connect geoscience, operations and intelligence to support clients in high-complexity mining contexts.",
    body2:
      "Beyond organising data, CoreRock helps structure technical workflows, expand traceability and turn scattered information into actionable intelligence for faster, safer, more consistent decisions.",
    bullets: [
      "Integration of geological and operational data",
      "Development of technology solutions for mining",
      "Digital transformation with technical depth",
    ],
  },
  problems: {
    title: "What CoreRock addresses",
    intro:
      "Mining loses decision speed and quality when data, people and processes work in silos. CoreRock helps turn that complexity into a more integrated, traceable and actionable foundation.",
    cards: [
      {
        title: "Fragmented data",
        text: "Geological, geophysical, laboratory and operational information spread across systems, files and teams.",
      },
      {
        title: "Limited traceability",
        text: "Loss of context along the technical journey, making validation, governance and trust harder.",
      },
      {
        title: "Slow decisions",
        text: "Excessive time spent locating, reconciling and interpreting data before acting.",
      },
      {
        title: "Insufficient integration",
        text: "Weak connection between field, laboratory, interpretation and executive decision-making.",
      },
    ],
  },
  solutions: {
    title: "Solutions that connect technical depth and decision-making",
    intro:
      "CoreRock combines geoscience, technology and digital transformation to build adaptable solutions for mining challenges — from data organisation to smarter technical workflows.",
    cards: [
      {
        title: "Geological data management and integration platform",
        text: "Centralise, organise and connect technical information in a structure built for reading, context and governance.",
      },
      {
        title: "Digitalisation and digital transformation",
        text: "Structure technical and operational workflows with greater consistency, traceability and efficiency.",
      },
      {
        title: "Technical and strategic consulting",
        text: "Support decisions with geoscientific depth, operational insight and business-aligned perspective.",
      },
      {
        title: "Bespoke software for mining",
        text: "Develop tailored solutions to connect data, people and processes to your operational reality.",
      },
    ],
  },
  applications: {
    title: "Applications aligned with real mining operations",
    intro:
      "CoreRock is designed for complex technical environments where multiple information sources must speak with clarity, context and reliability.",
    items: [
      "Integration of geological, geophysical and laboratory data",
      "Structuring of auditable technical workflows",
      "Digital transformation grounded in operational context",
      "Consolidation of foundations for technical and executive reading",
      "Support for corporate data, governance and applied intelligence programmes",
    ],
  },
  markets: {
    title: "Markets and contexts where CoreRock delivers the most value",
    intro:
      "CoreRock supports miners and strategic partners who need to integrate data, reduce uncertainty and raise the quality of technical and executive decisions.",
    cards: [
      {
        title: "Miners in Brazil",
        text: "Close to technical, operational and digital transformation challenges across the Brazilian market.",
      },
      {
        title: "Clients in strategic mining markets",
        text: "Capability to support operations, corporate programmes and innovation agendas in key global mining regions.",
      },
      {
        title: "High-complexity operations",
        text: "Contexts where geology, geophysics, laboratory, imagery and operations must work as one system.",
      },
      {
        title: "Alliances and consultancies",
        text: "Partnerships with technology, strategy and services firms seeking deeper geoscience and operational fit.",
      },
    ],
  },
  clients: {
    title: "Who CoreRock is built for",
    intro:
      "CoreRock speaks to miners, technical teams, leaders and partners who need to turn complex data into actionable intelligence.",
    items: [
      "Miners in Brazil and abroad",
      "Companies with mining operations at different scales",
      "Geologists, engineers and technical leadership",
      "Digital transformation and innovation teams",
      "Consultancies and strategic partners",
    ],
  },
  group: {
    tag: "PETREC Group",
    title: "The strength of a new brand backed by a mature foundation",
    body:
      "As a PETREC Group company, CoreRock benefits from a strong track record in geosciences, software, visualisation and applied innovation. That foundation strengthens the ability to scale robust mining solutions while maintaining a distinct identity and a future-focused proposition.",
    body2:
      "This relationship accelerates maturity, broadens technical scope and strengthens the ability to deliver solutions with consistency, depth and fit for real challenges in the minerals sector.",
    points: [
      "A PETREC Group company",
      "Solid technology and institutional base",
      "Real ability to scale premium solutions",
    ],
  },
  global: {
    tag: "Brazil + world",
    title: "Brazil-based. International capability.",
    body:
      "CoreRock operates from Brazil with technical depth, proximity to major national clients and the structure to support projects, alliances and digital transformation agendas in strategic mining markets worldwide.",
    regions: ["Brazil", "Latin America", "North America", "Europe", "Asia", "Africa"],
  },
  finalCta: {
    title: "Ready to turn technical complexity into a decision advantage?",
    body:
      "Speak with CoreRock about data integration, digital transformation, bespoke software and applied intelligence for mining.",
    primary: { label: "Book a conversation", href: href("en", "contact") },
    secondary: { label: "Contact us", href: href("en", "contact") },
  },
  preFooterTagline: "Smart Mining. Deeper Insights.",
} as const;

import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CoreRock",
    short_name: "CoreRock",
    description:
      "Soluções tecnológicas para mineração. Empresa do Grupo PETREC — integração de dados, software e transformação digital.",
    start_url: "/pt-br",
    display: "standalone",
    background_color: "#0B0B0C",
    theme_color: "#0B0B0C",
    lang: "pt-BR",
    orientation: "portrait-primary",
  };
}

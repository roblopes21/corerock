import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { HtmlLang } from "@/components/site/HtmlLang";
import { siteConfig } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "CoreRock",
    template: "%s | CoreRock",
  },
  description:
    "CoreRock é uma empresa do Grupo PETREC. Soluções tecnológicas para mineração: integração de dados, software e transformação digital.",
  applicationName: "CoreRock",
  robots: { index: true, follow: true },
  twitter: {
    card: "summary_large_image",
    site: siteConfig.twitterHandle,
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "pt_BR",
    alternateLocale: ["es_CL", "en_US"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${sora.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full antialiased">
        <HtmlLang />
        {children}
      </body>
    </html>
  );
}

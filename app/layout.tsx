import type { Metadata, Viewport } from "next";
import { bricolage, instrument, inter, jetbrains } from "./fonts";
import { SITE, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE.title,
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: SITE.name,
    title: SITE.ogTitle,
    description: SITE.ogDescription,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Senna — Desenvolvedor Full Stack" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.ogTitle,
    description: SITE.ogDescription,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#04060C",
  colorScheme: "dark",
};

// JSON-LD Person. Sem telefone; e-mail e perfis públicos conforme decisão do Senna.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.fullName,
  alternateName: SITE.name,
  url: SITE_URL,
  jobTitle: "Estudante de Engenharia de Software | Desenvolvedor Full Stack",
  address: { "@type": "PostalAddress", addressLocality: "Campinas", addressRegion: "SP", addressCountry: "BR" },
  alumniOf: "ETEC de Lins",
  affiliation: "PUC Campinas",
  email: "mailto:sennaarthur954@gmail.com",
  sameAs: ["https://www.linkedin.com/in/arthurdesenna", "https://github.com/ArthurSenna25"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${bricolage.variable} ${instrument.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          // JSON estático, definido neste arquivo; não há entrada de usuário.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}

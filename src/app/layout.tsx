import type { Metadata } from "next";
import { CLINIC, FAQ_ITEMS } from "@/lib/clinic-config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(CLINIC.siteUrl),
  title: {
    default:
      "Auris Odontologia Digital | Implantes 3D e Clareamento no Setor Bueno, Goiânia",
    template: "%s | Auris Odontologia Digital",
  },
  description:
    "Precisão digital, cuidado humano. Há 15 anos no Setor Bueno em Goiânia, especialistas em Implantes Dentários 3D e Clareamento Dental com estacionamento próprio e atendimento até as 21h (sábados até 16h).",
  keywords: [
    "dentista setor bueno goiania",
    "implante dentario goiania",
    "implante dentario 3d setor bueno",
    "clareamento dental goiania",
    "clinica odontologica setor bueno",
    "dentista aberto ate 21h goiania",
    "odontologia digital goiania",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: CLINIC.siteUrl,
    siteName: CLINIC.brandName,
    title:
      "Auris Odontologia Digital — Tecnologia 3D para você voltar a sorrir sem medo",
    description:
      "Implantes Dentários 3D e Clareamento Dental no Setor Bueno, Goiânia. 15 anos de atuação, estacionamento próprio, atendimento até 21h e sábados até 16h.",
    images: [
      {
        url: "/images/hero-clinic.jpg",
        width: 1024,
        height: 1365,
        alt: "Auris Odontologia Digital — Consultório boutique no Setor Bueno, Goiânia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Auris Odontologia Digital | Setor Bueno, Goiânia",
    description:
      "Precisão digital, cuidado humano. Implantes 3D e Clareamento Dental com estacionamento próprio e atendimento até 21h.",
    images: ["/images/hero-clinic.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

function buildStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dentist",
        "@id": `${CLINIC.siteUrl}/#clinic`,
        name: CLINIC.brandName,
        slogan: CLINIC.slogan,
        url: CLINIC.siteUrl,
        image: `${CLINIC.siteUrl}/images/hero-clinic.jpg`,
        logo: `${CLINIC.siteUrl}/images/logo-auris.jpg`,
        telephone: `+${CLINIC.whatsappNumber}`,
        priceRange: "$$$",
        medicalSpecialty: ["Implantology", "CosmeticDentistry", "Dentistry"],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Av. T-10, nº 0000 - Setor Bueno",
          addressLocality: CLINIC.city,
          addressRegion: CLINIC.state,
          addressCountry: "BR",
        },
        areaServed: [
          "Setor Bueno",
          "Setor Marista",
          "Jardim Goiás",
          "Setor Oeste",
          "Goiânia",
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
            ],
            opens: "08:00",
            closes: "21:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Saturday"],
            opens: "08:00",
            closes: "16:00",
          },
        ],
        amenityFeature: [
          {
            "@type": "LocationFeatureSpecification",
            name: "Estacionamento próprio no local",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Planejamento odontológico digital 3D",
            value: true,
          },
        ],
        availableService: [
          {
            "@type": "MedicalProcedure",
            name: "Implantes Dentários com Planejamento Digital 3D",
          },
          {
            "@type": "MedicalProcedure",
            name: "Clareamento Dental Personalizado",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${CLINIC.siteUrl}/#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = buildStructuredData();

  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..600;1,9..144,400..600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F9F7F3] text-[#1F2927] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}

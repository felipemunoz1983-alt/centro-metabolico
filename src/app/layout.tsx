import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat, Bebas_Neue } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Navbar } from "@/components/sections/Navbar";
import { AgendaModal } from "@/components/ui/AgendaModal";
import { SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-reto",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Centro Metabólico — Ciencia de Precisión para tu Metabolismo",
    template: "%s | Centro Metabólico",
  },
  description:
    "Evaluaciones metabólicas avanzadas, nutrición de precisión y entrenamiento personalizado basado en evidencia científica. Agenda tu consulta en Santiago, Chile.",
  keywords: [
    "nutricionista",
    "nutricionista deportivo",
    "evaluación metabólica",
    "entrenamiento personalizado",
    "nutrición de precisión",
    "composición corporal",
    "InBody",
    "VO2 max",
    "reto 21 días",
    "consulta médica",
    "Santiago",
    "Chile",
    "centro metabólico",
  ],
  authors: [{ name: "Centro Metabólico" }],
  creator: "Centro Metabólico",
  publisher: "Centro Metabólico",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: `/`,
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: `${SITE_URL}/`,
    siteName: "Centro Metabólico",
    title: "Centro Metabólico — Ciencia de Precisión para tu Metabolismo",
    description:
      "Evaluaciones metabólicas avanzadas, nutrición de precisión y entrenamiento personalizado basado en evidencia científica.",
    images: [
      {
        url: `/energy.webp`,
        width: 1200,
        height: 630,
        alt: "Centro Metabólico — Ciencia de Precisión para tu Metabolismo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Centro Metabólico — Ciencia de Precisión para tu Metabolismo",
    description:
      "Evaluaciones metabólicas avanzadas, nutrición de precisión y entrenamiento personalizado.",
    images: [`/energy.webp`],
  },
  other: {
    "theme-color": "#00AEEF",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalBusiness",
      "@id": `${SITE_URL}/#organization`,
      name: "Centro Metabólico",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logo123.png`,
      image: `${SITE_URL}/energy.webp`,
      description:
        "Centro especializado en evaluación metabólica avanzada, nutrición de precisión, entrenamiento personalizado y medicina deportiva en Santiago, Chile.",
      telephone: "+56991377915",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Suárez Mujica 950",
        addressLocality: "Ñuñoa",
        addressRegion: "Región Metropolitana",
        addressCountry: "CL",
      },
      areaServed: "Santiago, Chile",
      sameAs: ["https://www.instagram.com/centrometabolicpro/"],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "07:30",
          closes: "21:00",
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servicios Centro Metabólico",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: "Consulta Médica y Nutricional" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Entrenamiento" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Programa Metabólico" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Reto 21 Días" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Recovery" } },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Centro Metabólico",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "es-CL",
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: "Centro Metabólico — Ciencia de Precisión para tu Metabolismo",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      description:
        "Evaluaciones metabólicas avanzadas, nutrición de precisión y entrenamiento personalizado basado en evidencia científica.",
      inLanguage: "es-CL",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#valeska-vidal`,
      name: "Valeska Vidal",
      jobTitle: "Nutricionista Clínica y Deportiva",
      worksFor: { "@id": `${SITE_URL}/#organization` },
      description:
        "Especialista en evaluación metabólica avanzada y nutrición de precisión con más de 8 años de experiencia.",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#felipe-munoz`,
      name: "Felipe Muñoz Zambrano",
      jobTitle: "Nutricionista Deportivo",
      worksFor: { "@id": `${SITE_URL}/#organization` },
      description:
        "Nutricionista deportivo titulado de la Universidad Mayor con más de 15 años de experiencia clínica.",
    },
    {
      "@type": "Physician",
      "@id": `${SITE_URL}/#barbara-plass`,
      name: "Dra. Bárbara Plass Villanueva",
      jobTitle: "Médico Cirujano · Nutrición Clínica",
      worksFor: { "@id": `${SITE_URL}/#organization` },
      description:
        "Médico Cirujano egresada con distinción máxima de la Universidad del Desarrollo, cursando Magíster en Nutrición Humana en INTA.",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-CL"
      className={`${geistSans.variable} ${geistMono.variable} ${montserrat.variable} ${bebasNeue.variable} h-full`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full">
        <SmoothScrollProvider>
          <Navbar />
          {children}
          <AgendaModal />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

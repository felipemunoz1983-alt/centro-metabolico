import type { Metadata } from "next";
import { EnergySection } from "@/components/sections/EnergySection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { MethodologySection } from "@/components/sections/MethodologySection";
import { StatsSection } from "@/components/sections/StatsSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CTASection } from "@/components/sections/CTASection";
import { Footer } from "@/components/sections/Footer";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Centro Metabólico — Ciencia de Precisión para tu Metabolismo",
  },
  alternates: {
    canonical: `/`,
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: `/`,
    siteName: "Centro Metabólico",
    title: "Centro Metabólico — Ciencia de Precisión para tu Metabolismo",
    description:
      "Evaluaciones metabólicas avanzadas, nutrición de precisión y entrenamiento personalizado en Santiago, Chile.",
    images: [{ url: `/energy.webp`, width: 1200, height: 630, alt: "Centro Metabólico" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Centro Metabólico — Ciencia de Precisión para tu Metabolismo",
    description:
      "Evaluaciones metabólicas avanzadas, nutrición de precisión y entrenamiento personalizado en Santiago.",
    images: [`/energy.webp`],
  },
};

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/#webpage`,
  url: `${SITE_URL}/`,
  name: "Centro Metabólico — Ciencia de Precisión para tu Metabolismo",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  description:
    "Evaluaciones metabólicas avanzadas, nutrición de precisión y entrenamiento personalizado basado en evidencia científica.",
  inLanguage: "es-CL",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <main>
        <EnergySection />
        <ServicesSection />
        <MethodologySection />
        <StatsSection />
        <TeamSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}

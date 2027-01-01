import type { Metadata } from "next";
import { HorarioMamaClient } from "./HorarioMamaClient";
import { FAQ_MAMA, RUTA_MAMA } from "@/lib/mama";
import { SITE_URL } from "@/lib/site";

const URL = `${SITE_URL}${RUTA_MAMA}/`;
const TITULO = "Pilates Reformer con tu bebé en Ñuñoa | Metabolic Pro";
const DESCRIPCION =
  "Vuelve a entrenar con tu bebé desde los 3 meses. Conoce Horario Mamá, nuestras clases de Pilates Reformer en grupos reducidos en Ñuñoa.";
const IMAGEN = { url: "/mama-og.jpg", width: 1200, height: 630, alt: "Mamá sobre un reformer le sonríe a su bebé. Pilates Reformer, Horario Mamá: ven a entrenar con tu bebé" };

export const metadata: Metadata = {
  title: { absolute: TITULO },
  description: DESCRIPCION,
  alternates: { canonical: `${RUTA_MAMA}/` },
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: "Centro Metabólico",
    title: TITULO,
    description: DESCRIPCION,
    url: URL,
    images: [IMAGEN],
  },
  twitter: { card: "summary_large_image", title: TITULO, description: DESCRIPCION, images: [IMAGEN.url] },
};

// Sin precio ni oferta: el servicio todavía no se vende.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Pilates Reformer Horario Mamá",
      serviceType: "Clases de Pilates Reformer postparto con bebé",
      description: DESCRIPCION,
      url: URL,
      image: `${SITE_URL}/mama-og.jpg`,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: { "@type": "City", name: "Ñuñoa, Santiago de Chile" },
      audience: { "@type": "PeopleAudience", audienceType: "Mamás con bebés desde los 3 meses" },
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: FAQ_MAMA.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function HorarioMamaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HorarioMamaClient />
    </>
  );
}

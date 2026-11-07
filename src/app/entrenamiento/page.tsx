import type { Metadata } from "next";
import { EntrenamientoClient } from "./EntrenamientoClient";

export const metadata: Metadata = {
  title: "Entrenamiento",
  description:
    "Fuerza, Funcional, Pilates Reformer, Híbrido y Boxeo Funcional. Clases en grupos reducidos con tecnología de precisión en Centro Metabólico, Santiago.",
  alternates: {
    canonical: "/centro-metabolico/entrenamiento/",
  },
  openGraph: {
    title: "Entrenamiento — Centro Metabólico",
    description:
      "Fuerza, Funcional, Pilates Reformer, Híbrido y Boxeo Funcional. Clases en grupos reducidos con tecnología de precisión.",
    url: "https://felipemunoz1983-alt.github.io/centro-metabolico/entrenamiento/",
    images: [
      {
        url: "/centro-metabolico/entrenamiento_funcional2.webp",
        width: 1200,
        height: 630,
        alt: "Entrenamiento — Centro Metabólico",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Entrenamiento — Centro Metabólico",
    description:
      "Fuerza, Funcional, Pilates Reformer, Híbrido y Boxeo Funcional. Clases en grupos reducidos.",
    images: ["/centro-metabolico/entrenamiento_funcional2.webp"],
  },
};

export default function EntrenamientoPage() {
  return <EntrenamientoClient />;
}

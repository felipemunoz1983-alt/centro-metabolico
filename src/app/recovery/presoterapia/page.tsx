import type { Metadata } from "next";
import { PresoterapiaClient } from "./PresoterapiaClient";

export const metadata: Metadata = {
  title: "Presoterapia — Recuperación Elite",
  description:
    "Compresión neumática secuencial para eliminar lactato, reducir inflamación y activar la circulación. Sesiones de 30 y 45 minutos en Centro Metabólico, Santiago.",
  alternates: {
    canonical: "/recovery/presoterapia/",
  },
  openGraph: {
    title: "Presoterapia — Centro Metabólico",
    description:
      "Compresión neumática secuencial para eliminar lactato, reducir inflamación y activar la circulación en sesiones de 30 y 45 minutos.",
    url: "https://www.metabolicpro.cl/recovery/presoterapia/",
    images: [
      {
        url: "/energy.webp",
        width: 1200,
        height: 630,
        alt: "Presoterapia — Centro Metabólico",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Presoterapia — Centro Metabólico",
    description:
      "Compresión neumática secuencial para eliminar lactato, reducir inflamación y activar la circulación en sesiones de 30 y 45 minutos.",
    images: ["/energy.webp"],
  },
};

export default function PresoterapiaPage() {
  return <PresoterapiaClient />;
}

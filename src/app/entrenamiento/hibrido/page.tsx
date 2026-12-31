import type { Metadata } from "next";
import { HibridoClient } from "./HibridoClient";

export const metadata: Metadata = {
  title: "Entrenamiento Híbrido",
  description:
    "Entrenamiento híbrido estilo Hyrox: fuerza y resistencia en la misma sesión. Corres + estaciones funcionales (trineo, remo, sandbag, wall balls) para mejorar tu capacidad aeróbica, potencia y resistencia. Grupos reducidos.",
  alternates: { canonical: "/entrenamiento/hibrido/" },
  openGraph: {
    title: "Entrenamiento Híbrido — Centro Metabólico",
    description:
      "Fuerza + resistencia en la misma sesión, estilo Hyrox. Acondicionamiento integral en grupos reducidos.",
    url: "https://www.metabolicpro.cl/entrenamiento/hibrido/",
    images: [{ url: "/funcional2.webp", width: 1200, height: 630, alt: "Entrenamiento Híbrido — Centro Metabólico" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Entrenamiento Híbrido — Centro Metabólico",
    description: "Fuerza + resistencia en la misma sesión, estilo Hyrox.",
    images: ["/funcional2.webp"],
  },
};

export default function HibridoPage() {
  return <HibridoClient />;
}

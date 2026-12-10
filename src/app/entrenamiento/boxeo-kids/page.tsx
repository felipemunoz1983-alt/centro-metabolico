import type { Metadata } from "next";
import { BoxeoKidsClient } from "./BoxeoKidsClient";

export const metadata: Metadata = {
  title: "Boxeo Kids",
  description:
    "Boxeo para niños y niñas en grupos reducidos: técnica, coordinación y confianza, con un profesor en cada clase. Inscripciones abiertas.",
  alternates: { canonical: "/entrenamiento/boxeo-kids/" },
  openGraph: {
    title: "Boxeo Kids — Centro Metabólico",
    description: "Boxeo para niños y niñas: técnica, coordinación y confianza. Inscripciones abiertas.",
    url: "https://www.metabolicpro.cl/entrenamiento/boxeo-kids/",
  },
  twitter: {
    card: "summary",
    title: "Boxeo Kids — Centro Metabólico",
    description: "Boxeo para niños y niñas: técnica, coordinación y confianza. Inscripciones abiertas.",
  },
};

export default function BoxeoKidsPage() {
  return <BoxeoKidsClient />;
}

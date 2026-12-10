import type { Metadata } from "next";
import { BoxeoKidsClient } from "./BoxeoKidsClient";

export const metadata: Metadata = {
  title: "Boxeo Kids",
  description:
    "Boxeo para niños y niñas: martes y jueves 18:00, $15.000 al mes por 8 clases. Técnica, coordinación y confianza en grupos reducidos, con un profesor en cada clase.",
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

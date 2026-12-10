import type { Metadata } from "next";
import { BoxeoKidsClient } from "./BoxeoKidsClient";

export const metadata: Metadata = {
  title: "Boxeo Kids",
  description:
    "Boxeo Kids desde los 12 años: martes y jueves 18:00, $20.000 al mes por 8 clases. Técnica, coordinación y confianza en grupos reducidos, con un profesor en cada clase.",
  alternates: { canonical: "/entrenamiento/boxeo-kids/" },
  openGraph: {
    title: "Boxeo Kids — Centro Metabólico",
    description: "Desde los 12 años · martes y jueves 18:00 · $20.000 al mes por 8 clases.",
    url: "https://www.metabolicpro.cl/entrenamiento/boxeo-kids/",
    images: [{ url: "/boxeo-kids-og.jpg", width: 1200, height: 1200, alt: "Boxeo Kids desde los 12 años — Centro Metabólico" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Boxeo Kids — Centro Metabólico",
    description: "Desde los 12 años · martes y jueves 18:00 · $20.000 al mes por 8 clases.",
    images: ["/boxeo-kids-og.jpg"],
  },
};

export default function BoxeoKidsPage() {
  return <BoxeoKidsClient />;
}

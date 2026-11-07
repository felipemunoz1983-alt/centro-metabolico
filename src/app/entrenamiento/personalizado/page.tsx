import type { Metadata } from "next";
import { RedirectTo } from "@/components/ui/RedirectTo";

const BASE_PATH = "/centro-metabolico";

/*
  El Entrenamiento Personalizado (1 a 1, $200.000 al mes) ya no se ofrece.
  La ruta NO se borra: estaba enlazada desde la portada de entrenamiento y
  puede estar en mensajes, publicaciones o resultados de Google. Un 404 manda
  a esa gente a ninguna parte; esto la deja en las clases, que es lo que sí hay.

  `index: false, follow: true` para que Google la saque del indice sin perder
  el enlace hacia el destino, igual que /evaluaciones/metabolica.
*/
export const metadata: Metadata = {
  title: "Entrenamiento — Centro Metabólico",
  description:
    "El entrenamiento personalizado uno a uno ya no está disponible. Revisa las clases de Fuerza, Funcional, Pilates Reformer, Híbrido y Boxeo Funcional.",
  alternates: { canonical: `${BASE_PATH}/entrenamiento/` },
  robots: { index: false, follow: true },
};

export default function PersonalizadoPage() {
  return <RedirectTo to="/entrenamiento" label="Entrenamiento" />;
}

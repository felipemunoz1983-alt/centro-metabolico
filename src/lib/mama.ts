import { WHATSAPP } from "@/lib/contacto";

/**
 * Pilates Reformer · Horario Mamá: qué está aprobado para publicarse.
 *
 * `PREVIA` (NEXT_PUBLIC_MAMA_PREVIEW=1) enciende todo para revisar la página
 * completa; el sitio publicado no la usa. Al aprobar algo, cambiarlo a `true`.
 */
const PREVIA = process.env.NEXT_PUBLIC_MAMA_PREVIEW === "1";
/** Cambiar a `true` cuando los precios tengan aprobación comercial. */
const PRECIOS_APROBADOS = false;

export const MAMA = {
  previa: PREVIA,
  precios: PRECIOS_APROBADOS || PREVIA,
  /** Espacios individuales para bebés instalados y revisados en la sala. */
  sala: PREVIA,
  /** Compra con Webpay en la agenda. Exige activar antes los planes allá. */
  compraOnline: false,
};

export const RUTA_MAMA = "/pilates-reformer-mama-bebe";

export type PlanMama = { clases: number; precio: number; destacado?: boolean; detalle: string[] };

/**
 * Valores propuestos, editables aquí. Deben coincidir con los de la agenda.
 * Sin aprobación la lista queda vacía: así el precio no viaja en el código publicado.
 */
export const PLANES_MAMA: PlanMama[] = !PRECIOS_APROBADOS && process.env.NEXT_PUBLIC_MAMA_PREVIEW !== "1" ? [] : [
  {
    clases: 8,
    precio: 89900,
    detalle: ["8 sesiones de Pilates Reformer", "2 clases por semana", "Grupos reducidos", "Asistencia con tu bebé"],
  },
  {
    clases: 16,
    precio: 169900,
    destacado: true,
    detalle: [
      "16 sesiones de Pilates Reformer",
      "Programa de 8 semanas",
      "2 clases por semana",
      "Grupos reducidos",
      "Asistencia con tu bebé",
    ],
  },
];

const wa = (texto: string) => `${WHATSAPP}?text=${encodeURIComponent(texto)}`;

export const WA_DUDAS = wa(
  "Hola, me interesa Pilates Reformer Horario Mamá. Me gustaría conocer los horarios, valores y requisitos para asistir con mi bebé.",
);
export const WA_ESPERA = wa(
  "Hola, quiero sumarme a la lista de espera de Pilates Reformer Horario Mamá.",
);
export const waPlanMama = (clases: number) =>
  wa(`Hola, me interesa el plan de ${clases} clases de Pilates Reformer Horario Mamá.`);

export const COMPRA_MAMA = "https://agenda.metabolicpro.cl/reservar?cat=horario-mama";

export const FAQ_MAMA = [
  {
    q: "¿Desde qué edad puedo venir con mi bebé?",
    a: "Desde los 3 meses y mientras todavía no se desplace de forma autónoma, según las condiciones de ingreso del programa.",
  },
  {
    q: "¿Necesito experiencia en Pilates?",
    a: "No. Los ejercicios se adaptan a tu nivel y condición física.",
  },
  {
    q: "¿Qué pasa si mi bebé llora?",
    a: "Puedes detenerte y atenderlo cuando lo necesites. Entendemos que cada bebé tiene sus propios tiempos.",
  },
  {
    q: "¿Puedo amamantar durante la clase?",
    a: "Puedes hacer una pausa para alimentar a tu bebé y continuar cuando estés preparada.",
  },
  {
    q: "¿Mi bebé participa en los ejercicios de reformer?",
    a: "No. El reformer es utilizado exclusivamente por la mamá. Los momentos de interacción se realizan fuera de la máquina.",
  },
  {
    q: "¿Puedo asistir si tuve una cesárea?",
    a: "La incorporación dependerá de tu recuperación individual y de la evaluación o autorización profesional que corresponda.",
  },
  {
    q: "¿Qué debo llevar?",
    a: "Ropa cómoda, calcetines antideslizantes, agua y los elementos que habitualmente necesitas para atender a tu bebé.",
  },
  {
    q: "¿Qué ocurre cuando mi bebé comienza a gatear?",
    a: "Por las características de los equipos, esta modalidad está pensada para bebés que aún no se desplazan de forma autónoma. Podremos orientarte sobre otras alternativas disponibles.",
  },
  {
    q: "¿Quién cuida a mi bebé durante la clase?",
    a: "Tu bebé permanece cerca y bajo tu responsabilidad. Puedes interrumpir el entrenamiento para atenderlo en cualquier momento.",
  },
  {
    q: "¿Dónde se realizan las clases?",
    a: "En Centro Metabólico: Suárez Mujica 950, Ñuñoa, Santiago.",
  },
];

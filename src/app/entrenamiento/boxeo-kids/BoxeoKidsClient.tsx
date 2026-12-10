"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { StickyAgendar } from "@/components/ui/StickyAgendar";
import { WHATSAPP } from "@/lib/contacto";

/*
  Boxeo Kids — página de lanzamiento (inscripciones abiertas).

  Todavía NO hay horarios, edades ni valores confirmados: la página no los
  inventa. Lo que falta se resuelve por WhatsApp, con el mensaje ya escrito
  para el apoderado. Cuando estén los datos:
    · HORARIOS / EDADES / VALOR abajo, y el bloque "Horarios y valores".
    · La tarjeta de /entrenamiento (cards → id "boxeo-kids") y la parrilla.
    · Foto: hoy no hay una de niños; se usa el degradado de marca, no la de
      adultos de Boxeo Funcional, para no mostrar algo que no es.
*/

const ROJO = "#DC2626";
const AMBAR = "#F59E0B";

const AGENDA_URL = `${WHATSAPP}?text=${encodeURIComponent(
  "Hola, quiero inscribir a mi hijo/a en Boxeo Kids. ¿Me cuentas horarios, edades y valores?",
)}`;

const QUE_TRABAJAN = [
  {
    titulo: "Coordinación y reacción",
    texto: "Combinaciones de golpes y desplazamientos que obligan a pensar y moverse a la vez.",
  },
  {
    titulo: "Confianza",
    texto: "Aprender una técnica de verdad y ver que cada clase sale un poco mejor.",
  },
  {
    titulo: "Disciplina y respeto",
    texto: "Turnos, normas del gimnasio y escuchar al profesor: el boxeo se aprende con orden.",
  },
  {
    titulo: "Movimiento y energía",
    texto: "Actividad física intensa y entretenida, lejos de las pantallas.",
  },
];

const COMO_ES = [
  "Grupos reducidos, para que el profesor corrija a cada niño",
  "Un profesor presente durante toda la clase",
  "Técnica real: guardia, golpes básicos y trabajo de pies",
  "Trabajo al saco y a manoplas dentro de juegos y circuitos",
];

const aparecer = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export function BoxeoKidsClient() {
  return (
    <div className="bg-[#0A0A0A] text-white">
      <StickyAgendar href={AGENDA_URL} color={ROJO} />

      {/* ── Portada ── */}
      <section
        className="relative overflow-hidden px-6 pb-20 pt-32 text-center sm:pt-40"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(220,38,38,0.35) 0%, rgba(10,10,10,0) 70%), radial-gradient(ellipse 60% 40% at 80% 100%, rgba(245,158,11,0.18) 0%, rgba(10,10,10,0) 70%)",
        }}
      >
        <motion.div {...aparecer} className="mx-auto max-w-3xl">
          <span
            className="mb-6 inline-block rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest"
            style={{ backgroundColor: "rgba(0,0,0,0.55)", color: AMBAR, border: "1px solid rgba(245,158,11,0.55)" }}
          >
            Boxeo Kids · Inscripciones abiertas
          </span>
          <h1
            className="text-5xl leading-[1.0] sm:text-6xl md:text-7xl"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "0.02em" }}
          >
            Boxeo para<br />
            <span style={{ color: ROJO }}>niños y niñas.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[46ch] text-base leading-relaxed text-white/70 md:text-lg">
            Técnica de boxeo, coordinación y confianza en grupos reducidos, con un profesor en cada clase.
          </p>
          <a
            href={AGENDA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex min-h-[52px] items-center gap-2 rounded-2xl px-8 py-4 text-base font-bold text-white"
            style={{ backgroundColor: ROJO, boxShadow: "0 0 40px rgba(220,38,38,0.4)" }}
          >
            Reservar cupo por WhatsApp →
          </a>
        </motion.div>
      </section>

      {/* ── Qué trabajan ── */}
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <motion.div {...aparecer}>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest" style={{ color: ROJO }}>
              Qué trabajan
            </p>
            <h2
              className="mb-10 text-4xl md:text-5xl"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "0.02em", lineHeight: 1.1 }}
            >
              Mucho más que<br />pegarle al saco.
            </h2>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2">
            {QUE_TRABAJAN.map((q, i) => (
              <motion.div
                key={q.titulo}
                {...aparecer}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl p-6"
                style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.10)" }}
              >
                <p className="text-lg font-bold" style={{ color: AMBAR }}>
                  {q.titulo}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/70">{q.texto}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Cómo es la clase ── */}
      <section className="px-6 py-16 sm:py-20" style={{ backgroundColor: "#111111" }}>
        <motion.div {...aparecer} className="mx-auto max-w-3xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest" style={{ color: ROJO }}>
            Cómo es la clase
          </p>
          <h2
            className="mb-8 text-4xl md:text-5xl"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "0.02em", lineHeight: 1.1 }}
          >
            Aprenden jugando,<br />con técnica de verdad.
          </h2>
          <ul className="space-y-3">
            {COMO_ES.map((b) => (
              <li key={b} className="flex items-start gap-3 text-base leading-relaxed text-white/85">
                <span className="mt-0.5 shrink-0 font-bold" style={{ color: ROJO }}>
                  ✓
                </span>
                {b}
              </li>
            ))}
          </ul>
        </motion.div>
      </section>

      {/* ── Horarios y valores ── */}
      <section className="px-6 py-16 sm:py-24">
        <motion.div
          {...aparecer}
          className="mx-auto max-w-3xl rounded-3xl p-8 text-center sm:p-12"
          style={{
            background: "linear-gradient(135deg, rgba(220,38,38,0.20), rgba(245,158,11,0.08))",
            border: "1px solid rgba(220,38,38,0.45)",
          }}
        >
          <p className="mb-3 text-sm font-bold uppercase tracking-widest" style={{ color: AMBAR }}>
            Horarios y valores
          </p>
          <h2
            className="text-4xl md:text-5xl"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "0.02em", lineHeight: 1.1 }}
          >
            Estamos armando<br />los grupos.
          </h2>
          <p className="mx-auto mt-5 max-w-[48ch] text-base leading-relaxed text-white/75">
            Escríbenos por WhatsApp y te contamos horarios, edades y valores. Así reservas el cupo de tu hijo o hija antes de que se llenen.
          </p>
          <a
            href={AGENDA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-[52px] items-center gap-2 rounded-2xl px-8 py-4 text-base font-bold text-white"
            style={{ backgroundColor: ROJO, boxShadow: "0 0 32px rgba(220,38,38,0.35)" }}
          >
            Reservar cupo por WhatsApp →
          </a>
          <p className="mt-6 text-sm text-white/55">
            ¿Buscas boxeo para adultos?{" "}
            <Link href="/entrenamiento/boxeo/" className="font-semibold underline underline-offset-2" style={{ color: ROJO }}>
              Conoce Boxeo Funcional →
            </Link>
          </p>
        </motion.div>
      </section>
    </div>
  );
}

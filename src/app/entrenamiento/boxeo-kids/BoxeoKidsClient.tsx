"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { StickyAgendar } from "@/components/ui/StickyAgendar";
import { WHATSAPP } from "@/lib/contacto";
import { horarioCorto, respaldo, useClases } from "@/lib/horarios";

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/*
  Boxeo Kids — inscripciones abiertas.

  Horario: lo entrega la agenda · desde los 12 años · $20.000 al mes por
  niño, 8 clases. Plan propio (no son los planes de adultos): se paga con
  Webpay en la agenda (PAGO_URL), que carga créditos que SOLO sirven para
  Boxeo Kids. WhatsApp queda como segunda opción para quien quiera consultar.

  Foto: recorte SIN texto del flyer 4:5 de difusión (public/boxeo-kids.webp);
  el flyer completo 1:1 es la vista previa al compartir (boxeo-kids-og.jpg).
  Si cambian horario, edad o valor: las constantes de abajo, la tarjeta de
  /entrenamiento (id "boxeo-kids"), la parrilla, page.tsx y llms.txt.
*/

const ROJO = "#DC2626";
const AMBAR = "#F59E0B";

const IMG = `${BP}/boxeo-kids.webp`;
/** Solo respaldo (y HTML inicial): los horarios vigentes los entrega la agenda. */
const RESPALDO = respaldo("BOXEO_KIDS", [[[2, 4], ["18:00"]]]);
const EDAD = "Desde los 12 años";
const VALOR = "$20.000";
const CLASES_MES = 8;
const POR_CLASE = "$2.500";

/** Compra del plan de Boxeo Kids con Webpay en la agenda (solo ese plan). */
const PAGO_URL = "https://agenda.metabolicpro.cl/reservar?cat=boxeo-kids";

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
  const clases = useClases("BOXEO_KIDS", RESPALDO);
  const horario = horarioCorto(clases, true) || "horario por confirmar";
  const veces = new Set(clases.map((c) => c.weekday)).size;
  const agendaUrl = `${WHATSAPP}?text=${encodeURIComponent(
    `Hola, quiero inscribir a mi hijo/a en Boxeo Kids (${horario}). ¿Me cuentas cómo reservar el cupo?`,
  )}`;
  return (
    <div className="bg-[#0A0A0A] text-white">
      <StickyAgendar href={PAGO_URL} color={ROJO} />

      {/* ── Portada ── */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden px-6 pb-20 pt-32 text-center sm:pt-40">
        {/* Foto de fondo + velos para que el texto se lea sobre cualquier zona. */}
        <Image
          src={IMG}
          alt="Alumna de Boxeo Kids golpeando manoplas con su profesora"
          fill
          priority
          className="object-cover"
          style={{ objectPosition: "35% 40%" }}
          sizes="100vw"
        />
        <div className="pointer-events-none absolute inset-0 bg-black/60" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.15) 40%, rgba(10,10,10,0.9) 100%)" }}
        />
        <motion.div {...aparecer} className="relative mx-auto max-w-3xl">
          <span
            className="mb-6 inline-block rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest"
            style={{ backgroundColor: "rgba(0,0,0,0.55)", color: AMBAR, border: "1px solid rgba(245,158,11,0.55)", backdropFilter: "blur(4px)" }}
          >
            Boxeo Kids · Inscripciones abiertas
          </span>
          <h1
            className="text-5xl leading-[1.0] sm:text-6xl md:text-7xl"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "0.02em", textShadow: "0 2px 20px rgba(0,0,0,0.9)" }}
          >
            Boxeo desde<br />
            <span style={{ color: ROJO }}>los 12 años.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[46ch] text-base leading-relaxed text-white/80 md:text-lg" style={{ textShadow: "0 1px 10px rgba(0,0,0,0.8)" }}>
            Técnica de boxeo, coordinación y confianza en grupos reducidos, con un profesor en cada clase.
          </p>
          <p className="mt-5 text-base font-semibold text-white" style={{ textShadow: "0 1px 10px rgba(0,0,0,0.8)" }}>
            <span className="inline-block first-letter:uppercase">{horario}</span> · <span style={{ color: AMBAR }}>{VALOR} al mes</span>
          </p>
          <div className="mt-10 flex flex-col items-center gap-3">
            <a
              href={PAGO_URL}
              className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl px-8 py-4 text-base font-bold text-white"
              style={{ backgroundColor: ROJO, boxShadow: "0 0 40px rgba(220,38,38,0.4)" }}
            >
              Inscribir y pagar con Webpay →
            </a>
            <a
              href={agendaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-sm font-semibold text-white/80 underline underline-offset-4"
            >
              Prefiero consultar por WhatsApp
            </a>
          </div>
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
            {veces === 2 ? <>Dos veces<br />por semana.</> : <>Horario<br />de clases.</>}
          </h2>

          <div className="mx-auto mt-8 grid max-w-md gap-3 text-left sm:grid-cols-2">
            <div className="rounded-2xl p-5" style={{ backgroundColor: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.12)" }}>
              <p className="text-xs font-bold uppercase tracking-widest text-white/55">Horario</p>
              <p className="mt-2 text-xl font-bold first-letter:uppercase" style={{ color: AMBAR }}>{horario}</p>
            </div>
            <div className="rounded-2xl p-5" style={{ backgroundColor: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.12)" }}>
              <p className="text-xs font-bold uppercase tracking-widest text-white/55">Valor por niño</p>
              <p className="mt-2 text-3xl font-extrabold" style={{ color: AMBAR }}>
                {VALOR}
                <span className="ml-1 text-sm font-semibold text-white/60">/mes</span>
              </p>
              <p className="mt-1 text-sm text-white/75">
                {CLASES_MES} clases al mes · {POR_CLASE} por clase
              </p>
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-[48ch] text-base leading-relaxed text-white/75">
            {EDAD}. Cupos limitados: inscribe y paga con Webpay, y con el correo de la
            inscripción tu hijo o hija reserva sus clases desde la app.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <a
              href={PAGO_URL}
              className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl px-8 py-4 text-base font-bold text-white"
              style={{ backgroundColor: ROJO, boxShadow: "0 0 32px rgba(220,38,38,0.35)" }}
            >
              Inscribir y pagar con Webpay →
            </a>
            <a
              href={agendaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-sm font-semibold text-white/80 underline underline-offset-4"
            >
              Prefiero consultar por WhatsApp
            </a>
          </div>
          <p className="mt-6 text-sm text-white/55">
            ¿Buscas entrenamiento para adultos?{" "}
            <Link href="/entrenamiento/" className="font-semibold underline underline-offset-2" style={{ color: ROJO }}>
              Conoce todas las clases →
            </Link>
          </p>
        </motion.div>
      </section>
    </div>
  );
}

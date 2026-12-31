"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { StickyAgendar } from "@/components/ui/StickyAgendar";

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
import { waPlan, CLASES_URL } from "@/lib/contacto";
import { resumirHorario, resumirTardes, useClases, type Clase } from "@/lib/horarios";

const AGENDA_URL = waPlan("Pilates Reformer");
const PILATES = "#EC4899";

/** Solo respaldo (y HTML inicial): los horarios vigentes los entrega la agenda. */
const RESPALDO: Clase[] = (
  [
    [[1, 2, 3, 4, 5], ["08:30", "09:30", "10:30"]],
    [[5], ["11:00"]],
    [[2, 4, 5], ["18:00", "19:00"]],
    [[2, 4], ["20:00"]],
    [[6], ["09:00", "10:00", "11:00"]],
    [[0], ["10:00", "11:00"]],
  ] as [number[], string[]][]
).flatMap(([dias, horas]) =>
  dias.flatMap((weekday) => horas.map((time) => ({ program: "PILATES", weekday, time }))),
);

function interp(p: number, ins: number[], outs: number[]): number {
  const n = ins.length;
  if (p <= ins[0]) return outs[0];
  if (p >= ins[n - 1]) return outs[n - 1];
  for (let i = 0; i < n - 1; i++) {
    if (p >= ins[i] && p <= ins[i + 1]) {
      const t = (p - ins[i]) / (ins[i + 1] - ins[i]);
      return outs[i] + t * (outs[i + 1] - outs[i]);
    }
  }
  return outs[n - 1];
}

export function PilatesClient() {
  const clases = useClases("PILATES", RESPALDO);
  const horario = resumirHorario(clases);
  const tardes = resumirTardes(clases);
  const heroRef  = useRef<HTMLElement>(null);
  const descRef  = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLDivElement>(null);
  const darkRef  = useRef<HTMLDivElement>(null);
  const vigRef   = useRef<HTMLDivElement>(null);
  const p1Ref    = useRef<HTMLDivElement>(null);
  const p2Ref    = useRef<HTMLDivElement>(null);
  const p3Ref    = useRef<HTMLDivElement>(null);
  const hintRef  = useRef<HTMLDivElement>(null);
  const blk1Ref  = useRef<HTMLDivElement>(null);
  const blk2Ref  = useRef<HTMLDivElement>(null);
  const imgYRef  = useRef<HTMLDivElement>(null);
  const rafRef   = useRef(0);

  useEffect(() => {
    const tick = () => {
      const hero = heroRef.current;
      if (hero) {
        const rect = hero.getBoundingClientRect();
        const scrollable = Math.max(1, hero.offsetHeight - window.innerHeight);
        const sp = Math.max(0, Math.min(1, -rect.top / scrollable));

        if (bgImgRef.current) bgImgRef.current.style.transform = `scale(${interp(sp, [0,1], [1.0,1.45])}) translateZ(0)`;
        // La foto es un estudio luminoso: el velo arranca más suave que en las
        // otras disciplinas para no apagar la luz natural, y solo cierra al
        // final, cuando el panel de precio necesita contraste.
        if (darkRef.current)  darkRef.current.style.opacity  = String(interp(sp, [0,0.15,0.55,1], [0.34,0.28,0.32,0.62]));
        if (vigRef.current)   vigRef.current.style.opacity   = String(interp(sp, [0,0.3,0.6,1], [0.32,0.12,0.22,0.80]));
        if (p1Ref.current) {
          p1Ref.current.style.opacity   = String(interp(sp, [0,0.25,0.38], [1,1,0]));
          p1Ref.current.style.transform = `translateY(${interp(sp, [0,0.38], [0,-60])}px)`;
        }
        if (p2Ref.current) {
          p2Ref.current.style.opacity   = String(interp(sp, [0.38,0.50,0.65,0.74], [0,1,1,0]));
          p2Ref.current.style.transform = `translateY(${interp(sp, [0.38,0.74], [60,-60])}px)`;
        }
        if (p3Ref.current) {
          p3Ref.current.style.opacity   = String(interp(sp, [0.74,0.85,1], [0,1,1]));
          p3Ref.current.style.transform = `translateY(${interp(sp, [0.74,0.85], [60,0])}px)`;
        }
        if (hintRef.current) hintRef.current.style.opacity = String(interp(sp, [0,0.10], [0.8,0]));
      }

      const desc = descRef.current;
      if (desc) {
        const rect = desc.getBoundingClientRect();
        const scrollable = Math.max(1, desc.offsetHeight - window.innerHeight);
        const dp = Math.max(0, Math.min(1, -rect.top / scrollable));
        if (blk1Ref.current) {
          blk1Ref.current.style.opacity   = String(interp(dp, [0,0.15,0.35,0.50], [0,1,1,0]));
          blk1Ref.current.style.transform = `translateY(${interp(dp, [0,0.15,0.50], [40,0,-30])}px)`;
        }
        if (blk2Ref.current) {
          blk2Ref.current.style.opacity   = String(interp(dp, [0.50,0.65,1], [0,1,1]));
          blk2Ref.current.style.transform = `translateY(${interp(dp, [0.50,0.65,1], [40,0,0])}px)`;
        }
        if (imgYRef.current) imgYRef.current.style.transform = `translateY(${interp(dp, [0,1], [80,-80])}px) scale(1.15)`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div>
      <StickyAgendar href={AGENDA_URL} color={PILATES} />

      <section ref={heroRef} style={{ height: "320vh" }} className="relative">
        <div className="sticky top-0 h-screen min-h-[100svh] overflow-hidden bg-[#0A0A0A]" style={{ transform: "translateZ(0)" }}>
          <div ref={bgImgRef} className="absolute inset-0" style={{ transformOrigin: "60% 35%", willChange: "transform" }}>
            <Image src={`${BP}/pilates.webp`} alt="Clase de Pilates Reformer en estudio luminoso" fill priority className="object-cover" style={{ objectPosition: "62% 40%" }} sizes="100vw" />
          </div>
          <div ref={darkRef} className="absolute inset-0 pointer-events-none bg-black" style={{ opacity: 0.34 }} />
          <div ref={vigRef}  className="absolute inset-0 pointer-events-none" style={{ opacity: 0.32, background: "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 0%, rgba(0,0,0,0.95) 100%)" }} />
          <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, transparent 18%, transparent 82%, rgba(0,0,0,0.8) 100%)" }} />

          <div ref={p1Ref} className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none" style={{ opacity: 1, willChange: "opacity, transform" }}>
            <span className="mb-5 rounded-full px-6 py-2.5 text-lg md:text-2xl font-bold tracking-widest uppercase" style={{ backgroundColor: "rgba(236,72,153,0.32)", color: "#ffffff", border: "1px solid rgba(236,72,153,0.6)", textShadow: "0 2px 14px rgba(0,0,0,0.65)" }}>Pilates Reformer</span>
            <h1 className="text-4xl sm:text-5xl leading-[1.0] text-white md:text-7xl lg:text-8xl" style={{ fontFamily: "var(--font-display)", letterSpacing: "0.02em", textShadow: "0 2px 20px rgba(0,0,0,0.95), 0 4px 40px rgba(0,0,0,0.9)" }}>
              Fuerza que nace<br /><span style={{ color: PILATES }}>del centro.</span>
            </h1>
            <p className="mt-6 max-w-[44ch] text-base leading-relaxed md:text-lg" style={{ color: "rgba(255,255,255,0.65)" }}>
              Control, core y postura.<br />Bajo impacto, alta exigencia.
            </p>
          </div>

          <div ref={p2Ref} className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none" style={{ opacity: 0, transform: "translateY(60px)", willChange: "opacity, transform" }}>
            <span className="mb-5 rounded-full px-6 py-2.5 text-lg md:text-2xl font-bold tracking-widest uppercase" style={{ backgroundColor: "rgba(236,72,153,0.32)", color: "#ffffff", border: "1px solid rgba(236,72,153,0.6)", textShadow: "0 2px 14px rgba(0,0,0,0.65)" }}>Grupos reducidos</span>
            <h2 className="text-4xl sm:text-5xl leading-[1.0] text-white md:text-7xl lg:text-8xl" style={{ fontFamily: "var(--font-display)", letterSpacing: "0.02em", textShadow: "0 2px 20px rgba(0,0,0,0.95), 0 4px 40px rgba(0,0,0,0.9)" }}>
              Cada repetición,<br /><span style={{ color: PILATES }}>corregida.</span>
            </h2>
            <p className="mt-6 max-w-[44ch] text-base leading-relaxed md:text-lg" style={{ color: "rgba(255,255,255,0.65)" }}>
              Pocas personas por clase.<br />El profesor corrige en el movimiento, no después.
            </p>
          </div>

          <div ref={p3Ref} className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center" style={{ opacity: 0, transform: "translateY(60px)", willChange: "opacity, transform" }}>
            <h2 className="text-4xl sm:text-5xl leading-[1.0] text-white md:text-7xl lg:text-8xl" style={{ fontFamily: "var(--font-display)", letterSpacing: "0.02em", textShadow: "0 2px 20px rgba(0,0,0,0.95), 0 4px 40px rgba(0,0,0,0.9)" }}>
              Empieza cuando<br /><span style={{ color: PILATES }}>quieras.</span>
            </h2>
            <p className="mt-6 mb-8 max-w-[46ch] text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
              Parte el lunes 11 de enero · reservas abiertas{tardes && <><br />Clases en la mañana y en la tarde ({tardes})</>}
            </p>
            <motion.a href={AGENDA_URL} className="inline-flex items-center gap-2 rounded-2xl px-10 py-4 text-base font-bold text-white" style={{ backgroundColor: PILATES }} whileHover={{ scale: 1.05, boxShadow: "0 0 48px rgba(236,72,153,0.6)" }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
              Agendar Pilates Reformer →
            </motion.a>
          </div>

          <div ref={hintRef} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none" style={{ opacity: 0.8 }}>
            <span className="text-[9px] tracking-[0.25em] uppercase text-white/50">Scroll</span>
            <div className="h-7 w-px" style={{ background: `linear-gradient(to bottom, ${PILATES}99, transparent)` }} />
          </div>
        </div>
      </section>

      <section ref={descRef} className="relative bg-[#0A0A0A]" style={{ height: "200vh" }}>
        <div className="sticky top-0 h-screen min-h-[100svh] flex items-center overflow-hidden bg-[#0A0A0A]" style={{ transform: "translateZ(0)" }}>
          <div className="relative z-10 flex h-full w-full lg:w-1/2 flex-col justify-center px-6 sm:px-10 md:px-16">
            <div ref={blk1Ref} className="absolute inset-x-6 sm:inset-x-10 md:inset-x-16" style={{ opacity: 0, willChange: "opacity, transform" }}>
              <p className="mb-4 text-lg font-bold uppercase tracking-widest" style={{ color: PILATES }}>El método</p>
              <h3 className="mb-6 text-4xl text-white md:text-5xl" style={{ fontFamily: "var(--font-display)", letterSpacing: "0.02em", lineHeight: "1.1" }}>Control antes<br />que carga.</h3>
              <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
                Trabajo profundo de centro, movilidad y respiración sobre reformer: la resistencia
                la ponen los resortes, no el peso, así que exige control sin castigar articulaciones.
                Por eso sirve igual si vuelves de una lesión o si ya compites y te falta base.
              </p>
            </div>

            <div ref={blk2Ref} className="absolute inset-x-6 sm:inset-x-10 md:inset-x-16" style={{ opacity: 0, willChange: "opacity, transform" }}>
              <p className="mb-3 text-lg font-bold uppercase tracking-widest" style={{ color: PILATES }}>Planes</p>
              <h3 className="mb-5 text-4xl text-white md:text-5xl" style={{ fontFamily: "var(--font-display)", letterSpacing: "0.02em", lineHeight: "1.1" }}>Tu plan sirve<br />en toda clase.</h3>

              <div className="mb-4 flex items-center gap-3 rounded-xl px-4 py-3" style={{ backgroundColor: "rgba(236,72,153,0.10)", border: "1px solid rgba(236,72,153,0.30)" }}>
                <span className="shrink-0 text-base font-bold" style={{ color: PILATES }}>✓</span>
                <p className="text-sm leading-snug" style={{ color: "rgba(255,255,255,0.85)" }}>
                  Desde el plan Trimestral incluye evaluación{" "}
                  <img src={`${BP}/inbody-logo.png`} alt="InBody" className="inline-block align-[-0.12em]" style={{ height: "1.05em", width: "auto", filter: "brightness(0) invert(1)" }} /> para medir tu progreso.
                </p>
              </div>

              <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: "rgba(255,255,255,0.4)" }}>Plan mensual · sin compromiso · sirve en todas las disciplinas</p>
              <ul className="mb-4 space-y-2.5">
                {[
                  { freq: "4 clases", clases: "al mes", precio: "$50.000" },
                  { freq: "8 clases", clases: "al mes", precio: "$70.000" },
                  { freq: "12 clases", clases: "al mes", precio: "$80.000" },
                ].map(plan => (
                  <li key={plan.freq} className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2 text-base">
                    <span className="flex items-center gap-3">
                      <span className="shrink-0" style={{ color: PILATES }}>✓</span>
                      <span className="font-semibold text-white">{plan.freq}</span>
                      <span className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>{plan.clases}</span>
                    </span>
                    <span className="font-bold" style={{ color: PILATES }}>{plan.precio}<span className="ml-0.5 text-xs font-normal" style={{ color: "rgba(255,255,255,0.4)" }}>/mes</span></span>
                  </li>
                ))}
              </ul>

              <div className="relative mb-4 overflow-hidden rounded-2xl px-5 py-4" style={{ background: "linear-gradient(135deg, rgba(236,72,153,0.20), rgba(236,72,153,0.05))", border: "1px solid rgba(236,72,153,0.5)", boxShadow: "0 0 44px rgba(236,72,153,0.20)" }}>
                <span className="mb-2.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white" style={{ backgroundColor: PILATES }}>★ Mejor valor</span>
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="text-lg font-bold text-white">Plan Anual</p>
                    <p className="text-sm" style={{ color: "rgba(255,255,255,0.65)" }}>8 clases al mes · compromiso 12 meses</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-2xl font-extrabold leading-none" style={{ color: PILATES }}>$57.000</p>
                    <p className="mt-1 text-[11px]" style={{ color: "rgba(255,255,255,0.5)" }}>por mes</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3 text-sm">
                  <span className="font-semibold text-white">Equivale a $7.125 por clase</span>
                  <span className="rounded-md px-2 py-0.5 text-xs font-bold" style={{ backgroundColor: "rgba(236,72,153,0.22)", color: PILATES }}>Ahorras $13.000 al mes</span>
                  {/*
                    Webpay no tiene suscripcion: el plan se cobra entero de
                    una vez. Sin esta linea, "$57.000 por mes" hacia esperar
                    una mensualidad y el total aparecia recien en la pasarela.
                  */}
                  <span className="w-full text-[12.5px]" style={{ color: "rgba(255,255,255,0.6)" }}>
                    Se cobra el año completo en un solo pago: <span className="font-semibold text-white">$684.000</span>
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a href={AGENDA_URL} className="inline-flex items-center gap-2 rounded-2xl px-8 py-4 text-base font-bold text-white" style={{ backgroundColor: PILATES, boxShadow: "0 0 32px rgba(236,72,153,0.35)" }}>Agendar Pilates Reformer →</a>
                <Link href="/entrenamiento#planes" className="inline-flex min-h-[44px] items-center text-sm font-semibold" style={{ color: "rgba(255,255,255,0.6)" }}>
                  Ver los 4 compromisos →
                </Link>
                <a href={CLASES_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-sm font-semibold underline underline-offset-2" style={{ color: PILATES }}>
                  ¿Ya tienes plan? Reserva tu clase →
                </a>
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative h-full flex-1 overflow-hidden">
            <div ref={imgYRef} className="absolute inset-0" style={{ willChange: "transform" }}>
              <Image src={`${BP}/pilates-estiramiento.webp`} alt="Estiramiento sobre reformer en el estudio" fill className="object-cover" style={{ objectPosition: "64% 45%" }} sizes="50vw" />
            </div>
            <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to right, rgba(10,10,10,1) 0%, rgba(10,10,10,0.3) 30%, transparent 60%)" }} />
          </div>
        </div>
      </section>

      <section id="horarios" className="bg-[#0A0A0A] px-4 py-16 sm:px-10 md:py-24">
        <div className="mx-auto max-w-[820px]">
          <h2 className="text-4xl text-white md:text-5xl" style={{ fontFamily: "var(--font-display)", letterSpacing: "0.02em", lineHeight: "1.1" }}>Horarios de Pilates</h2>
          <p className="mb-6 mt-3 text-base" style={{ color: "rgba(255,255,255,0.7)" }}>
            Desde el lunes 11 de enero. Cada clase dura 60 minutos.
          </p>
          <table className="w-full text-left text-sm md:text-lg" style={{ color: "rgba(255,255,255,0.85)" }}>
            <thead>
              <tr style={{ color: PILATES }}>
                <th scope="col" className="py-2 pr-3 font-bold">Día</th>
                <th scope="col" className="py-2 pr-3 font-bold">Mañana</th>
                <th scope="col" className="py-2 font-bold">Tarde</th>
              </tr>
            </thead>
            <tbody>
              {horario.map((f) => (
                <tr key={f.dias} className="border-t border-white/15 align-top tabular-nums">
                  <th scope="row" className="whitespace-nowrap py-3 pr-3 font-semibold text-white">{f.dias}</th>
                  <td className="py-3 pr-3">{f.manana.join(" · ") || "—"}</td>
                  <td className="py-3">{f.tarde.join(" · ") || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <a href={CLASES_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-[48px] items-center rounded-2xl px-8 py-3 text-base font-bold text-white" style={{ backgroundColor: PILATES }}>
            Reservar mi clase →
          </a>
        </div>
      </section>
    </div>
  );
}

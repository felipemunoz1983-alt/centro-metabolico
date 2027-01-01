"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Baby,
  Barbell,
  ChatsCircle,
  PauseCircle,
  TrendUp,
  UsersThree,
} from "@phosphor-icons/react";
import { AnimatedItem } from "@/components/ui/AnimatedSection";
import { FaqItem } from "@/components/ui/FaqItem";
import { StickyAgendar } from "@/components/ui/StickyAgendar";
import { ADDRESS, MAPS_URL } from "@/components/sections/Footer";
import { fbq } from "@/components/providers/MetaPixel";
import { CLASES_URL } from "@/lib/contacto";
import { useClases } from "@/lib/horarios";
import { clp } from "@/lib/planes";
import { useSesiones, type Sesion } from "@/lib/mama-sesiones";
import { COMPRA_MAMA, FAQ_MAMA, MAMA, PLANES_MAMA, WA_DUDAS, WA_ESPERA, waPlanMama } from "@/lib/mama";

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
/** Celeste de la marca para acentos; el tono oscuro, para textos y botones legibles. */
const BRAND = "#00AEEF";
const AZUL = "#0078A8";

const t = {
  bg: "#0A0A0A",
  bgSoft: "#111827",
  border: "rgba(255,255,255,0.15)",
  text: "#ffffff",
  textMid: "rgba(255,255,255,0.72)",
};
const display = { fontFamily: "var(--font-display)", letterSpacing: "0.02em", lineHeight: "1.1" };
const sombra = "0 2px 20px rgba(0,0,0,0.85), 0 4px 40px rgba(0,0,0,0.6)";

/** Interpolación lineal por tramos, como en las demás páginas de disciplina. */
function interp(p: number, ins: number[], outs: number[]): number {
  const n = ins.length;
  if (p <= ins[0]) return outs[0];
  for (let i = 0; i < n - 1; i++) {
    if (p <= ins[i + 1]) return outs[i] + ((p - ins[i]) / (ins[i + 1] - ins[i])) * (outs[i + 1] - outs[i]);
  }
  return outs[n - 1];
}

const BENEFICIOS = [
  { icon: Baby, t: "Entrena con tu bebé cerca", d: "Puedes asistir sin tener que dejarlo al cuidado de otra persona." },
  { icon: TrendUp, t: "Vuelve a moverte progresivamente", d: "Ejercicios adaptados a tu condición física y nivel de experiencia." },
  { icon: Barbell, t: "Fortalece tu cuerpo", d: "Trabajamos fuerza, movilidad, estabilidad y control corporal." },
  { icon: UsersThree, t: "Grupos reducidos", d: "Una experiencia cercana, con atención individualizada." },
  { icon: PauseCircle, t: "Entrena sin presiones", d: "Puedes hacer pausas cuando tu bebé te necesite." },
  { icon: ChatsCircle, t: "Conecta con otras mamás", d: "Comparte con mujeres que están viviendo una etapa similar." },
];

const CLASE = [
  { min: 10, t: "Bienvenida y conexión", d: "Tiempo para acomodar a tu bebé, preparar tu cuerpo y comenzar con respiración y movilidad." },
  { min: 25, t: "Pilates Reformer", d: "Trabajo de fuerza, estabilidad, movilidad y control corporal, adaptado a tu nivel." },
  { min: 10, t: "Momento mamá y bebé", d: "Actividades en colchoneta para compartir con tu bebé, fuera de las máquinas." },
  { min: 5, t: "Vuelta a la calma", d: "Respiración, movilidad suave y cierre de la sesión." },
];

const REQUISITOS = [
  "Tu bebé tiene 3 meses o más.",
  "Tu bebé todavía no se desplaza de manera autónoma.",
  "Cumples los requisitos de ingreso definidos por el equipo profesional.",
  "Completas el cuestionario de ingreso.",
  "Cuentas con autorización médica cuando sea necesaria.",
];

const COMPLEMENTOS = [
  { t: "Consulta nutricional", d: "Una alimentación pensada para tu etapa y tu rutina.", href: "/asesoria#nutricional" },
  { t: "Composición corporal", d: "Evaluación InBody para conocer tu masa muscular y seguir tu progreso.", href: "/evaluaciones/inbody" },
  { t: "Consulta médica", d: "Resuelve tus dudas de salud antes de volver a entrenar.", href: "/asesoria#medica" },
];

const fechaLarga = (f: string) => {
  const s = new Intl.DateTimeFormat("es-CL", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })
    .format(new Date(`${f}T12:00:00Z`));
  return s.charAt(0).toUpperCase() + s.slice(1);
};

function Titulo({ sobre, children, centro = false }: { sobre: string; children: ReactNode; centro?: boolean }) {
  return (
    <div className={centro ? "text-center" : ""}>
      <p className="mb-4 text-lg font-bold uppercase tracking-widest" style={{ color: BRAND }}>{sobre}</p>
      <h2 className="text-balance text-[2rem] text-white sm:text-4xl md:text-5xl" style={display}>{children}</h2>
    </div>
  );
}

function Boton({ href, evento, children, claro = false }: { href: string; evento: string; children: ReactNode; claro?: boolean }) {
  const externo = href.startsWith("http");
  return (
    <a
      href={href}
      data-evento={evento}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex min-h-[52px] items-center justify-center rounded-2xl px-7 py-3.5 text-center text-base font-bold text-white"
      style={claro
        ? { backgroundColor: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.45)" }
        : { backgroundColor: AZUL }}
    >
      {children}
    </a>
  );
}

function Horarios({ sesiones }: { sesiones: Sesion[] }) {
  const ref = useRef<HTMLElement>(null);
  // "Consulta de horarios": una vez por visita, cuando la sección se ve.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      fbq("trackCustom", "VerHorariosMama", { pagina: window.location.pathname });
      io.disconnect();
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id="horarios" className="scroll-mt-20 px-6 py-16 md:px-10 md:py-24" style={{ backgroundColor: t.bg }}>
      <div className="mx-auto max-w-[820px]">
        <Titulo sobre="Horarios" centro>Encuentra tu momento.</Titulo>
        {sesiones.length === 0 ? (
          <div className="mt-8 rounded-3xl p-8 text-center md:p-12" style={{ backgroundColor: t.bgSoft, border: `1px solid ${t.border}` }}>
            <p className="text-3xl text-white" style={display}>Próximamente en Ñuñoa.</p>
            <p className="mx-auto mb-7 mt-3 max-w-[46ch] text-base leading-relaxed" style={{ color: t.textMid }}>
              Estamos preparando las primeras clases, en horario de mañana. Súmate a la lista de espera
              y te avisaremos por WhatsApp cuando se abran los cupos.
            </p>
            <Boton href={WA_ESPERA} evento="ListaEsperaMama">Quiero sumarme a la lista de espera</Boton>
          </div>
        ) : (
          <ul className="mt-8">
            {sesiones.slice(0, 8).map((s) => (
              <li key={s.fecha + s.hora} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t py-4" style={{ borderColor: t.border }}>
                <div>
                  <p className="text-lg font-bold tabular-nums" style={{ color: t.text }}>{fechaLarga(s.fecha)} · {s.hora}</p>
                  <p className="text-sm" style={{ color: t.textMid }}>
                    {s.minutos} minutos · {s.cupos === 0 ? "Sin cupos" : s.cupos === 1 ? "Queda 1 cupo" : `${s.cupos} cupos disponibles`}
                  </p>
                </div>
                {/* Con la clase llena, la agenda ofrece su lista de espera. */}
                <a
                  href={CLASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-evento={s.cupos ? "ReservarMama" : "ListaEsperaMama"}
                  className="inline-flex min-h-[44px] items-center rounded-xl px-5 text-sm font-bold"
                  style={s.cupos ? { backgroundColor: AZUL, color: "#fff" } : { border: `1px solid ${BRAND}`, color: BRAND }}
                >
                  {s.cupos ? "Reservar" : "Lista de espera"}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function Planes() {
  const normal = PLANES_MAMA[0];
  return (
    <section id="planes" className="scroll-mt-20 px-6 py-16 md:px-10 md:py-24" style={{ backgroundColor: t.bgSoft }}>
      <div className="mx-auto max-w-[820px]">
        <Titulo sobre="Planes" centro>Elige tu plan.</Titulo>
        <p className="mt-3 text-center text-base" style={{ color: t.textMid }}>Una sola compra por dupla: tú y tu bebé.</p>
        {MAMA.previa && (
          <p className="mx-auto mt-5 w-fit rounded-full px-4 py-2 text-center text-sm font-semibold" style={{ backgroundColor: "#FEF3C7", color: "#78350F" }}>
            Vista previa: valores propuestos, sin aprobar
          </p>
        )}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {PLANES_MAMA.map((p) => {
            const osc = !!p.destacado;
            const ahorro = (normal.precio / normal.clases) * p.clases - p.precio;
            return (
              <div
                key={p.clases}
                className="relative flex flex-col rounded-3xl p-6"
                style={osc
                  ? { background: "linear-gradient(135deg, rgba(0,174,239,0.24), rgba(0,174,239,0.06))", border: "1px solid rgba(0,174,239,0.5)" }
                  : { backgroundColor: t.bg, border: `1px solid ${t.border}` }}
              >
                {osc && (
                  <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white" style={{ backgroundColor: AZUL }}>
                    Mejor precio por clase
                  </span>
                )}
                <h3 className="text-xl font-bold" style={{ color: t.text, ...display }}>{p.clases} clases</h3>
                <p className="mt-5 text-4xl font-extrabold leading-none" style={{ color: BRAND }}>{clp(p.precio)}</p>
                <p className="mt-1.5 text-sm" style={{ color: t.textMid }}>
                  {clp(Math.round(p.precio / p.clases))} por clase
                </p>
                <p className="mt-3 min-h-[2.5rem] text-sm font-bold" style={{ color: "#4ADE80" }}>
                  {ahorro > 0 && `Ahorras ${clp(ahorro)} respecto de dos planes de ${normal.clases} clases`}
                </p>
                <ul className="mb-6 mt-3 space-y-2.5">
                  {p.detalle.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-sm leading-snug" style={{ color: t.textMid }}>
                      <span className="shrink-0" style={{ color: BRAND }}>✓</span>
                      {d}
                    </li>
                  ))}
                </ul>
                <a
                  href={MAMA.compraOnline ? COMPRA_MAMA : waPlanMama(p.clases)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-evento="ElegirPlanMama"
                  className="mt-auto block w-full rounded-2xl py-3.5 text-center text-sm font-bold text-white"
                  style={osc ? { backgroundColor: AZUL } : { border: "1px solid rgba(255,255,255,0.45)" }}
                >
                  Elegir este plan
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const PILL = "mb-5 rounded-full px-6 py-2.5 text-base font-bold uppercase tracking-widest text-white lg:text-2xl";
const pill = { backgroundColor: "rgba(0,120,168,0.55)", border: "1px solid rgba(125,217,249,0.7)", textShadow: "0 2px 14px rgba(0,0,0,0.65)" };
/** La foto deja libre la pared: arriba en celular, a la izquierda en computador. */
const PANEL = "absolute inset-x-0 top-[76px] flex h-[46svh] flex-col items-center justify-center px-6 text-center md:h-[30svh] lg:bottom-0 lg:right-auto lg:h-auto lg:w-[47%] lg:pl-10 lg:pr-6";
const GRANDE = "text-4xl text-white sm:text-5xl lg:text-[4.5vw]";
const grande = { fontFamily: "var(--font-display)", letterSpacing: "0.02em", lineHeight: "1", textShadow: sombra };

export function HorarioMamaClient() {
  const [faq, setFaq] = useState<number | null>(0);
  const sesiones = useSesiones(useClases("PILATES_MAMA", SIN_CLASES).length > 0);
  const abierto = sesiones.length > 0;
  const cta = { href: abierto ? "#horarios" : WA_ESPERA, evento: abierto ? "VerCuposMama" : "ListaEsperaMama" };

  const heroRef = useRef<HTMLElement>(null);
  const descRef = useRef<HTMLElement>(null);
  const fotoRef = useRef<HTMLDivElement>(null);
  const darkRef = useRef<HTMLDivElement>(null);
  const p1Ref = useRef<HTMLDivElement>(null);
  const p2Ref = useRef<HTMLDivElement>(null);
  const p3Ref = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const blk1Ref = useRef<HTMLDivElement>(null);
  const blk2Ref = useRef<HTMLDivElement>(null);
  const imgYRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const avance = (el: HTMLElement) =>
      Math.max(0, Math.min(1, -el.getBoundingClientRect().top / Math.max(1, el.offsetHeight - window.innerHeight)));
    // Un bloque invisible no debe recibir clics ni foco: los paneles comparten lugar.
    const mostrar = (el: HTMLElement | null, opacidad: number, y: number) => {
      if (!el) return;
      el.style.opacity = String(opacidad);
      el.style.transform = `translateY(${y}px)`;
      el.style.visibility = opacidad < 0.02 ? "hidden" : "visible";
    };
    const tick = () => {
      if (heroRef.current) {
        const sp = avance(heroRef.current);
        if (fotoRef.current) fotoRef.current.style.transform = `scale(${interp(sp, [0, 1], [1, 1.1])}) translateZ(0)`;
        if (darkRef.current) darkRef.current.style.opacity = String(interp(sp, [0, 0.6, 1], [0.1, 0.16, 0.4]));
        mostrar(p1Ref.current, interp(sp, [0, 0.25, 0.38], [1, 1, 0]), interp(sp, [0, 0.38], [0, -60]));
        mostrar(p2Ref.current, interp(sp, [0.38, 0.5, 0.65, 0.74], [0, 1, 1, 0]), interp(sp, [0.38, 0.74], [60, -60]));
        mostrar(p3Ref.current, interp(sp, [0.74, 0.85, 1], [0, 1, 1]), interp(sp, [0.74, 0.85], [60, 0]));
        if (hintRef.current) hintRef.current.style.opacity = String(interp(sp, [0, 0.1], [0.9, 0]));
      }
      if (descRef.current) {
        const fijo = window.innerWidth >= 1024;
        const dp = fijo ? avance(descRef.current) : 0;
        mostrar(blk1Ref.current, interp(dp, [0, 0.35, 0.5], [1, 1, 0]), interp(dp, [0, 0.15, 0.5], [0, 0, -30]));
        mostrar(blk2Ref.current, fijo ? interp(dp, [0.5, 0.65, 1], [0, 1, 1]) : 1, fijo ? interp(dp, [0.5, 0.65], [40, 0]) : 0);
        if (imgYRef.current) imgYRef.current.style.transform = `translateY(${interp(dp, [0, 1], [60, -60])}px) scale(1.18)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <main style={{ backgroundColor: t.bg }}>
      <StickyAgendar href={cta.href} color={AZUL} label={abierto ? "Ver cupos" : "Quiero ir"} evento={cta.evento} />

      <section ref={heroRef} style={{ height: "320vh" }} className="relative">
        <div className="sticky top-0 h-screen min-h-[100svh] overflow-hidden bg-[#0A0A0A]" style={{ transform: "translateZ(0)" }}>
          <div ref={fotoRef} className="absolute inset-0 origin-[50%_75%] lg:origin-[55%_50%]" style={{ willChange: "transform" }}>
            <picture>
              <source media="(min-width: 1024px)" srcSet={`${BP}/mama-hero.webp`} width={1770} height={887} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${BP}/mama-vertical.webp`}
                alt="Mamá sentada sobre un reformer le sonríe a su bebé, que juega en una alfombra junto a ella"
                width={890}
                height={1787}
                fetchPriority="high"
                className="h-full w-full object-cover object-[50%_100%] lg:object-[35%_60%]"
              />
            </picture>
          </div>
          <div ref={darkRef} className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: 0.1 }} />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,12,20,0.9)_0%,rgba(8,12,20,0.72)_42%,transparent_64%)] lg:bg-[linear-gradient(to_right,rgba(8,12,20,0.9)_0%,rgba(8,12,20,0.78)_34%,transparent_54%)]" />

          <div ref={p1Ref} className={PANEL} style={{ willChange: "opacity, transform" }}>
            <h1 className="flex flex-col items-center">
              <span className={PILL} style={pill}>Pilates Reformer </span>
              <span className={GRANDE} style={grande}>Horario <br className="md:hidden lg:inline" /><span style={{ color: BRAND }}>Mamá.</span></span>
            </h1>
            <p className="mt-5 text-xl font-semibold text-white md:text-2xl">Ven a entrenar con tu bebé</p>
            <p className="mt-3 text-sm leading-relaxed md:text-lg" style={{ color: "rgba(255,255,255,0.85)" }}>
              Desde los 3 meses · Grupos reducidos<br />Clases de 50 minutos · Ñuñoa
            </p>
          </div>

          <div ref={p2Ref} className={PANEL} style={{ opacity: 0, visibility: "hidden", willChange: "opacity, transform" }}>
            <span className={PILL} style={pill}>A tu ritmo</span>
            <h2 className={GRANDE} style={grande}>Un momento para ti,<br /><span style={{ color: BRAND }}>sin separarte de tu bebé.</span></h2>
          </div>

          <div ref={p3Ref} className={PANEL} style={{ opacity: 0, visibility: "hidden", willChange: "opacity, transform" }}>
            <h2 className={GRANDE} style={grande}>
              {abierto ? <>Ya puedes<br /><span style={{ color: BRAND }}>reservar.</span></> : <>Próximamente<br /><span style={{ color: BRAND }}>en Ñuñoa.</span></>}
            </h2>
            <p className="mb-6 mt-5 max-w-[40ch] text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.85)" }}>
              Retoma tu entrenamiento de forma progresiva y comparte con otras mamás.
            </p>
            <div className="flex flex-col items-center gap-2">
              <Boton {...cta}>Quiero entrenar con mi bebé →</Boton>
              <a href="#experiencia" data-evento="ConocerExperienciaMama" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-white underline underline-offset-4">Conocer la experiencia</a>
            </div>
          </div>

          <div ref={hintRef} className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2" style={{ opacity: 0.9 }}>
            <span className="text-[10px] uppercase tracking-[0.25em] text-white" style={{ textShadow: "0 1px 8px rgba(0,0,0,0.9)" }}>Scroll</span>
            <div className="h-7 w-px" style={{ background: `linear-gradient(to bottom, ${BRAND}, transparent)` }} />
          </div>
        </div>
      </section>

      {/* ── Conexión y clase: dos bloques sobre una misma pantalla fija ── */}
      <section ref={descRef} className="relative lg:h-[200vh]">
        <span id="experiencia" className="absolute top-1/2 lg:top-[65%]" />
        <div className="flex items-center overflow-hidden bg-[#0A0A0A] lg:sticky lg:top-0 lg:h-screen">
          <div className="relative z-10 flex h-full w-full flex-col justify-center gap-16 px-6 py-16 sm:px-10 md:px-16 lg:w-1/2 lg:pb-0 lg:pt-[76px]">
            <div ref={blk1Ref} className="lg:absolute lg:inset-x-16" style={{ willChange: "opacity, transform" }}>
              <Titulo sobre="Un tiempo para ti">Ser mamá también es darte tiempo para ti.</Titulo>
              <div className="mt-6 space-y-4 text-base leading-relaxed" style={{ color: t.textMid }}>
                <p>Sabemos que encontrar un momento para entrenar puede ser difícil cuando tienes un bebé.</p>
                <p>
                  Por eso creamos un horario especial de Pilates Reformer donde puedes moverte, fortalecer tu
                  cuerpo y disfrutar de un espacio para ti, mientras tu bebé permanece cerca y a tu vista.
                </p>
                <p>Puedes detenerte cuando necesites alimentarlo, atenderlo o simplemente acompañarlo.</p>
              </div>
              <p className="mt-6 text-balance text-2xl leading-snug" style={{ color: BRAND, ...display }}>
                Tú marcas el ritmo. Nosotros te acompañamos.
              </p>
            </div>

            <div ref={blk2Ref} className="lg:absolute lg:inset-x-16 lg:opacity-0" style={{ willChange: "opacity, transform" }}>
              <Titulo sobre="50 minutos">¿Cómo será tu clase?</Titulo>
              <ol className="mt-5">
                {CLASE.map((c) => (
                  <li key={c.t} className="border-b border-white/10 py-3">
                    <h3 className="flex items-baseline justify-between gap-3 text-base">
                      <span className="flex gap-3 font-semibold text-white"><span style={{ color: BRAND }}>✓</span>{c.t}</span>
                      <span className="shrink-0 font-bold" style={{ color: BRAND }}>{c.min} min</span>
                    </h3>
                    <p className="mt-1 pl-7 text-sm leading-snug" style={{ color: t.textMid }}>{c.d}</p>
                  </li>
                ))}
              </ol>
              <p className="mb-5 mt-3 text-sm" style={{ color: t.textMid }}>Los tiempos son una guía: se adaptan al grupo y a lo que tu bebé necesite.</p>
              {/* Centrado en computador: el botón de contacto flota a la izquierda. */}
              <div className="lg:flex lg:justify-center"><Boton {...cta}>Quiero entrenar con mi bebé →</Boton></div>
            </div>
          </div>
          <div className="relative hidden h-full flex-1 overflow-hidden lg:block">
            <div ref={imgYRef} className="absolute inset-0" style={{ willChange: "transform" }}>
              <Image src={`${BP}/mama-grupo.webp`} alt="Tres mamás conversan sentadas en colchonetas, cada una con su bebé al frente" fill className="object-cover" style={{ objectPosition: "50% 65%" }} sizes="50vw" />
            </div>
            <div className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(to right, rgba(10,10,10,1) 0%, rgba(10,10,10,0.3) 30%, transparent 60%)" }} />
          </div>
        </div>
      </section>

      {/* ── Beneficios ── */}
      <section className="px-6 py-16 md:px-10 md:py-24" style={{ backgroundColor: t.bgSoft }}>
        <div className="mx-auto max-w-[1100px]">
          <Titulo sobre="Beneficios" centro>Un espacio pensado para los dos.</Titulo>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFICIOS.map((b, i) => (
              <AnimatedItem key={b.t} index={i % 3}>
                <b.icon size={32} color={BRAND} aria-hidden="true" />
                <h3 className="mt-3 text-lg font-bold" style={{ color: t.text }}>{b.t}</h3>
                <p className="mt-1.5 text-base leading-relaxed" style={{ color: t.textMid }}>{b.d}</p>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </section>

      {/* ── El espacio del bebé ── */}
      <section className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1100px] gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Titulo sobre="El espacio de tu bebé">Cerca de ti mientras entrenas.</Titulo>
            <p className="mt-5 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.8)" }}>
              {MAMA.sala
                ? "Durante la clase, tu bebé permanece en un espacio individual acondicionado, separado de los equipos y dentro de tu campo visual."
                : "Durante la clase, tu bebé permanece fuera de las máquinas y dentro de tu campo visual."}{" "}
              Podrás detener tu entrenamiento cuando necesites atenderlo.
            </p>
            <p className="mt-4 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.8)" }}>
              No es un servicio de guardería: tu bebé sigue siempre bajo tu cuidado.
            </p>
          </div>
          <ul className="self-center">
            {[
              ...(MAMA.sala ? ["Espacio individual para cada bebé", "Separación de las partes móviles del reformer"] : []),
              "Contacto visual contigo",
              "Pausas para alimentación y cuidados",
              "Grupos reducidos",
            ].map((x) => (
              <li key={x} className="flex gap-3 border-b border-white/15 py-3.5 text-lg font-semibold text-white">
                <span style={{ color: BRAND }}>✓</span>{x}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── ¿Es para mí? ── */}
      <section className="px-6 py-16 md:px-10 md:py-24" style={{ backgroundColor: t.bgSoft }}>
        <div className="mx-auto grid max-w-[1100px] gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Titulo sobre="¿Es para mí?">¿Puedo participar?</Titulo>
            <p className="mt-5 text-base leading-relaxed" style={{ color: t.textMid }}>
              Este programa está pensado para mamás que desean retomar progresivamente el entrenamiento
              después del embarazo. No es necesario tener experiencia previa en Pilates.
            </p>
            <p className="mt-7 text-balance text-2xl leading-snug" style={{ color: BRAND, ...display }}>
              Cada recuperación es diferente. Queremos acompañarte respetando tu proceso.
            </p>
          </div>
          <ul className="space-y-4 self-center">
            {REQUISITOS.map((r) => (
              <li key={r} className="flex gap-3 text-base leading-relaxed" style={{ color: t.text }}>
                <span className="font-bold" style={{ color: BRAND }}>✓</span>{r}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {MAMA.precios && <Planes />}
      <Horarios sesiones={sesiones} />

      {/* ── Complementos ── */}
      <section className="px-6 py-16 md:px-10 md:py-24" style={{ backgroundColor: t.bgSoft }}>
        <div className="mx-auto max-w-[1100px]">
          <Titulo sobre="También en el centro" centro>Un acompañamiento que va más allá del entrenamiento.</Titulo>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {COMPLEMENTOS.map((c) => (
              <Link key={c.t} href={c.href} className="rounded-2xl p-6" style={{ backgroundColor: t.bg, border: `1px solid ${t.border}` }}>
                <h3 className="text-lg font-bold" style={{ color: t.text }}>{c.t}</h3>
                <p className="mt-1.5 text-base leading-relaxed" style={{ color: t.textMid }}>{c.d}</p>
                <span className="mt-4 inline-block text-sm font-bold" style={{ color: BRAND }}>Conocer más →</span>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-center text-sm" style={{ color: t.textMid }}>Estos servicios se contratan por separado.</p>
        </div>
      </section>

      {/* ── Preguntas ── */}
      <section id="preguntas" className="scroll-mt-20 px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-[760px]">
          <Titulo sobre="Preguntas frecuentes" centro>Antes de venir con tu bebé</Titulo>
          <div className="mt-8">
            {FAQ_MAMA.map((f, i) => (
              <FaqItem key={f.q} oscuro q={f.q} a={f.a} open={faq === i} onClick={() => setFaq(faq === i ? null : i)} />
            ))}
          </div>
          <p className="mt-6 text-center text-base" style={{ color: t.textMid }}>
            {ADDRESS}{" · "}
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-2" style={{ color: BRAND }}>Ver en el mapa</a>
          </p>
        </div>
      </section>

      {/* ── Cierre ── */}
      <section className="px-6 py-16 text-center md:px-10 md:py-24" style={{ backgroundColor: t.bgSoft }}>
        <div className="mx-auto max-w-[640px]">
          <h2 className="text-balance text-4xl text-white md:text-6xl" style={display}>También mereces un momento para ti.</h2>
          <p className="mt-5 text-lg leading-relaxed" style={{ color: "rgba(255,255,255,0.8)" }}>
            Vuelve a disfrutar del movimiento, comparte con otras mamás y descubre una nueva forma de
            entrenar junto a tu bebé.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Boton {...cta}>Quiero entrenar con mi bebé</Boton>
            <Boton href={WA_DUDAS} evento="DudasMama" claro>Resolver mis dudas por WhatsApp</Boton>
          </div>
        </div>
      </section>

      <footer className="px-6 pb-24 pt-10 text-center" style={{ borderTop: `1px solid ${t.border}` }}>
        <Link href="/entrenamiento" className="inline-flex min-h-[44px] items-center text-sm font-semibold" style={{ color: t.textMid }}>← Ver todas las clases</Link>
      </footer>
    </main>
  );
}

/** Fuera del componente: `useClases` espera una referencia estable. */
const SIN_CLASES: never[] = [];

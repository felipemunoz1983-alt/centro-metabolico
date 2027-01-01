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
import { AnimatedItem, AnimatedSection } from "@/components/ui/AnimatedSection";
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
  bg: "#ffffff",
  bgSoft: "#F0F9FF",
  border: "#E2E8F0",
  text: "#0F172A",
  textMid: "#475569",
};
const display = { fontFamily: "var(--font-display)" };

const DATOS = ["Bebés desde los 3 meses", "Grupos reducidos", "Clases de 50 minutos", "Ñuñoa"];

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
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest" style={{ color: AZUL }}>{sobre}</p>
      <h2 className="text-balance text-3xl font-bold md:text-4xl" style={{ color: t.text, ...display }}>{children}</h2>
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
            <p className="text-2xl font-bold" style={{ color: t.text, ...display }}>Próximamente en Ñuñoa.</p>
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
                  style={s.cupos ? { backgroundColor: AZUL, color: "#fff" } : { border: `1px solid ${AZUL}`, color: AZUL }}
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
                  ? { backgroundColor: t.text, boxShadow: "0 20px 50px rgba(0,0,0,0.18)" }
                  : { backgroundColor: t.bg, border: `1px solid ${t.border}` }}
              >
                {osc && (
                  <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white" style={{ backgroundColor: AZUL }}>
                    Mejor precio por clase
                  </span>
                )}
                <h3 className="text-xl font-bold" style={{ color: osc ? "#fff" : t.text, ...display }}>{p.clases} clases</h3>
                <p className="mt-5 text-4xl font-extrabold leading-none" style={{ color: osc ? "#fff" : t.text }}>{clp(p.precio)}</p>
                <p className="mt-1.5 text-sm" style={{ color: osc ? "rgba(255,255,255,0.75)" : t.textMid }}>
                  {clp(Math.round(p.precio / p.clases))} por clase
                </p>
                <p className="mt-3 min-h-[2.5rem] text-sm font-bold" style={{ color: "#4ADE80" }}>
                  {ahorro > 0 && `Ahorras ${clp(ahorro)} respecto de dos planes de ${normal.clases} clases`}
                </p>
                <ul className="mb-6 mt-3 space-y-2.5">
                  {p.detalle.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-sm leading-snug" style={{ color: osc ? "rgba(255,255,255,0.85)" : t.textMid }}>
                      <span className="shrink-0" style={{ color: osc ? BRAND : AZUL }}>✓</span>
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
                  style={{ backgroundColor: osc ? AZUL : t.text }}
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

export function HorarioMamaClient() {
  const [faq, setFaq] = useState<number | null>(0);
  const sesiones = useSesiones(useClases("PILATES_MAMA", SIN_CLASES).length > 0);
  const abierto = sesiones.length > 0;
  const cta = { href: abierto ? "#horarios" : WA_ESPERA, evento: abierto ? "VerCuposMama" : "ListaEsperaMama" };

  return (
    <main style={{ backgroundColor: t.bg }}>
      <StickyAgendar href={cta.href} color={AZUL} label={abierto ? "Ver cupos" : "Quiero ir"} evento={cta.evento} />

      {/* ── Hero: en celular la foto va arriba, sin texto sobre los rostros ── */}
      <section className="relative overflow-hidden bg-[#0A0A0A] pt-[76px] lg:flex lg:min-h-[100svh] lg:items-center">
        <picture>
          <source media="(min-width: 1024px)" srcSet={`${BP}/mama-hero.webp`} width={1920} height={1080} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${BP}/mama-bebe.webp`}
            alt="Mamá sonriendo a su bebé sobre una colchoneta, en una sala de Pilates Reformer"
            width={1000}
            height={1325}
            fetchPriority="high"
            className="h-[34svh] min-h-[240px] w-full object-cover object-[50%_38%] md:h-[46svh] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[62%] lg:object-[75%_50%]"
          />
        </picture>
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[62%] lg:block" style={{ background: "linear-gradient(to right, #0A0A0A 0%, transparent 14%)" }} />
        <div className="relative mx-auto w-full max-w-[1240px] px-6 pb-12 pt-6 md:px-10 lg:py-16">
          <div className="max-w-[540px] lg:max-w-[38%]">
            <h1 className="text-white" style={display}>
              <span className="mb-2 block text-sm font-bold uppercase tracking-[0.2em]" style={{ color: "#7DD9F9" }}>Pilates Reformer </span>
              <span className="block text-[2.6rem] font-bold leading-[1.02] md:text-7xl lg:text-[clamp(3rem,4.5vw,4.5rem)]">Horario Mamá</span>
            </h1>
            <p className="mt-4 text-balance text-xl font-semibold leading-snug text-white md:text-2xl">
              Un momento para ti, sin separarte de tu bebé.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2 text-[13px] sm:text-sm font-semibold text-white">
              {DATOS.map((d) => (
                <li key={d} className="flex items-center gap-2"><span style={{ color: BRAND }}>✓</span>{d}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-wrap">
              <Boton {...cta}>Quiero entrenar con mi bebé</Boton>
              <Boton href="#experiencia" evento="ConocerExperienciaMama" claro>Conocer la experiencia</Boton>
            </div>
            {!abierto && (
              <p className="mt-3 text-sm" style={{ color: "rgba(255,255,255,0.8)" }}>Próximamente en Ñuñoa · lista de espera abierta</p>
            )}
            <p className="mt-6 text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.8)" }}>
              Retoma tu entrenamiento de forma progresiva, en un espacio pensado para que puedas venir con
              tu bebé, compartir con otras mamás y dedicarte tiempo a ti misma.
            </p>
          </div>
        </div>
      </section>

      {/* ── Conexión ── */}
      <section className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1100px] items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <AnimatedSection>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl sm:aspect-[4/3] lg:aspect-[4/5]">
              <Image src={`${BP}/mama-grupo.webp`} alt="Tres mamás conversan sentadas en colchonetas, cada una con su bebé al frente" fill className="object-cover" style={{ objectPosition: "50% 65%" }} sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
          </AnimatedSection>
          <AnimatedSection>
            <Titulo sobre="Un tiempo para ti">Ser mamá también es darte tiempo para ti.</Titulo>
            <div className="mt-5 max-w-[58ch] space-y-4 text-base leading-relaxed" style={{ color: t.textMid }}>
              <p>Sabemos que encontrar un momento para entrenar puede ser difícil cuando tienes un bebé.</p>
              <p>
                Por eso creamos un horario especial de Pilates Reformer donde puedes moverte, fortalecer tu
                cuerpo y disfrutar de un espacio para ti, mientras tu bebé permanece cerca y a tu vista.
              </p>
              <p>Puedes detenerte cuando necesites alimentarlo, atenderlo o simplemente acompañarlo.</p>
            </div>
            <p className="mt-7 text-balance text-2xl font-bold leading-snug" style={{ color: AZUL, ...display }}>
              Tú marcas el ritmo. Nosotros te acompañamos.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Beneficios ── */}
      <section className="px-6 py-16 md:px-10 md:py-24" style={{ backgroundColor: t.bgSoft }}>
        <div className="mx-auto max-w-[1100px]">
          <Titulo sobre="Beneficios" centro>Un espacio pensado para los dos.</Titulo>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFICIOS.map((b, i) => (
              <AnimatedItem key={b.t} index={i % 3}>
                <b.icon size={32} color={AZUL} aria-hidden="true" />
                <h3 className="mt-3 text-lg font-bold" style={{ color: t.text }}>{b.t}</h3>
                <p className="mt-1.5 text-base leading-relaxed" style={{ color: t.textMid }}>{b.d}</p>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </section>

      {/* ── La clase: el largo de cada tramo es proporcional a sus minutos ── */}
      <section id="experiencia" className="scroll-mt-20 px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1100px]">
          <Titulo sobre="50 minutos" centro>¿Cómo será tu clase?</Titulo>
          <div className="mt-10 flex h-3 gap-1 overflow-hidden rounded-full" aria-hidden="true">
            {CLASE.map((c, i) => (
              <span key={c.t} style={{ flexGrow: c.min, flexBasis: 0, backgroundColor: i === 1 ? AZUL : "#7CCBEA" }} />
            ))}
          </div>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CLASE.map((c) => (
              <li key={c.t}>
                <p className="text-sm font-bold" style={{ color: AZUL }}>{c.min} minutos</p>
                <h3 className="mt-1 text-lg font-bold" style={{ color: t.text }}>{c.t}</h3>
                <p className="mt-1.5 text-base leading-relaxed" style={{ color: t.textMid }}>{c.d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-center text-sm" style={{ color: t.textMid }}>
            Los tiempos son una guía: se adaptan al grupo y a lo que tu bebé necesite.
          </p>
        </div>
      </section>

      {/* ── El espacio del bebé ── */}
      <section className="px-6 py-16 md:px-10 md:py-24" style={{ backgroundColor: t.text }}>
        <div className="mx-auto grid max-w-[1100px] gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest" style={{ color: "#7DD9F9" }}>El espacio de tu bebé</p>
            <h2 className="text-balance text-3xl font-bold text-white md:text-4xl" style={display}>Cerca de ti mientras entrenas.</h2>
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
      <section className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1100px] gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Titulo sobre="¿Es para mí?">¿Puedo participar?</Titulo>
            <p className="mt-5 text-base leading-relaxed" style={{ color: t.textMid }}>
              Este programa está pensado para mamás que desean retomar progresivamente el entrenamiento
              después del embarazo. No es necesario tener experiencia previa en Pilates.
            </p>
            <p className="mt-7 text-balance text-xl font-bold leading-snug" style={{ color: AZUL, ...display }}>
              Cada recuperación es diferente. Queremos acompañarte respetando tu proceso.
            </p>
          </div>
          <ul className="space-y-4 self-center">
            {REQUISITOS.map((r) => (
              <li key={r} className="flex gap-3 text-base leading-relaxed" style={{ color: t.text }}>
                <span className="font-bold" style={{ color: AZUL }}>✓</span>{r}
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
                <span className="mt-4 inline-block text-sm font-bold" style={{ color: AZUL }}>Conocer más →</span>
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
              <FaqItem key={f.q} q={f.q} a={f.a} open={faq === i} onClick={() => setFaq(faq === i ? null : i)} />
            ))}
          </div>
          <p className="mt-6 text-center text-base" style={{ color: t.textMid }}>
            {ADDRESS}{" · "}
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-2" style={{ color: AZUL }}>Ver en el mapa</a>
          </p>
        </div>
      </section>

      {/* ── Cierre ── */}
      <section className="px-6 py-16 text-center md:px-10 md:py-24" style={{ backgroundColor: t.text }}>
        <div className="mx-auto max-w-[640px]">
          <h2 className="text-balance text-3xl font-bold text-white md:text-5xl" style={display}>También mereces un momento para ti.</h2>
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

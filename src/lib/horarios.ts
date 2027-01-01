"use client";

import { useEffect, useState } from "react";

/** Horarios reales de la agenda (tabla class_schedules). La web los pide al cargar. */
export const HORARIOS_URL = "https://agenda.metabolicpro.cl/api/public/horarios";

/** weekday como en la agenda: 0 = domingo. */
export type Clase = { program: string; weekday: number; time: string };
export type FilaHorario = { dias: string; manana: string[]; tarde: string[] };

const DIAS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const DIAS_LARGOS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const ORDEN = [1, 2, 3, 4, 5, 6, 0];
const esTarde = (h: string) => h >= "14:00";

/** [1,2,3] → "Lun a Mié"; [1,3] → "Lun y Mié"; [2,4,5] → "Mar, Jue y Vie". */
export function nombrarDias(dias: number[], nombres: string[] = DIAS): string {
  const pos = dias.map((d) => ORDEN.indexOf(d)).sort((a, b) => a - b);
  const n = pos.map((p) => nombres[ORDEN[p]]);
  if (n.length <= 1) return n[0] ?? "";
  if (n.length > 2 && pos[pos.length - 1] - pos[0] === pos.length - 1)
    return `${n[0]} a ${n[n.length - 1]}`;
  return `${n.slice(0, -1).join(", ")} y ${n[n.length - 1]}`;
}

/** Agrupa los días que tienen exactamente las mismas horas. */
function agrupar(clases: Clase[]): { dias: number[]; horas: string[] }[] {
  const grupos = new Map<string, number[]>();
  for (const d of ORDEN) {
    const horas = [...new Set(clases.filter((c) => c.weekday === d).map((c) => c.time))].sort();
    if (!horas.length) continue;
    const k = horas.join(",");
    grupos.set(k, [...(grupos.get(k) ?? []), d]);
  }
  return [...grupos].map(([k, dias]) => ({ dias, horas: k.split(",") }));
}

/** En una línea: "Mar y Jue 18:00", o "martes y jueves 18:00" con `largo`. */
export function horarioCorto(clases: Clase[], largo = false): string {
  return agrupar(clases)
    .map((g) => `${nombrarDias(g.dias, largo ? DIAS_LARGOS : DIAS)} ${g.horas.join(", ")}`)
    .join(" · ");
}

/** Clases de respaldo a partir de [días, horas]. */
export function respaldo(program: string, grupos: [number[], string[]][]): Clase[] {
  return grupos.flatMap(([dias, horas]) =>
    dias.flatMap((weekday) => horas.map((time) => ({ program, weekday, time }))),
  );
}

/** Junta en una fila los días que tienen exactamente las mismas horas. */
export function resumirHorario(clases: Clase[]): FilaHorario[] {
  return agrupar(clases).map(({ dias, horas }) => ({
    dias: nombrarDias(dias),
    manana: horas.filter((h) => !esTarde(h)),
    tarde: horas.filter(esTarde),
  }));
}

/** Días con clases en la tarde y la primera hora, ej. "Mar, Jue y Vie desde 18:00". */
export function resumirTardes(clases: Clase[]): string | null {
  const tardes = clases.filter((c) => esTarde(c.time));
  if (!tardes.length) return null;
  const desde = tardes.map((c) => c.time).sort()[0];
  return `${nombrarDias([...new Set(tardes.map((c) => c.weekday))])} desde ${desde}`;
}

/**
 * Pide la parrilla a la agenda al cargar y cada vez que se vuelve a la pestaña,
 * para que una página ya abierta muestre los cambios. Devuelve cómo dejar de escuchar.
 */
export function escucharHorarios(alRecibir: (clases: Clase[]) => void): () => void {
  let vivo = true;
  const pedir = () => {
    if (document.visibilityState === "hidden") return;
    fetch(HORARIOS_URL, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { clases?: Clase[] } | null) => {
        if (vivo && j?.clases?.length) alRecibir(j.clases);
      })
      .catch(() => {});
  };
  pedir();
  document.addEventListener("visibilitychange", pedir);
  return () => {
    vivo = false;
    document.removeEventListener("visibilitychange", pedir);
  };
}

/** Clases de una disciplina. `respaldo` se muestra hasta que responde la agenda. */
export function useClases(program: string, respaldo: Clase[]): Clase[] {
  const [clases, setClases] = useState(respaldo);
  // Con respuesta válida manda la agenda, aunque la disciplina quede sin clases.
  useEffect(
    () => escucharHorarios((todas) => setClases(todas.filter((c) => c.program === program))),
    [program],
  );
  return clases;
}

"use client";

import { useEffect, useState } from "react";

/** Horarios reales de la agenda (tabla class_schedules). La web los pide al cargar. */
export const HORARIOS_URL = "https://agenda.metabolicpro.cl/api/public/horarios";

/** weekday como en la agenda: 0 = domingo. */
export type Clase = { program: string; weekday: number; time: string };
export type FilaHorario = { dias: string; manana: string[]; tarde: string[] };

const DIAS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const ORDEN = [1, 2, 3, 4, 5, 6, 0];
const esTarde = (h: string) => h >= "14:00";

/** [1,2,3] → "Lun a Mié"; [1,3] → "Lun y Mié"; [2,4,5] → "Mar, Jue y Vie". */
export function nombrarDias(dias: number[]): string {
  const pos = dias.map((d) => ORDEN.indexOf(d)).sort((a, b) => a - b);
  const n = pos.map((p) => DIAS[ORDEN[p]]);
  if (n.length <= 1) return n[0] ?? "";
  if (n.length > 2 && pos[pos.length - 1] - pos[0] === pos.length - 1)
    return `${n[0]} a ${n[n.length - 1]}`;
  return `${n.slice(0, -1).join(", ")} y ${n[n.length - 1]}`;
}

/** Junta en una fila los días que tienen exactamente las mismas horas. */
export function resumirHorario(clases: Clase[]): FilaHorario[] {
  const grupos = new Map<string, number[]>();
  for (const d of ORDEN) {
    const horas = [...new Set(clases.filter((c) => c.weekday === d).map((c) => c.time))].sort();
    if (!horas.length) continue;
    const k = horas.join(",");
    grupos.set(k, [...(grupos.get(k) ?? []), d]);
  }
  return [...grupos].map(([k, dias]) => {
    const horas = k.split(",");
    return {
      dias: nombrarDias(dias),
      manana: horas.filter((h) => !esTarde(h)),
      tarde: horas.filter(esTarde),
    };
  });
}

/** Días con clases en la tarde y la primera hora, ej. "Mar, Jue y Vie desde 18:00". */
export function resumirTardes(clases: Clase[]): string | null {
  const tardes = clases.filter((c) => esTarde(c.time));
  if (!tardes.length) return null;
  const desde = tardes.map((c) => c.time).sort()[0];
  return `${nombrarDias([...new Set(tardes.map((c) => c.weekday))])} desde ${desde}`;
}

/** Clases de una disciplina. `respaldo` se muestra hasta que responde la agenda. */
export function useClases(program: string, respaldo: Clase[]): Clase[] {
  const [clases, setClases] = useState(respaldo);
  useEffect(() => {
    let vivo = true;
    fetch(HORARIOS_URL)
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { clases?: Clase[] } | null) => {
        const propias = (j?.clases ?? []).filter((c) => c.program === program);
        if (vivo && propias.length) setClases(propias);
      })
      .catch(() => {});
    return () => {
      vivo = false;
    };
  }, [program]);
  return clases;
}

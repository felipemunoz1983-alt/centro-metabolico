"use client";

import { useEffect, useState } from "react";

export type Sesion = { fecha: string; hora: string; minutos: number; cupos: number };

/**
 * Próximas clases con cupos, desde la agenda. Vacío = todavía no abre.
 *
 * Primero mira la parrilla pública: mientras no haya horarios de la modalidad
 * no consulta los cupos.
 */
export function useSesiones(hayHorarios: boolean): Sesion[] {
  const [sesiones, setSesiones] = useState<Sesion[]>([]);
  useEffect(() => {
    if (!hayHorarios) return;
    let vivo = true;
    fetch("https://agenda.metabolicpro.cl/api/public/cupos")
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { sesiones?: Sesion[] } | null) => {
        if (vivo && j?.sesiones) setSesiones(j.sesiones);
      })
      .catch(() => {});
    return () => {
      vivo = false;
    };
  }, [hayHorarios]);
  return sesiones;
}

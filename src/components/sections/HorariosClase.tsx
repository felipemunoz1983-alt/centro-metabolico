import { CLASES_URL } from "@/lib/contacto";
import { resumirHorario, type Clase } from "@/lib/horarios";

/** Tabla de horarios de una disciplina, separada en mañana y tarde. */
export function HorariosClase({
  titulo,
  color,
  clases,
  nota,
}: {
  titulo: string;
  color: string;
  clases: Clase[];
  nota?: string;
}) {
  const filas = resumirHorario(clases);
  if (filas.length === 0) return null;
  return (
    <section id="horarios" className="bg-[#0A0A0A] px-4 py-16 sm:px-10 md:py-24">
      <div className="mx-auto max-w-[820px]">
        <h2 className="text-4xl text-white md:text-5xl" style={{ fontFamily: "var(--font-display)", letterSpacing: "0.02em", lineHeight: "1.1" }}>{titulo}</h2>
        {nota && <p className="mt-3 text-base" style={{ color: "rgba(255,255,255,0.7)" }}>{nota}</p>}
        <table className="mt-6 w-full text-left text-sm md:text-lg" style={{ color: "rgba(255,255,255,0.85)" }}>
          <thead>
            <tr style={{ color: "rgba(255,255,255,0.6)" }}>
              <th scope="col" className="py-2 pr-3 font-bold">Día</th>
              <th scope="col" className="py-2 pr-3 font-bold">Mañana</th>
              <th scope="col" className="py-2 font-bold">Tarde</th>
            </tr>
          </thead>
          <tbody>
            {filas.map((f) => (
              <tr key={f.dias} className="border-t border-white/15 align-top tabular-nums">
                <th scope="row" className="whitespace-nowrap py-3 pr-3 font-semibold text-white">{f.dias}</th>
                <td className="py-3 pr-3">{f.manana.join(" · ") || "—"}</td>
                <td className="py-3">{f.tarde.join(" · ") || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <a href={CLASES_URL} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-[48px] items-center rounded-2xl px-8 py-3 text-base font-bold text-white" style={{ backgroundColor: color }}>
          Reservar mi clase →
        </a>
      </div>
    </section>
  );
}

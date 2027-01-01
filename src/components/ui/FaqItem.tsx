const CLARO = { border: "#E2E8F0", text: "#0F172A", textMid: "#475569" };
const OSCURO = { border: "rgba(255,255,255,0.15)", text: "#ffffff", textMid: "rgba(255,255,255,0.72)" };
const BRAND = "#00AEEF";

/** Pregunta desplegable; `oscuro` para las páginas de fondo negro. */
export function FaqItem({ q, a, open, onClick, oscuro = false }: { oscuro?: boolean; q: string; a: string; open: boolean; onClick: () => void }) {
  const t = oscuro ? OSCURO : CLARO;
  return (
    <div className="border-b" style={{ borderColor: t.border }}>
      <button onClick={onClick} className="flex w-full items-center justify-between gap-4 py-5 text-left" aria-expanded={open}>
        <span className="text-base font-semibold sm:text-lg" style={{ color: t.text }}>{q}</span>
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-lg transition-transform"
          style={{ backgroundColor: "rgba(0,174,239,0.1)", color: BRAND, transform: open ? "rotate(45deg)" : "rotate(0)" }}
        >
          +
        </span>
      </button>
      <div className="grid transition-all duration-300" style={{ gridTemplateRows: open ? "1fr" : "0fr" }}>
        <div className="overflow-hidden">
          <p className="pb-5 text-sm leading-relaxed sm:text-base" style={{ color: t.textMid }}>{a}</p>
        </div>
      </div>
    </div>
  );
}

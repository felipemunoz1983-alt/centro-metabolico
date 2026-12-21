import { WHATSAPP } from "@/lib/contacto";

const TEXTO = "Hola, me gustaría hacer una consulta sobre el Centro Metabólico.";

/**
 * Botón flotante de contacto por WhatsApp, en todas las páginas.
 *
 * Va abajo a la IZQUIERDA porque la derecha la ocupa el "Agendar →" flotante
 * de las páginas de entrenamiento. El clic lo cuenta el píxel de Meta como
 * "Contact" (MetaPixel detecta cualquier enlace a wa.me).
 */
export function BotonContacto() {
  return (
    <a
      href={`${WHATSAPP}?text=${encodeURIComponent(TEXTO)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contáctanos por WhatsApp"
      className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-[0_10px_30px_rgba(37,211,102,0.45)] transition-transform duration-200 hover:scale-105"
    >
      <svg viewBox="0 0 32 32" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path d="M16.04 3C9.4 3 4 8.36 4 14.97c0 2.11.56 4.17 1.62 5.98L4 29l8.24-2.15a12.1 12.1 0 0 0 3.8.61h.01C22.68 27.46 28 22.1 28 15.5 28 8.88 22.68 3 16.04 3Zm0 22.4h-.01a10.1 10.1 0 0 1-5.13-1.4l-.37-.22-4.89 1.28 1.3-4.75-.24-.39a9.9 9.9 0 0 1-1.53-5.3c0-5.5 4.5-9.98 10.04-9.98 2.68 0 5.2 1.04 7.1 2.93a9.9 9.9 0 0 1 2.94 7.06c0 5.5-4.51 10.77-10.05 10.77Zm5.5-7.48c-.3-.15-1.78-.88-2.06-.98-.27-.1-.47-.15-.67.15-.2.3-.77.98-.95 1.18-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.48.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.08 1.78-.72 2.03-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
      </svg>
      <span>Contáctanos</span>
    </a>
  );
}

"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";

/**
 * Píxel de Meta (Instagram/Facebook Ads) para metabolicpro.cl.
 *
 * - Píxel 29438067472481146 (NEXT_PUBLIC_META_PIXEL_ID lo puede reemplazar).
 * - PageView en cada cambio de página (el sitio navega sin recargar).
 * - "AbrirAgenda" (evento personalizado) al hacer clic en un enlace a la agenda.
 *   La reserva confirmada (Schedule) la envía la propia agenda
 *   (agenda.metabolicpro.cl) con el mismo píxel.
 * - "Contact" al hacer clic en WhatsApp.
 * - El evento que indique `data-evento` en el enlace (p. ej. "ListaEsperaMama").
 *
 * No envía datos personales ni de salud: solo la página y el tipo de clic.
 */
type Fbq = (...args: unknown[]) => void;

export function fbq(...args: unknown[]) {
  const f = (window as unknown as { fbq?: Fbq }).fbq;
  if (typeof f === "function") f(...args);
}

export function MetaPixel() {
  // ID público del píxel "Píxel Centro Metabólico (metabolicpro.cl)"; la variable lo puede reemplazar.
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID || "29438067472481146";
  const pathname = usePathname();
  const firstView = useRef(true);

  // PageView en navegaciones del cliente (la primera la envía el script base).
  useEffect(() => {
    if (!pixelId) return;
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    fbq("track", "PageView");
  }, [pathname, pixelId]);

  // Clics hacia la agenda y WhatsApp.
  useEffect(() => {
    if (!pixelId) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      const href = a?.href ?? "";
      if (a?.dataset.evento) {
        fbq("trackCustom", a.dataset.evento, { pagina: window.location.pathname });
      }
      if (href.includes("agenda.metabolicpro.cl")) {
        fbq("trackCustom", "AbrirAgenda", { pagina: window.location.pathname });
      } else if (href.includes("wa.me/") || href.includes("api.whatsapp.com")) {
        fbq("track", "Contact");
      }
    };
    const onAgendaEvent = () =>
      fbq("trackCustom", "AbrirAgenda", { pagina: window.location.pathname });
    document.addEventListener("click", onClick, true);
    window.addEventListener("open-agenda-modal", onAgendaEvent);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("open-agenda-modal", onAgendaEvent);
    };
  }, [pixelId]);

  if (!pixelId) return null;

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${pixelId}');fbq('track','PageView');`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  );
}

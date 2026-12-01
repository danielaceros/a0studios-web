"use client";

// Mide los clics en los enlaces de email (mailto:) y teléfono (tel:) de toda la web.
//
// Por qué: los anuncios de Google traen gente que a veces no rellena el formulario sino que escribe al
// correo o llama, y eso no quedaba registrado en ninguna parte. Así no se sabía si Google traía contactos.
// Cada clic dispara su evento de GA4 (`email_click` / `phone_click`) y, a través de trackEvent, su
// conversión de Google Ads (categoría Contacto). Es intención, como whatsapp_click: no prueba que haya
// llegado a escribir o llamar.
//
// Un único listener delegado en el documento, en fase de captura, para cubrir todos los enlaces (footer,
// CTA, contacto, /gracias…) sin tocar cada componente y sin bloquear la navegación del enlace.

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export default function ContactClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") || "";
      const params = { page: window.location.pathname };
      if (href.startsWith("mailto:")) trackEvent("email_click", params);
      else if (href.startsWith("tel:")) trackEvent("phone_click", params);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}

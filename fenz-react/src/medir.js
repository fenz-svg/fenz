// Google Analytics: pegar acá el ID de medición (G-XXXXXXX). Vacío = no mide nada.
const ID = "G-5R6KV50F95";

export default function medir() {
  if (!ID || location.hostname !== "fenzweb.com") return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
  document.head.append(s);
  // Cada toque en un botón de WhatsApp, con el texto del botón.
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.('a[href*="wa.me"]');
    if (a) window.gtag("event", "whatsapp", { boton: a.textContent.trim() || "Botón flotante" });
  });
}
